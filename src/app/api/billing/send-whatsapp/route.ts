import { NextRequest, NextResponse } from 'next/server';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
};

const METAMERGED_API_URL = 'https://api.metamerged.com/api/send';
const DEFAULT_METAMERGED_TOKEN = '15e0504f7c08294cf521fd6803a92992';

/**
 * Normalizes a customer phone string into international digits expected by MetaMerged.
 * Strips formatting, removes leading local zero if 11 digits, and defaults 10-digit numbers to India (+91).
 */
function normalizePhoneNumber(rawPhone: string): string {
  let digits = String(rawPhone || '').replace(/\D/g, '');
  if (digits.length === 11 && digits.startsWith('0')) {
    digits = digits.slice(1);
  }
  if (digits.length === 10) {
    digits = `91${digits}`;
  }
  return digits;
}

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: corsHeaders,
  });
}

export async function POST(req: NextRequest) {
  try {
    const body: any = await req.json();
    const {
      number,
      type = 'text',
      message,
      documentUrl,
      fileName,
      apiToken,
    } = body || {};

    const formattedPhone = normalizePhoneNumber(number);
    if (!formattedPhone || formattedPhone.length < 10) {
      return NextResponse.json(
        { success: false, error: 'Valid customer phone number is required' },
        { status: 400, headers: corsHeaders }
      );
    }

    if (!message || !String(message).trim()) {
      return NextResponse.json(
        { success: false, error: 'Message text is required' },
        { status: 400, headers: corsHeaders }
      );
    }

    if (type === 'document' && !documentUrl) {
      return NextResponse.json(
        { success: false, error: 'Document URL is required for document delivery' },
        { status: 400, headers: corsHeaders }
      );
    }

    const accessToken =
      (typeof apiToken === 'string' && apiToken.trim()) ||
      process.env.METAMERGED_ACCESS_TOKEN?.trim() ||
      DEFAULT_METAMERGED_TOKEN;

    const params = new URLSearchParams({
      number: formattedPhone,
      type: type === 'document' ? 'document' : 'text',
      message: String(message),
      access_token: accessToken,
    });

    if (type === 'document' && documentUrl) {
      params.set('document_url', String(documentUrl));
      if (fileName) {
        params.set('file_name', String(fileName));
      }
    }

    const upstreamRes = await fetch(`${METAMERGED_API_URL}?${params.toString()}`, {
      method: 'GET',
      cache: 'no-store',
    });

    const rawText = await upstreamRes.text();
    let parsed: Record<string, unknown> | null = null;
    try {
      parsed = JSON.parse(rawText);
    } catch {
      parsed = null;
    }

    const isExplicitFailure =
      !upstreamRes.ok ||
      parsed?.success === false ||
      parsed?.status === 'error' ||
      Boolean(parsed?.error);

    if (isExplicitFailure) {
      const errorMsg =
        (typeof parsed?.message === 'string' && parsed.message) ||
        (typeof parsed?.error === 'string' && parsed.error) ||
        rawText ||
        `MetaMerged API responded with status ${upstreamRes.status}`;

      return NextResponse.json(
        { success: false, error: errorMsg, data: parsed },
        { status: upstreamRes.ok ? 422 : 502, headers: corsHeaders }
      );
    }

    return NextResponse.json(
      {
        success: true,
        phone: formattedPhone,
        type: type === 'document' ? 'document' : 'text',
        data: parsed ?? { raw: rawText },
      },
      { headers: corsHeaders }
    );
  } catch (err: any) {
    console.error('MetaMerged WhatsApp send failed:', err);
    return NextResponse.json(
      { success: false, error: err?.message || 'WhatsApp API delivery failed' },
      { status: 500, headers: corsHeaders }
    );
  }
}
