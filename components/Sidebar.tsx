'use client';
import { useRouter } from 'next/navigation';

interface SidebarProps {
  user: { name: string; email: string; role: string };
  active: string;
}

const NAV_ITEMS = [
  { key: 'dashboard', label: 'Dashboard', icon: '📊', href: '/dashboard' },
  { key: 'products', label: 'Products', icon: '📦', href: '/products' },
  { key: 'alerts', label: 'Alerts', icon: '🔔', href: '/alerts' },
  { key: 'reports', label: 'Reports', icon: '📈', href: '/reports' },
];

export default function Sidebar({ user, active }: SidebarProps) {
  const router = useRouter();

  async function handleLogout() {
    await fetch('/api/auth', { method: 'DELETE' });
    router.push('/login');
    router.refresh();
  }

  return (
    <nav className='sidebar'>
      {/* Brand */}
      <div style={{ marginBottom: '2rem', paddingBottom: '1.5rem', borderBottom: '1px solid rgba(99,102,241,0.2)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.25rem' }}>
          <div style={{
            width: '36px', height: '36px',
            background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
            borderRadius: '10px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '18px',
            boxShadow: '0 4px 15px rgba(99,102,241,0.4)',
          }}>
            🛡️
          </div>
          <div>
            <p style={{ fontWeight: 800, fontSize: '0.9rem', color: '#f1f5f9' }}>FreshTrack</p>
            <p style={{ fontSize: '0.7rem', color: '#475569' }}>Pro</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div style={{ flex: 1 }}>
        <p style={{ fontSize: '0.7rem', fontWeight: 600, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.75rem', paddingLeft: '0.5rem' }}>
          Navigation
        </p>
        {NAV_ITEMS.map((item) => (
          <button
            key={item.key}
            className={`sidebar-link ${active === item.key ? 'active' : ''}`}
            onClick={() => router.push(item.href)}
          >
            <span style={{ fontSize: '1.1rem' }}>{item.icon}</span>
            {item.label}
          </button>
        ))}
      </div>

      {/* User info */}
      <div style={{ borderTop: '1px solid rgba(99,102,241,0.2)', paddingTop: '1rem', marginTop: '1rem' }}>
        <div style={{
          padding: '0.875rem',
          background: 'rgba(99,102,241,0.05)',
          borderRadius: '10px',
          marginBottom: '0.75rem',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{
              width: '36px', height: '36px',
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              borderRadius: '50%',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '1rem', fontWeight: 700, color: 'white',
            }}>
              {user.name && user.name.length > 0 ? user.name[0].toUpperCase() : 'U'}
            </div>
            <div style={{ overflow: 'hidden' }}>
              <p style={{ fontWeight: 600, fontSize: '0.85rem', color: '#f1f5f9', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {user.name}
              </p>
              <p style={{ fontSize: '0.7rem', color: '#475569', textTransform: 'capitalize' }}>{user.role}</p>
            </div>
          </div>
        </div>
        <button
          id='logout-btn'
          className='sidebar-link'
          onClick={handleLogout}
          style={{ color: '#ef4444' }}
        >
          <span>🚪</span> Sign Out
        </button>
      </div>
    </nav>
  );
}
