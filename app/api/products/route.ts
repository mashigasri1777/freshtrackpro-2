import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from '@/lib/auth';
import { getAllProducts, addProduct, generateAlerts, getSales, getComplaints } from '@/lib/store';

async function authenticate(request: NextRequest) {
  const token = request.cookies.get('auth-token')?.value;
  if (!token) return null;
  return await verifyToken(token);
}

export async function GET(request: NextRequest) {
  const user = await authenticate(request);
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const products = await getAllProducts();
  const alerts = await generateAlerts();
  const sales = await getSales();
  const complaints = await getComplaints();

  // Innovative Logic: Predictive Risk Scoring
  const now = new Date();
  const riskAnalysis = products.map(product => {
    const expiry = new Date(product.expiryDate);
    const shelfLifeRemaining = Math.max(0, Math.ceil((expiry.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)));
    
    // Calculate Sales Velocity (units per week)
    const productSales = sales.filter(s => s.productId === product.id);
    const totalSold = productSales.reduce((acc, s) => acc + s.quantity, 0);
    // Dummy velocity calculation since we don't have long history
    const weeklyVelocity = totalSold > 0 ? totalSold / 2 : 0.5; // default low if no data
    
    const daysToClear = product.quantity / (weeklyVelocity / 7);
    const isSlowMoving = daysToClear > shelfLifeRemaining;
    
    let riskLevel: 'high' | 'medium' | 'low' = 'low';
    if (shelfLifeRemaining < 3 || isSlowMoving) riskLevel = 'high';
    else if (shelfLifeRemaining < 7) riskLevel = 'medium';

    return {
      productId: product.id,
      name: product.name,
      shelfLifeRemaining,
      daysToClear: Math.round(daysToClear),
      isSlowMoving,
      riskLevel
    };
  });

  return NextResponse.json({ 
    products, 
    alerts, 
    sales, 
    complaints, 
    riskAnalysis,
    user 
  });
}

export async function POST(request: NextRequest) {
  const user = await authenticate(request);
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { name, category, quantity, unit, expiryDate, purchaseDate, supplier, batchNumber, location } = body;

    if (!name || !expiryDate || quantity === undefined) {
      return NextResponse.json({ error: 'Name, quantity, and expiry date are required' }, { status: 400 });
    }

    const newProduct = await addProduct({
      name,
      category: category || 'General',
      quantity: Number(quantity),
      unit: unit || 'Pcs',
      expiryDate,
      purchaseDate: purchaseDate || new Date().toISOString().split('T')[0],
      supplier: supplier || '',
      batchNumber: batchNumber || '',
      location: location || '',
      createdBy: user.email,
    });

    return NextResponse.json({ product: newProduct }, { status: 201 });
  } catch (error) {
    console.error('Add product error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
