import type { Product } from '@/lib/store';

export default function RecentProducts({ products }: { products: Product[] }) {
  if (products.length === 0) return null;

  return (
    <div className='glass-card' style={{ overflow: 'hidden' }}>
      <div style={{ padding: '1.25rem', borderBottom: '1px solid var(--border-color)' }}>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, margin: 0 }}>Recently Added Products</h3>
      </div>
      <table className='data-table'>
        <thead>
          <tr>
            <th>Name</th>
            <th>Category</th>
            <th>Quantity</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id}>
              <td>
                <p style={{ fontWeight: 600, color: '#f1f5f9' }}>{p.name}</p>
                <p style={{ fontSize: '0.75rem', color: '#64748b' }}>by {p.supplier}</p>
              </td>
              <td>
                <span style={{ background: 'rgba(99,102,241,0.1)', color: '#a5b4fc', padding: '0.2rem 0.5rem', borderRadius: '4px', fontSize: '0.75rem' }}>
                  {p.category}
                </span>
              </td>
              <td style={{ fontWeight: 500 }}>
                {p.quantity} <span style={{ color: '#64748b', fontSize: '0.8rem' }}>{p.unit}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
