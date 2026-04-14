import type { Alert } from '@/lib/store';

export default function AlertsTable({ alerts, onRefresh }: { alerts: Alert[], onRefresh: () => void }) {
  if (alerts.length === 0) return null;

  async function handleAcknowledge(id: string) {
    await fetch('/api/alerts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ alertId: id }),
    });
    onRefresh();
  }

  return (
    <div className='glass-card' style={{ overflow: 'hidden' }}>
      <div style={{ padding: '1.25rem', borderBottom: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, margin: 0 }}>Recent Alerts</h3>
      </div>
      <table className='data-table'>
        <thead>
          <tr>
            <th>Product</th>
            <th>Type</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {alerts.map((a) => (
            <tr key={a.id}>
              <td>
                <p style={{ fontWeight: 600, color: '#f1f5f9' }}>{a.productName}</p>
                <p style={{ fontSize: '0.75rem', color: '#64748b' }}>Due {new Date(a.expiryDate).toLocaleDateString()}</p>
              </td>
              <td>
                <span className={a.severity === 'critical' ? 'badge-critical' : 'badge-warning'}>
                  {a.severity === 'critical' ? 'Critical' : 'Warning'}
                </span>
              </td>
              <td>
                <span style={{ fontSize: '0.8rem', color: a.daysUntilExpiry <= 0 ? '#fca5a5' : '#a5b4fc', fontWeight: 600 }}>
                  {a.daysUntilExpiry <= 0 ? 'Expired' : `${a.daysUntilExpiry} days left`}
                </span>
              </td>
              <td>
                {!a.acknowledged ? (
                  <button className='btn-ghost' onClick={() => handleAcknowledge(a.id)}>
                    Dismiss
                  </button>
                ) : (
                  <span style={{ color: '#64748b', fontSize: '0.85rem' }}>Viewed</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
