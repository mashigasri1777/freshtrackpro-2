'use client';
import { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Sidebar from '@/components/Sidebar';
import AlertsTable from '@/components/AlertsTable';
import type { Product, Alert } from '@/lib/store';

interface PageData {
  products: Product[];
  alerts: Alert[];
  user: { name: string; email: string; role: string };
}

export default function AlertsPage() {
  const router = useRouter();
  const [data, setData] = useState<PageData | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    try {
      const res = await fetch('/api/products');
      if (res.status === 401) { router.push('/login'); return; }
      if (!res.ok) return;
      setData(await res.json());
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  if (loading) return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
      <div style={{ width: '48px', height: '48px', border: '3px solid rgba(99,102,241,0.3)', borderTopColor: '#6366f1', borderRadius: '50%', animation: 'spin 0.8s linear infinite', margin: '0 auto 1rem' }} />
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );

  if (!data) return null;

  return (
    <div style={{ display: 'flex' }}>
      <Sidebar user={data.user} active="alerts" />
      <main className="main-content">
        <div style={{ marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '0.25rem' }}>Inventory Alerts</h1>
          <p style={{ color: '#64748b', fontSize: '0.9rem' }}>Comprehensive tracking of products nearing their expiration thresholds.</p>
        </div>

        <div className="glass-card">
          <AlertsTable alerts={data.alerts} onRefresh={fetchData} />
        </div>
      </main>
    </div>
  );
}
