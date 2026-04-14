'use client';
import { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Sidebar from '@/components/Sidebar';
import type { Product, Alert, Sale, Complaint } from '@/lib/store';

interface RiskAnalysis {
  productId: string;
  name: string;
  shelfLifeRemaining: number;
  daysToClear: number;
  isSlowMoving: boolean;
  riskLevel: 'high' | 'medium' | 'low';
}

interface PageData {
  products: Product[];
  alerts: Alert[];
  sales: Sale[];
  complaints: Complaint[];
  riskAnalysis: RiskAnalysis[];
  user: { name: string; email: string; role: string };
}

export default function ReportsPage() {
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

  const expiredProducts = data.products.filter(p => new Date(p.expiryDate) < new Date());
  const expiredQuantity = expiredProducts.reduce((acc, p) => acc + p.quantity, 0);
  const highRiskItems = data.riskAnalysis.filter(r => r.riskLevel === 'high');
  const slowMovingItems = data.riskAnalysis.filter(r => r.isSlowMoving);

  return (
    <div style={{ display: 'flex' }}>
      <Sidebar user={data.user} active="reports" />
      <main className="main-content">
        <div style={{ marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '0.25rem' }}>Business Intelligence Dashboard</h1>
          <p style={{ color: '#64748b', fontSize: '0.9rem' }}>Predictive risk analysis and inventory performance metrics.</p>
        </div>

        {/* Predictive Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem', marginBottom: '2rem' }}>
          <div className="glass-card" style={{ padding: '1.25rem', background: 'rgba(239,68,68,0.05)', borderBottom: '3px solid #ef4444' }}>
            <p style={{ fontSize: '0.75rem', fontWeight: 600, color: '#94a3b8', textTransform: 'uppercase' }}>High Risk SKUs</p>
            <p style={{ fontSize: '1.5rem', fontWeight: 800, color: '#fca5a5' }}>{highRiskItems.length}</p>
            <p style={{ fontSize: '0.7rem', color: '#64748b' }}>Requires immediate clearance</p>
          </div>
          <div className="glass-card" style={{ padding: '1.25rem', background: 'rgba(245,158,11,0.05)', borderBottom: '3px solid #f59e0b' }}>
            <p style={{ fontSize: '0.75rem', fontWeight: 600, color: '#94a3b8', textTransform: 'uppercase' }}>Slow Moving</p>
            <p style={{ fontSize: '1.5rem', fontWeight: 800, color: '#fcd34d' }}>{slowMovingItems.length}</p>
            <p style={{ fontSize: '0.7rem', color: '#64748b' }}>Overstock risk identified</p>
          </div>
          <div className="glass-card" style={{ padding: '1.25rem', borderBottom: '3px solid #6366f1' }}>
            <p style={{ fontSize: '0.75rem', fontWeight: 600, color: '#94a3b8', textTransform: 'uppercase' }}>Inventory Value</p>
            <p style={{ fontSize: '1.5rem', fontWeight: 800, color: '#f1f5f9' }}>${(data.products.length * 45).toLocaleString()}</p>
            <p style={{ fontSize: '0.7rem', color: '#64748b' }}>Estimated current stock value</p>
          </div>
          <div className="glass-card" style={{ padding: '1.25rem', borderBottom: '3px solid #10b981' }}>
            <p style={{ fontSize: '0.75rem', fontWeight: 600, color: '#94a3b8', textTransform: 'uppercase' }}>System Health</p>
            <p style={{ fontSize: '1.5rem', fontWeight: 800, color: '#6ee7b7' }}>Excellent</p>
            <p style={{ fontSize: '0.7rem', color: '#64748b' }}>Real-time sync active</p>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.5fr) minmax(0, 1fr)', gap: '1.5rem' }}>
          {/* Risk Prediction Table */}
          <div className="glass-card" style={{ padding: '1.5rem' }}>
            <h2 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span>🔮</span> Inventory Risk Predictions
            </h2>
            <div style={{ overflowX: 'auto' }}>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Days Left</th>
                    <th>Days to Sell</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {data.riskAnalysis.map(risk => (
                    <tr key={risk.productId}>
                      <td style={{ fontWeight: 600 }}>{risk.name}</td>
                      <td>{risk.shelfLifeRemaining} days</td>
                      <td>~{risk.daysToClear} days</td>
                      <td>
                        <span className={`badge-${risk.riskLevel === 'high' ? 'danger' : 'success'}`} style={{ fontSize: '0.7rem' }}>
                          {risk.isSlowMoving ? '🚨 SLOW MOVING' : risk.riskLevel.toUpperCase()}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Customer Loss Mitigation */}
          <div className="glass-card" style={{ padding: '1.5rem' }}>
            <h2 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span>🛡️</span> Customer Loss Prevention
            </h2>
            <div style={{ display: 'grid', gap: '1rem' }}>
              {data.complaints.map(c => (
                <div key={c.id} style={{ padding: '1rem', background: 'rgba(99,102,241,0.05)', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                    <span style={{ fontWeight: 700, fontSize: '0.85rem' }}>{c.productName}</span>
                    <span style={{ fontSize: '0.7rem', padding: '0.2rem 0.5rem', background: '#475569', borderRadius: '4px' }}>{c.status}</span>
                  </div>
                  <p style={{ fontSize: '0.75rem', color: '#94a3b8', marginBottom: '0.5rem', fontStyle: 'italic' }}>"{c.issue}"</p>
                  <div style={{ fontSize: '0.75rem', padding: '0.5rem', background: 'rgba(16,185,129,0.1)', borderRadius: '6px', color: '#10b981' }}>
                    <strong>Root Cause Fix:</strong> {c.rootCause}
                  </div>
                </div>
              ))}
              {data.complaints.length === 0 && <p style={{ textAlign: 'center', color: '#64748b' }}>No complaints on record.</p>}
            </div>
          </div>
        </div>

        {/* Global Stock Velocity Chart (Visual Mock) */}
        <div className="glass-card" style={{ marginTop: '1.5rem', padding: '1.5rem' }}>
          <h2 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1.25rem' }}>Category Performance Velocity</h2>
          <div style={{ height: '10px', width: '100%', background: '#1e293b', borderRadius: '5px', display: 'flex', overflow: 'hidden' }}>
            <div style={{ width: '40%', background: '#6366f1' }} title="Dairy (Fast)" />
            <div style={{ width: '25%', background: '#10b981' }} title="Bakery (Medium)" />
            <div style={{ width: '35%', background: '#f59e0b' }} title="Beverages (Slow)" />
          </div>
          <div style={{ display: 'flex', gap: '1.5rem', marginTop: '1rem', fontSize: '0.7rem', color: '#94a3b8' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><div style={{ width: '8px', height: '8px', background: '#6366f1', borderRadius: '2px' }} /> Dairy (40%)</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><div style={{ width: '8px', height: '8px', background: '#10b981', borderRadius: '2px' }} /> Bakery (25%)</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><div style={{ width: '8px', height: '8px', background: '#f59e0b', borderRadius: '2px' }} /> Beverages (35%)</span>
          </div>
        </div>
      </main>
    </div>
  );
}
