import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
};

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: corsHeaders,
  });
}

// Get all documents (invoices and quotations) without auto-seeding sample data
export async function GET() {
  try {
    const documents = await prisma.billingDocument.findMany({
      orderBy: { createdAt: 'desc' },
    });

    // Parse lineItems from string to JSON array
    const parsedDocuments = documents.map(doc => ({
      ...doc,
      lineItems: doc.lineItems ? JSON.parse(doc.lineItems) : []
    }));

    return NextResponse.json(parsedDocuments, { headers: corsHeaders });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Failed to fetch documents' }, { status: 500, headers: corsHeaders });
  }
}

// Create or update document
export async function POST(req: NextRequest) {
  try {
    const body: any = await req.json();
    const { id, client, type, date, dueDate, status, amount, gstPercent, discountPercent, billingAddress, lineItems } = body;

    if (!id || !client || !type) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400, headers: corsHeaders });
    }

    const doc = await prisma.billingDocument.upsert({
      where: { id },
      update: {
        client,
        type,
        date,
        dueDate,
        status,
        amount: parseFloat(amount) || 0.0,
        gstPercent: parseFloat(gstPercent) || 0.0,
        discountPercent: parseFloat(discountPercent) || 0.0,
        billingAddress: billingAddress || '',
        lineItems: typeof lineItems === 'string' ? lineItems : JSON.stringify(lineItems || []),
      },
      create: {
        id,
        client,
        type,
        date,
        dueDate,
        status,
        amount: parseFloat(amount) || 0.0,
        gstPercent: parseFloat(gstPercent) || 0.0,
        discountPercent: parseFloat(discountPercent) || 0.0,
        billingAddress: billingAddress || '',
        lineItems: typeof lineItems === 'string' ? lineItems : JSON.stringify(lineItems || []),
      },
    });

    const parsedDoc = {
      ...doc,
      lineItems: doc.lineItems ? JSON.parse(doc.lineItems) : []
    };

    return NextResponse.json(parsedDoc, { headers: corsHeaders });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Failed to save document' }, { status: 500, headers: corsHeaders });
  }
}

// Delete document
export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'Missing document ID' }, { status: 400, headers: corsHeaders });
    }

    await prisma.billingDocument.delete({
      where: { id },
    });

    return NextResponse.json({ success: true }, { headers: corsHeaders });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Failed to delete document' }, { status: 500, headers: corsHeaders });
  }
}
