import { PrismaClient } from '@prisma/client';
// In Prisma 7, we must provide an options object to the constructor
const prisma = new PrismaClient({});

async function main() {
  console.log('Seeding data...');

  const products = [
    {
      id: 'p1',
      name: 'Whole Milk',
      category: 'Dairy',
      quantity: 24,
      unit: 'Liters',
      expiryDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      purchaseDate: '2026-03-01',
      supplier: 'FreshFarm Dairies',
      batchNumber: 'FFD-2024-001',
      location: 'Aisle 3',
      createdBy: 'manager@store.com',
    },
    {
      id: 'p2',
      name: 'Yogurt Strawberry',
      category: 'Dairy',
      quantity: 36,
      unit: 'Pcs',
      expiryDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      purchaseDate: '2026-03-05',
      supplier: 'Creamy Co',
      batchNumber: 'CC-2024-022',
      location: 'Aisle 3',
      createdBy: 'manager@store.com',
    },
    {
      id: 'p3',
      name: 'Sliced Bread',
      category: 'Bakery',
      quantity: 18,
      unit: 'Loaves',
      expiryDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      purchaseDate: '2026-03-07',
      supplier: 'Golden Bake',
      batchNumber: 'GB-2024-088',
      location: 'Aisle 1',
      createdBy: 'staff@store.com',
    },
    {
      id: 'p4',
      name: 'Orange Juice',
      category: 'Beverages',
      quantity: 48,
      unit: 'Bottles',
      expiryDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      purchaseDate: '2026-03-01',
      supplier: 'Sunny Squeeze',
      batchNumber: 'SS-2024-044',
      location: 'Aisle 5',
      createdBy: 'manager@store.com',
    },
    {
      id: 'p5',
      name: 'Cheddar Cheese',
      category: 'Dairy',
      quantity: 12,
      unit: 'Packs',
      expiryDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      purchaseDate: '2026-02-20',
      supplier: 'Alpine Cheese Co',
      batchNumber: 'AC-2024-015',
      location: 'Aisle 3',
      createdBy: 'manager@store.com',
    },
    {
      id: 'p6',
      name: 'Chicken Breast',
      category: 'Meat',
      quantity: 20,
      unit: 'Kg',
      expiryDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      purchaseDate: '2026-03-06',
      supplier: 'FreshMeat Ltd',
      batchNumber: 'FM-2024-099',
      location: 'Freezer 2',
      createdBy: 'staff@store.com',
    },
  ];

  for (const p of products) {
    await prisma.product.upsert({
      where: { id: p.id },
      update: p,
      create: p,
    });
  }

  await prisma.sale.upsert({
    where: { id: 's1' },
    update: {},
    create: { id: 's1', productId: 'p1', productName: 'Whole Milk', quantity: 12, totalPrice: 24, saleDate: new Date('2026-03-07') }
  });

  await prisma.sale.upsert({
    where: { id: 's2' },
    update: {},
    create: { id: 's2', productId: 'p3', productName: 'Sliced Bread', quantity: 5, totalPrice: 15, saleDate: new Date('2026-03-08') }
  });

  await prisma.complaint.upsert({
    where: { id: 'c1' },
    update: {},
    create: {
      id: 'c1',
      productId: 'p1',
      productName: 'Whole Milk',
      customerName: 'John Doe',
      issue: 'Sour taste on arrival',
      rootCause: 'Fridge temperature fluctuation during transit',
      status: 'resolved',
      createdAt: new Date('2026-03-05'),
    }
  });

  console.log('Seeding done.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
