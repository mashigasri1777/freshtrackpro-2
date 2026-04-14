import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from '@/lib/auth';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function authenticate(request: NextRequest) {
  const token = request.cookies.get('auth-token')?.value;
  if (!token) return null;
  return await verifyToken(token);
}

export async function POST(request: NextRequest) {
  const user = await authenticate(request);
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  try {
    const body = await request.json();
    const { type, productId, productName, quantity, totalPrice, customerName, issue, rootCause } = body;

    if (type === 'sale') {
      if (!productId || !quantity) return NextResponse.json({ error: 'Missing sale data' }, { status: 400 });
      
      const product = await prisma.product.findUnique({ where: { id: productId } });
      if (!product || product.quantity < quantity) {
         return NextResponse.json({ error: 'Insufficient stock or invalid product' }, { status: 400 });
      }

      const sale = await prisma.sale.create({
        data: {
          productId,
          productName: productName || product.name,
          quantity: Number(quantity),
          totalPrice: Number(totalPrice) || 0,
        }
      });

      // Update inventory
      await prisma.product.update({
        where: { id: productId },
        data: { quantity: { decrement: Number(quantity) } }
      });

      return NextResponse.json({ success: true, sale });
    }

    if (type === 'complaint') {
      if (!productId || !issue) return NextResponse.json({ error: 'Missing complaint data' }, { status: 400 });
      
      const complaint = await prisma.complaint.create({
        data: {
          productId,
          productName: productName || 'Unknown',
          customerName: customerName || 'Anonymous',
          issue,
          rootCause: rootCause || 'Investigation Pending',
          status: 'pending'
        }
      });

      return NextResponse.json({ success: true, complaint });
    }

    return NextResponse.json({ error: 'Invalid operation type' }, { status: 400 });
  } catch (error) {
    console.error('Action error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
