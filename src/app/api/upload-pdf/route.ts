import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
};

export async function OPTIONS(req: NextRequest) {
  return new NextResponse(null, {
    status: 204,
    headers: corsHeaders,
  });
}

// 1. Upload PDF Endpoint (POST)
// Receives Base64 encoded PDF from browser/mobile, uploads to tmpfiles.org direct hosting,
// and falls back cleanly to Postgres PdfFile storage if temporary host is unreachable.
export async function POST(req: NextRequest) {
  try {
    const body: any = await req.json();
    const { fileData, fileName } = body;

    if (!fileData) {
      return NextResponse.json({ error: 'No file data provided' }, { status: 400, headers: corsHeaders });
    }

    const safeFileName = fileName || 'document.pdf';
    const buffer = Buffer.from(fileData, 'base64');
    const blob = new Blob([buffer], { type: 'application/pdf' });

    // Primary: Upload to tmpfiles.org (direct HTTPS PDF download link via /dl/ rewrite)
    try {
      const formData = new FormData();
      formData.append('file', blob, safeFileName);

      const uploadRes = await fetch('https://tmpfiles.org/api/v1/upload', {
        method: 'POST',
        body: formData,
      });

      if (uploadRes.ok) {
        const json: any = await uploadRes.json().catch(() => null);
        const rawUrl = json?.data?.url;
        if (typeof rawUrl === 'string' && rawUrl.startsWith('https://tmpfiles.org/')) {
          const directUrl = rawUrl.replace('https://tmpfiles.org/', 'https://tmpfiles.org/dl/');
          return NextResponse.json({ success: true, url: directUrl }, { headers: corsHeaders });
        }
      }
    } catch (tmpErr) {
      console.warn('tmpfiles.org upload failed, falling back to database PDF store:', tmpErr);
    }

    // Fallback: Save PDF in database and serve via GET /api/upload-pdf?id=...
    const record = await prisma.pdfFile.create({
      data: {
        name: safeFileName,
        data: String(fileData),
      },
    });

    const origin =
      req.nextUrl.origin && !req.nextUrl.origin.includes('localhost')
        ? req.nextUrl.origin
        : 'https://www.togethertechgroups.in';
    const directDbUrl = `${origin}/api/upload-pdf?id=${record.id}`;

    return NextResponse.json({ success: true, url: directDbUrl }, { headers: corsHeaders });
  } catch (err: any) {
    console.error('Server PDF upload helper failed:', err);
    return NextResponse.json({ error: err.message || 'Internal Server Error' }, { status: 500, headers: corsHeaders });
  }
}

// 2. Fetch PDF Endpoint (GET)
// Retrieves PDF from SQLite by ID and serves it as a raw PDF file
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');

    if (!id) {
      return new NextResponse('Missing document ID', { status: 400, headers: corsHeaders });
    }

    const fileRecord = await prisma.pdfFile.findUnique({
      where: { id }
    });

    if (!fileRecord) {
      return new NextResponse('PDF document not found or expired', { status: 404, headers: corsHeaders });
    }

    // Convert Base64 back to Buffer to serve as raw binary PDF
    const fileBuffer = Buffer.from(fileRecord.data, 'base64');

    return new NextResponse(fileBuffer, {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `inline; filename="${fileRecord.name}"`,
        ...corsHeaders,
      }
    });
  } catch (err: any) {
    console.error('Fetching PDF failed:', err);
    return new NextResponse('Internal Server Error', { status: 500, headers: corsHeaders });
  }
}

