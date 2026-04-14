-- FreshTrack Pro - Database Export (SQLite/Standard SQL)

-- 1. Create the Product Table
CREATE TABLE "Product" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "quantity" INTEGER NOT NULL,
    "unit" TEXT NOT NULL,
    "expiryDate" TEXT NOT NULL,
    "purchaseDate" TEXT NOT NULL,
    "supplier" TEXT NOT NULL,
    "batchNumber" TEXT NOT NULL,
    "location" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    "createdBy" TEXT NOT NULL
);

-- 2. Create the Alert Table
CREATE TABLE "Alert" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "productId" TEXT NOT NULL,
    "productName" TEXT NOT NULL,
    "expiryDate" TEXT NOT NULL,
    "daysUntilExpiry" INTEGER NOT NULL,
    "severity" TEXT NOT NULL,
    "acknowledged" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY ("productId") REFERENCES "Product" ("id")
);

-- 3. Create the Sales Table
CREATE TABLE "Sale" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "productId" TEXT NOT NULL,
    "productName" TEXT NOT NULL,
    "quantity" INTEGER NOT NULL,
    "totalPrice" REAL NOT NULL,
    "saleDate" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY ("productId") REFERENCES "Product" ("id")
);

-- 4. Create the Complaints Table
CREATE TABLE "Complaint" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "productId" TEXT NOT NULL,
    "productName" TEXT NOT NULL,
    "customerName" TEXT NOT NULL,
    "issue" TEXT NOT NULL,
    "rootCause" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'pending',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY ("productId") REFERENCES "Product" ("id")
);

-- 5. Insert Sample Inventory Data
INSERT INTO "Product" (id, name, category, quantity, unit, expiryDate, purchaseDate, supplier, batchNumber, location, updatedAt, createdBy)
VALUES 
('p1', 'Whole Milk', 'Dairy', 24, 'Liters', '2026-03-12', '2026-03-01', 'FreshFarm', 'FFD-001', 'Aisle 3', CURRENT_TIMESTAMP, 'manager@store.com'),
('p3', 'Sliced Bread', 'Bakery', 18, 'Loaves', '2026-03-11', '2026-03-07', 'Golden Bake', 'GB-088', 'Aisle 1', CURRENT_TIMESTAMP, 'staff@store.com');

-- 6. Insert Sample Business Activity
INSERT INTO "Sale" (id, productId, productName, quantity, totalPrice, saleDate)
VALUES ('s1', 'p1', 'Whole Milk', 12, 24.0, CURRENT_TIMESTAMP);

INSERT INTO "Complaint" (id, productId, productName, customerName, issue, rootCause, status)
VALUES ('c1', 'p1', 'Whole Milk', 'John Doe', 'Sour taste', 'Fridge Temperature Shift', 'resolved');
