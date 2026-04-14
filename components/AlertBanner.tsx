'use client';
import { useState } from 'react';
import type { Alert } from '@/lib/store';

export default function AlertBanner({ alerts }: { alerts: Alert[] }) {
  const [dismissed, setDismissed] = useState(false);
  if (dismissed || alerts.length === 0) return null;

  const critical = alerts.filter((a) => a.severity === 'critical');
  const warning = alerts.filter((a) => a.severity === 'warning');

  const bgColor = critical.length > 0
    ? 'rgba(239,68,68,0.12)'
    : 'rgba(245,158,11,0.12)';
  const borderColor = critical.length > 0
    ? 'rgba(239,68,68,0.35)'
    : 'rgba(245,158,11,0.35)';
  const textColor = critical.length > 0 ? '#fca5a5' : '#fcd34d';
  const icon = critical.length > 0 ? '🚨' : '⚠️';

  return (
    <div style={{
      background: bgColor,
      border: `1px solid ${borderColor}`,
      borderRadius: '12px',
      padding: '0.875rem 1.25rem',
      marginBottom: '1.25rem',
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem',
      animation: 'fadeInUp 0.4s ease',
    }}>
      <span style={{ fontSize: '1.25rem' }}>{icon}</span>
      <div style={{ flex: 1 }}>
        <p style={{ fontWeight: 700, color: textColor, fontSize: '0.9rem' }}>
          {critical.length > 0
            ? `${critical.length} product${critical.length > 1 ? 's' : ''} expire${critical.length === 1 ? 's' : ''} today/tomorrow!`
            : `${warning.length} product${warning.length > 1 ? 's' : ''} expiring within 3 days`
          }
        </p>
        <p style={{ color: '#94a3b8', fontSize: '0.8rem', marginTop: '0.15rem' }}>
          {alerts.slice(0, 3).map((a) => `${a.productName} (${a.daysUntilExpiry <= 0 ? 'expired' : a.daysUntilExpiry + 'd'})`).join(', ')}
          {alerts.length > 3 && ` +${alerts.length - 3} more`}
        </p>
      </div>
      <button
        onClick={() => setDismissed(true)}
        style={{ background: 'none', border: 'none', color: '#64748b', cursor: 'pointer', fontSize: '1.1rem', padding: '0.25rem' }}
      >
        ✕
      </button>
    </div>
  );
}
