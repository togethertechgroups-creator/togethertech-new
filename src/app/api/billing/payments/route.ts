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

// Get all payments without auto-seeding sample data
export async function GET() {
  try {
    const payments = await prisma.billingPayment.findMany({
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json(payments, { headers: corsHeaders });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Failed to fetch payments' }, { status: 500, headers: corsHeaders });
  }
}

// Create or update payment (upsert)
export async function POST(req: NextRequest) {
  try {
    const body: any = await req.json();
    const { id, invoiceId, customerId, customerName, date, amount, mode, reference, notes } = body;

    if (!id || !invoiceId || !customerId) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400, headers: corsHeaders });
    }

    const payment = await prisma.billingPayment.upsert({
      where: { id },
      update: {
        invoiceId,
        customerId,
        customerName: customerName || '',
        date,
        amount: parseFloat(amount) || 0.0,
        mode: mode || 'UPI',
        reference: reference || '',
        notes: notes || '',
      },
      create: {
        id,
        invoiceId,
        customerId,
        customerName: customerName || '',
        date,
        amount: parseFloat(amount) || 0.0,
        mode: mode || 'UPI',
        reference: reference || '',
        notes: notes || '',
      },
    });

    return NextResponse.json(payment, { headers: corsHeaders });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Failed to save payment' }, { status: 500, headers: corsHeaders });
  }
}

// Delete payment
export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'Missing payment ID' }, { status: 400, headers: corsHeaders });
    }

    await prisma.billingPayment.delete({
      where: { id },
    });

    return NextResponse.json({ success: true }, { headers: corsHeaders });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Failed to delete payment' }, { status: 500, headers: corsHeaders });
  }
}
