import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export interface Product {
  id: string;
  name: string;
  category: string;
  quantity: number;
  unit: string;
  expiryDate: string;
  purchaseDate: string;
  supplier: string;
  batchNumber: string;
  location: string;
  createdAt: string;
  updatedAt: string;
  createdBy: string;
}

export interface Alert {
  id: string;
  productId: string;
  productName: string;
  expiryDate: string;
  daysUntilExpiry: number;
  severity: 'critical' | 'warning' | 'info';
  acknowledged: boolean;
  createdAt: string;
}

export interface Sale {
  id: string;
  productId: string;
  productName: string;
  quantity: number;
  totalPrice: number;
  saleDate: string;
}

export interface Complaint {
  id: string;
  productId: string;
  productName: string;
  customerName: string;
  issue: string;
  rootCause: string;
  status: 'pending' | 'resolved';
  createdAt: string;
}

export async function getAllProducts(): Promise<Product[]> {
  const items = await prisma.product.findMany({
    orderBy: { createdAt: 'desc' }
  });
  return items.map(p => ({
    ...p,
    createdAt: p.createdAt.toISOString(),
    updatedAt: p.updatedAt.toISOString(),
  }));
}

export async function getSales(): Promise<Sale[]> {
  const items = await prisma.sale.findMany({
    orderBy: { saleDate: 'desc' }
  });
  return items.map(s => ({
    ...s,
    saleDate: s.saleDate.toISOString(),
  }));
}

export async function getComplaints(): Promise<Complaint[]> {
  const items = await prisma.complaint.findMany({
    orderBy: { createdAt: 'desc' }
  });
  return items.map(c => ({
    ...c,
    status: c.status as 'pending' | 'resolved',
    createdAt: c.createdAt.toISOString(),
  }));
}

export async function getProductById(id: string): Promise<Product | null> {
  const p = await prisma.product.findUnique({ where: { id } });
  if (!p) return null;
  return {
    ...p,
    createdAt: p.createdAt.toISOString(),
    updatedAt: p.updatedAt.toISOString(),
  };
}

export async function addProduct(product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>): Promise<Product> {
  const p = await prisma.product.create({
    data: {
      ...product,
      quantity: Number(product.quantity),
    }
  });
  return {
    ...p,
    createdAt: p.createdAt.toISOString(),
    updatedAt: p.updatedAt.toISOString(),
  };
}

export async function updateProduct(id: string, updates: Partial<Product>): Promise<Product | null> {
  const { id: _, createdAt: __, updatedAt: ___, ...data } = updates;
  const p = await prisma.product.update({
    where: { id },
    data: data as any
  });
  return {
    ...p,
    createdAt: p.createdAt.toISOString(),
    updatedAt: p.updatedAt.toISOString(),
  };
}

export async function deleteProduct(id: string): Promise<boolean> {
  try {
    // Delete related records first due to SQLite constraints if needed
    await prisma.alert.deleteMany({ where: { productId: id } });
    await prisma.sale.deleteMany({ where: { productId: id } });
    await prisma.complaint.deleteMany({ where: { productId: id } });
    await prisma.product.delete({ where: { id } });
    return true;
  } catch (e) {
    console.error(e);
    return false;
  }
}

export async function generateAlerts(): Promise<Alert[]> {
  const products = await prisma.product.findMany();
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const alerts: Alert[] = [];

  for (const product of products) {
    const expiry = new Date(product.expiryDate);
    expiry.setHours(0, 0, 0, 0);
    const diffMs = expiry.getTime() - today.getTime();
    const daysUntilExpiry = Math.ceil(diffMs / (1000 * 60 * 60 * 24));

    if (daysUntilExpiry <= 7) {
      let severity: 'critical' | 'warning' | 'info';
      if (daysUntilExpiry <= 1) severity = 'critical';
      else if (daysUntilExpiry <= 3) severity = 'warning';
      else severity = 'info';

      const existing = await prisma.alert.findFirst({
        where: { productId: product.id }
      });

      if (existing) {
        const updated = await prisma.alert.update({
          where: { id: existing.id },
          data: { daysUntilExpiry, severity }
        });
        alerts.push({
          ...updated,
          severity: updated.severity as any,
          createdAt: updated.createdAt.toISOString()
        });
      } else {
        const created = await prisma.alert.create({
          data: {
            productId: product.id,
            productName: product.name,
            expiryDate: product.expiryDate,
            daysUntilExpiry,
            severity,
            acknowledged: false,
          }
        });
        alerts.push({
          ...created,
          severity: created.severity as any,
          createdAt: created.createdAt.toISOString()
        });
      }
    } else {
      // Remove alert if product is no longer near expiry
      await prisma.alert.deleteMany({ where: { productId: product.id } });
    }
  }

  const allAlerts = await prisma.alert.findMany({ orderBy: { daysUntilExpiry: 'asc' } });
  return allAlerts.map(a => ({
    ...a,
    severity: a.severity as any,
    createdAt: a.createdAt.toISOString()
  }));
}

export async function acknowledgeAlert(alertId: string): Promise<void> {
  await prisma.alert.update({
    where: { id: alertId },
    data: { acknowledged: true }
  });
}
