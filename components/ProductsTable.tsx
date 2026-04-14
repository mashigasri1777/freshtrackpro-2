import type { Product, Alert } from '@/lib/store';

export default function ProductsTable({ 
  products, alerts, onEdit, onDelete 
}: { 
  products: Product[], alerts: Alert[], onEdit: (p: Product) => void, onDelete: (id: string) => void 
}) {
  if (products.length === 0) return (
    <div style={{ padding: '3rem', textAlign: 'center', color: '#64748b' }}>
      <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>📦</div>
      <p style={{ fontSize: '1.1rem', fontWeight: 600, color: '#f1f5f9' }}>No products found</p>
      <p>Add products to build your inventory.</p>
    </div>
  );

  return (
    <table className='data-table'>
      <thead style={{ background: 'rgba(15,23,42,0.8)' }}>
        <tr>
          <th style={{ width: '25%' }}>Product Name</th>
          <th>Category</th>
          <th>Quantity</th>
          <th>Supplier details</th>
          <th>Expiry Date</th>
          <th style={{ textAlign: 'right' }}>Actions</th>
        </tr>
      </thead>
      <tbody>
        {products.map((p) => {
          const alert = alerts.find(a => a.productId === p.id);
          return (
            <tr key={p.id}>
              <td>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div style={{ width: '36px', height: '36px', borderRadius: '8px', background: 'rgba(99,102,241,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem', border: '1px solid rgba(99,102,241,0.2)' }}>
                    📦
                  </div>
                  <div>
                    <p style={{ fontWeight: 600, color: '#f1f5f9', marginBottom: '0.1rem' }}>{p.name}</p>
                    <p style={{ fontSize: '0.75rem', color: '#64748b' }}>ID: {p.id.slice(0,8)}</p>
                  </div>
                </div>
              </td>
              <td>
                <span style={{ background: 'rgba(99,102,241,0.1)', color: '#8b5cf6', padding: '0.2rem 0.6rem', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 500, border: '1px solid rgba(139,92,246,0.3)' }}>
                  {p.category}
                </span>
              </td>
              <td>
                <span style={{ fontWeight: 600, color: '#f1f5f9' }}>{p.quantity}</span>{' '}
                <span style={{ color: '#94a3b8', fontSize: '0.85rem' }}>{p.unit}</span>
              </td>
              <td>
                <p style={{ fontWeight: 500, fontSize: '0.85rem', color: '#e2e8f0', marginBottom: '0.1rem' }}>{p.supplier || 'N/A'}</p>
                <p style={{ fontSize: '0.75rem', color: '#64748b' }}>Batch: {p.batchNumber || 'N/A'}</p>
              </td>
              <td>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <p style={{ fontWeight: 500, color: '#f1f5f9', fontSize: '0.85rem' }}>
                    {new Date(p.expiryDate).toLocaleDateString()}
                  </p>
                  {alert && (
                    <span title={alert.severity + ' alert'} style={{ fontSize: '0.9rem', animation: alert.severity === 'critical' ? 'pulse-ring 2s infinite' : 'none' }}>
                      {alert.severity === 'critical' ? '🚨' : '⚠️'}
                    </span>
                  )}
                </div>
              </td>
              <td style={{ textAlign: 'right' }}>
                <button className='btn-ghost' style={{ marginRight: '0.5rem', padding: '0.4rem 0.75rem' }} onClick={() => onEdit(p)}>
                  ✏️ Edit
                </button>
                <button className='btn-danger' onClick={() => onDelete(p.id)}>
                  🗑️
                </button>
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
