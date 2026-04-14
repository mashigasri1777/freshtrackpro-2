'use client';
import { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Sidebar from '@/components/Sidebar';
import AlertBanner from '@/components/AlertBanner';
import StatsGrid from '@/components/StatsGrid';
import AlertsTable from '@/components/AlertsTable';
import RecentProducts from '@/components/RecentProducts';
import QuickActions from '@/components/QuickActions';
import type { Product, Alert, Sale, Complaint } from '@/lib/store';

interface RiskAnalysis {
  productId: string;
  name: string;
  shelfLifeRemaining: number;
  daysToClear: number;
  isSlowMoving: boolean;
  riskLevel: 'high' | 'medium' | 'low';
}

interface DashboardData {
  products: Product[];
  alerts: Alert[];
  sales: Sale[];
  complaints: Complaint[];
  riskAnalysis: RiskAnalysis[];
  user: { name: string; email: string; role: string };
}

export default function DashboardPage() {
  const router = useRouter();
  const [data, setData] = useState<DashboardData | null>(null);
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
    const interval = setInterval(fetchData, 30000);
    return () => clearInterval(interval);
  }, [fetchData]);

  if (loading) return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ width: '48px', height: '48px', border: '3px solid rgba(99,102,241,0.3)', borderTopColor: '#6366f1', borderRadius: '50%', animation: 'spin 0.8s linear infinite', margin: '0 auto 1rem' }} />
        <p style={{ color: '#64748b' }}>Initializing FreshTrack Intelligence...</p>
      </div>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );

  if (!data) return null;

  const activeAlerts = data.alerts.filter((a) => !a.acknowledged);
  const highRiskItems = data.riskAnalysis.filter(r => r.riskLevel === 'high');

  return (
    <div style={{ display: 'flex' }}>
      <Sidebar user={data.user} active='dashboard' />
      <main className='main-content'>
        {activeAlerts.length > 0 && (
          <AlertBanner alerts={activeAlerts} />
        )}

        <div style={{ marginBottom: '2.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div>
            <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.25rem', letterSpacing: '-0.02em' }}>
              Store Intelligence
            </h1>
            <p style={{ color: '#64748b', fontSize: '1rem' }}>
              Welcome back, <strong style={{ color: '#a5b4fc' }}>{data.user.name}</strong> • Real-time risk mitigation active.
            </p>
          </div>
          <div style={{ padding: '0.5rem 1rem', background: 'rgba(99,102,241,0.1)', borderRadius: '12px', color: '#6366f1', fontSize: '0.85rem', fontWeight: 600 }}>
             📦 {data.products.length} Items Monitored
          </div>
        </div>

        <StatsGrid products={data.products} alerts={data.alerts} />

        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 380px)', gap: '1.5rem', marginTop: '1.5rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
             <AlertsTable alerts={data.alerts.slice(0, 5)} onRefresh={fetchData} />
             <RecentProducts products={data.products.slice(0, 5)} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <QuickActions products={data.products} onRefresh={fetchData} />
            
            {/* Predictive Risk Widget */}
            <div className="glass-card" style={{ padding: '1.5rem', border: '1px solid rgba(239,68,68,0.2)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <h3 style={{ fontSize: '0.9rem', fontWeight: 700 }}>Risk Forecast</h3>
                <span style={{ fontSize: '0.7rem', color: '#ef4444', fontWeight: 700 }}>AI PREDICTION</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {highRiskItems.slice(0, 3).map(risk => (
                  <div key={risk.productId} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.75rem', background: 'rgba(239,68,68,0.05)', borderRadius: '8px' }}>
                    <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>{risk.name}</span>
                    <span style={{ fontSize: '0.75rem', color: '#fca5a5' }}>
                      {risk.isSlowMoving ? 'Low Velocity' : `${risk.shelfLifeRemaining}d Expiry`}
                    </span>
                  </div>
                ))}
                {highRiskItems.length === 0 && <p style={{ fontSize: '0.8rem', color: '#94a3b8', textAlign: 'center' }}>No immediate risks detected.</p>}
              </div>
              <button 
                onClick={() => router.push('/reports')}
                style={{ width: '100%', marginTop: '1rem', padding: '0.6rem', background: 'none', border: '1px solid rgba(255,255,255,0.1)', color: '#94a3b8', fontSize: '0.8rem', borderRadius: '8px', cursor: 'pointer' }}
              >
                Full Risk Report →
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
