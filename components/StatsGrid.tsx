import type { Product, Alert } from '@/lib/store';

interface StatsGridProps {
  products: Product[];
  alerts: Alert[];
}

export default function StatsGrid({ products, alerts }: StatsGridProps) {
  const criticalCount = alerts.filter((a) => a.severity === 'critical' && !a.acknowledged).length;
  const warningCount = alerts.filter((a) => a.severity === 'warning' && !a.acknowledged).length;
  const totalItems = products.reduce((sum, p) => sum + p.quantity, 0);
  const categories = new Set(products.map((p) => p.category)).size;

  const stats = [
    {
      label: 'Total Products',
      value: products.length.toString(),
      icon: '📦',
      detail: `${categories} categories`,
      color: '#6366f1',
      glow: 'rgba(99,102,241,0.3)',
    },
    {
      label: 'Total Stock',
      value: totalItems.toLocaleString(),
      icon: '🏪',
      detail: 'units tracked',
      color: '#10b981',
      glow: 'rgba(16,185,129,0.3)',
    },
    {
      label: 'Critical Alerts',
      value: criticalCount.toString(),
      icon: '🚨',
      detail: 'expire ≤1 day',
      color: '#ef4444',
      glow: 'rgba(239,68,68,0.3)',
    },
    {
      label: 'Warnings',
      value: warningCount.toString(),
      icon: '⚠️',
      detail: 'expire ≤3 days',
      color: '#f59e0b',
      glow: 'rgba(245,158,11,0.3)',
    },
  ];

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem' }}>
      {stats.map((stat, i) => (
        <div
          key={stat.label}
          className='stat-card'
          style={{
            animationDelay: `${i * 0.1}s`,
            opacity: 0,
            animation: `fadeInUp 0.5s ease ${i * 0.1}s forwards`,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <div style={{
              width: '44px', height: '44px',
              background: `rgba(${stat.color === '#6366f1' ? '99,102,241' : stat.color === '#10b981' ? '16,185,129' : stat.color === '#ef4444' ? '239,68,68' : '245,158,11'}, 0.15)`,
              borderRadius: '12px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '1.4rem',
              boxShadow: `0 4px 15px ${stat.glow}`,
            }}>
              {stat.icon}
            </div>
            {Number(stat.value) > 0 && stat.label.includes('Alert') && (
              <div style={{
                width: '10px', height: '10px',
                background: stat.color,
                borderRadius: '50%',
                animation: 'pulse-ring 2s infinite',
                marginTop: '4px',
              }} />
            )}
          </div>
          <p style={{ fontSize: '2rem', fontWeight: 800, color: stat.color, lineHeight: 1, marginBottom: '0.25rem' }}>
            {stat.value}
          </p>
          <p style={{ fontWeight: 600, color: '#f1f5f9', fontSize: '0.85rem', marginBottom: '0.1rem' }}>
            {stat.label}
          </p>
          <p style={{ color: '#64748b', fontSize: '0.75rem' }}>{stat.detail}</p>
        </div>
      ))}
    </div>
  );
}
