'use client';
import { useState } from 'react';
import type { Product } from '@/lib/store';

interface QuickActionsProps {
  products: Product[];
  onRefresh: () => void;
}

export default function QuickActions({ products, onRefresh }: QuickActionsProps) {
  const [activeTab, setActiveTab] = useState<'sale' | 'complaint'>('sale');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  const [formData, setFormData] = useState({
    productId: '',
    quantity: 1,
    totalPrice: '',
    customerName: '',
    issue: '',
    rootCause: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      const selected = products.find(p => p.id === formData.productId);
      const res = await fetch('/api/actions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: activeTab,
          ...formData,
          productName: selected?.name
        })
      });

      const data = await res.json();
      if (res.ok) {
        setMessage({ text: `${activeTab === 'sale' ? 'Sale recorded' : 'Complaint logged'} successfully!`, type: 'success' });
        setFormData({ productId: '', quantity: 1, totalPrice: '', customerName: '', issue: '', rootCause: '' });
        onRefresh();
      } else {
        setMessage({ text: data.error || 'Operation failed', type: 'error' });
      }
    } catch (err) {
      setMessage({ text: 'Network error', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass-card" style={{ padding: '1.5rem' }}>
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
        <button 
          onClick={() => setActiveTab('sale')}
          style={{ 
            background: 'none', border: 'none', color: activeTab === 'sale' ? '#6366f1' : '#64748b', 
            fontWeight: 700, cursor: 'pointer', fontSize: '0.9rem', position: 'relative'
          }}
        >
          Record Sale
          {activeTab === 'sale' && <div style={{ position: 'absolute', bottom: '-1rem', left: 0, width: '100%', height: '2px', background: '#6366f1' }} />}
        </button>
        <button 
          onClick={() => setActiveTab('complaint')}
          style={{ 
            background: 'none', border: 'none', color: activeTab === 'complaint' ? '#f59e0b' : '#64748b', 
            fontWeight: 700, cursor: 'pointer', fontSize: '0.9rem', position: 'relative'
          }}
        >
          Log Complaint
          {activeTab === 'complaint' && <div style={{ position: 'absolute', bottom: '-1rem', left: 0, width: '100%', height: '2px', background: '#f59e0b' }} />}
        </button>
      </div>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
           <div className="form-group">
            <label>Product</label>
            <select 
              required
              className="form-input"
              value={formData.productId}
              onChange={(e) => setFormData({ ...formData, productId: e.target.value })}
            >
              <option value="">Select Item</option>
              {products.map(p => (
                <option key={p.id} value={p.id}>{p.name} ({p.quantity} left)</option>
              ))}
            </select>
          </div>

          {activeTab === 'sale' ? (
            <div className="form-group">
              <label>Quantity</label>
              <input 
                type="number" min="1" required 
                className="form-input"
                value={formData.quantity}
                onChange={(e) => setFormData({ ...formData, quantity: Number(e.target.value) })}
              />
            </div>
          ) : (
            <div className="form-group">
              <label>Customer Name</label>
              <input 
                type="text" placeholder="Optional"
                className="form-input"
                value={formData.customerName}
                onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
              />
            </div>
          )}
        </div>

        {activeTab === 'sale' ? (
           <div className="form-group">
            <label>Total Price ($)</label>
            <input 
              type="number" step="0.01" required 
              className="form-input"
              value={formData.totalPrice}
              onChange={(e) => setFormData({ ...formData, totalPrice: e.target.value })}
            />
          </div>
        ) : (
          <>
            <div className="form-group">
              <label>Issue Description</label>
              <textarea 
                required placeholder="What happened?"
                className="form-input" style={{ height: '60px', padding: '0.75rem' }}
                value={formData.issue}
                onChange={(e) => setFormData({ ...formData, issue: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Root Cause (If known)</label>
              <input 
                type="text" placeholder="e.g. Broken seal"
                className="form-input"
                value={formData.rootCause}
                onChange={(e) => setFormData({ ...formData, rootCause: e.target.value })}
              />
            </div>
          </>
        )}

        {message && (
          <div style={{ 
            padding: '0.75rem', borderRadius: '8px', fontSize: '0.85rem',
            background: message.type === 'success' ? 'rgba(16,185,129,0.1)' : 'rgba(239,68,68,0.1)',
            color: message.type === 'success' ? '#10b981' : '#ef4444',
            border: `1px solid ${message.type === 'success' ? '#10b981' : '#ef4444'}`
          }}>
            {message.text}
          </div>
        )}

        <button 
          type="submit" 
          disabled={loading}
          className={`btn-${activeTab === 'sale' ? 'primary' : 'warning'}`}
          style={{ width: '100%', marginTop: '0.5rem' }}
        >
          {loading ? 'Processing...' : activeTab === 'sale' ? 'Confirm Sale' : 'Submit Feedback'}
        </button>
      </form>
    </div>
  );
}
