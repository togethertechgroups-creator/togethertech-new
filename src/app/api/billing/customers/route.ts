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

// Get all customers (empty until created; never auto-seeds sample data)
export async function GET() {
  try {
    const customers = await prisma.billingCustomer.findMany({
      orderBy: { createdAt: 'asc' },
    });

    return NextResponse.json(customers, { headers: corsHeaders });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Failed to fetch customers' }, { status: 500, headers: corsHeaders });
  }
}

// Create or update customer (upsert)
export async function POST(req: NextRequest) {
  try {
    const body: any = await req.json();
    const { id, name, tier, gstin, email, phone, status, spend, address } = body;

    if (!id || !name) {
      return NextResponse.json({ error: 'Missing customer ID or name' }, { status: 400, headers: corsHeaders });
    }

    const customer = await prisma.billingCustomer.upsert({
      where: { id },
      update: {
        name,
        tier: tier || 'Standard Partner',
        gstin: gstin || '',
        email: email || '',
        phone: phone || '',
        status: status || 'ACTIVE',
        spend: spend !== undefined ? parseFloat(spend) : 0,
        address: address || '',
      },
      create: {
        id,
        name,
        tier: tier || 'Standard Partner',
        gstin: gstin || '',
        email: email || '',
        phone: phone || '',
        status: status || 'ACTIVE',
        spend: spend !== undefined ? parseFloat(spend) : 0,
        address: address || '',
      },
    });

    return NextResponse.json(customer, { headers: corsHeaders });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Failed to save customer' }, { status: 500, headers: corsHeaders });
  }
}

// Delete customer
export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'Missing customer ID' }, { status: 400, headers: corsHeaders });
    }

    await prisma.billingCustomer.delete({
      where: { id },
    });

    return NextResponse.json({ success: true }, { headers: corsHeaders });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Failed to delete customer' }, { status: 500, headers: corsHeaders });
  }
}
