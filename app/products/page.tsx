'use client';
import { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Sidebar from '@/components/Sidebar';
import ProductForm from '@/components/ProductForm';
import ProductsTable from '@/components/ProductsTable';
import AlertBanner from '@/components/AlertBanner';
import type { Product, Alert } from '@/lib/store';

interface PageData {
  products: Product[];
  alerts: Alert[];
  user: { name: string; email: string; role: string };
}

export default function ProductsPage() {
  const router = useRouter();
  const [data, setData] = useState<PageData | null>(null);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editProduct, setEditProduct] = useState<Product | null>(null);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [toast, setToast] = useState<{ msg: string; type: 'success' | 'error' } | null>(null);

  const fetchData = useCallback(async () => {
    const res = await fetch('/api/products');
    if (res.status === 401) { router.push('/login'); return; }
    setData(await res.json());
    setLoading(false);
  }, [router]);

  useEffect(() => { fetchData(); }, [fetchData]);

  function showToast(msg: string, type: 'success' | 'error' = 'success') {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3500);
  }

  async function handleDelete(id: string) {
    if (!confirm('Are you sure you want to delete this product?')) return;
    const res = await fetch('/api/products/' + id, { method: 'DELETE' });
    if (res.ok) {
      showToast('Product deleted successfully');
      fetchData();
    } else {
      showToast('Failed to delete product', 'error');
    }
  }

  async function handleSave(formData: Partial<Product>) {
    const url = editProduct ? ('/api/products/' + editProduct.id) : '/api/products';
    const method = editProduct ? 'PUT' : 'POST';
    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    });
    if (res.ok) {
      showToast(editProduct ? 'Product updated!' : 'Product added successfully!');
      setShowForm(false);
      setEditProduct(null);
      fetchData();
    } else {
      const d = await res.json();
      showToast(d.error || 'Failed to save product', 'error');
    }
  }

  if (loading) return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
      <div style={{ width: '48px', height: '48px', border: '3px solid rgba(99,102,241,0.3)', borderTopColor: '#6366f1', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
  if (!data) return null;

  const categories = ['all', ...Array.from(new Set(data.products.map((p) => p.category)))];
  const activeAlerts = data.alerts.filter((a) => !a.acknowledged);

  const filtered = data.products.filter((p) => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.supplier.toLowerCase().includes(search.toLowerCase()) ||
      p.batchNumber.toLowerCase().includes(search.toLowerCase());
    const matchCat = categoryFilter === 'all' || p.category === categoryFilter;
    return matchSearch && matchCat;
  });

  return (
    <div style={{ display: 'flex' }}>
      <Sidebar user={data.user} active='products' />
      <main className='main-content'>
        {activeAlerts.length > 0 && <AlertBanner alerts={activeAlerts} />}

        {/* Toast */}
        {toast && (
          <div className='toast'>
            <div style={{
              background: toast.type === 'success' ? 'rgba(16,185,129,0.9)' : 'rgba(239,68,68,0.9)',
              backdropFilter: 'blur(10px)',
              color: 'white',
              padding: '0.875rem 1.25rem',
              borderRadius: '12px',
              fontWeight: 600,
              fontSize: '0.9rem',
              boxShadow: '0 8px 24px rgba(0,0,0,0.3)',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
            }}>
              {toast.type === 'success' ? '✅' : '❌'} {toast.msg}
            </div>
          </div>
        )}

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
          <div>
            <h1 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '0.25rem' }}>Product Inventory</h1>
            <p style={{ color: '#64748b', fontSize: '0.9rem' }}>{data.products.length} products tracked</p>
          </div>
          <button
            id='add-product-btn'
            className='btn-primary'
            onClick={() => { setEditProduct(null); setShowForm(true); }}
          >
            + Add Product
          </button>
        </div>

        {/* Filters */}
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
          <div style={{ position: 'relative', flex: 1, minWidth: '200px' }}>
            <span style={{ position: 'absolute', left: '0.875rem', top: '50%', transform: 'translateY(-50%)', fontSize: '1rem' }}>🔍</span>
            <input
              id='product-search'
              className='form-input'
              style={{ paddingLeft: '2.5rem' }}
              placeholder='Search products, supplier, batch..'
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <select
            id='category-filter'
            className='form-input'
            style={{ width: 'auto', minWidth: '140px' }}
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            {categories.map((c) => (
              <option key={c} value={c}>{c === 'all' ? 'All Categories' : c}</option>
            ))}
          </select>
        </div>

        <div className='glass-card' style={{ overflow: 'hidden' }}>
          <ProductsTable
            products={filtered}
            alerts={data.alerts}
            onEdit={(p) => { setEditProduct(p); setShowForm(true); }}
            onDelete={handleDelete}
          />
        </div>

        {/* Product Form Modal */}
        {showForm && (
          <ProductForm
            product={editProduct}
            onSave={handleSave}
            onCancel={() => { setShowForm(false); setEditProduct(null); }}
          />
        )}
      </main>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
