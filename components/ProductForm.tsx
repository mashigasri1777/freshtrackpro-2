import { useState } from 'react';
import type { Product } from '@/lib/store';

export default function ProductForm({ 
  product, onSave, onCancel 
}: { 
  product: Product | null, onSave: (p: Partial<Product>) => void, onCancel: () => void 
}) {
  const [formData, setFormData] = useState<Partial<Product>>(product || {
    name: '', category: 'General', quantity: 0, unit: 'Pcs',
    expiryDate: new Date(Date.now() + 86400000*30).toISOString().split('T')[0],
    purchaseDate: new Date().toISOString().split('T')[0],
    supplier: '', batchNumber: '', location: '',
  });

  return (
    <div className='modal-overlay' onClick={(e) => { if(e.target === e.currentTarget) onCancel(); }}>
      <div className='modal-box glass-card'>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }}>{product ? 'Edit Product' : 'Add New Product'}</h2>
          <button onClick={onCancel} style={{ background: 'none', border: 'none', color: '#64748b', cursor: 'pointer', fontSize: '1.2rem' }}>✕</button>
        </div>

        <form onSubmit={(e) => { e.preventDefault(); onSave(formData); }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
            <div style={{ gridColumn: 'span 2' }}>
              <label style={{ display: 'block', fontSize: '0.8rem', color: '#94a3b8', marginBottom: '0.4rem' }}>Product Name *</label>
              <input required className='form-input' value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} placeholder='e.g., Whole Milk' />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', color: '#94a3b8', marginBottom: '0.4rem' }}>Category</label>
              <input className='form-input' value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} placeholder='e.g., Dairy' />
            </div>

            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <div style={{ flex: 2 }}>
                <label style={{ display: 'block', fontSize: '0.8rem', color: '#94a3b8', marginBottom: '0.4rem' }}>Quantity *</label>
                <input required type='number' min='0' className='form-input' value={formData.quantity} onChange={e => setFormData({...formData, quantity: Number(e.target.value)})} />
              </div>
              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', fontSize: '0.8rem', color: '#94a3b8', marginBottom: '0.4rem' }}>Unit</label>
                <input className='form-input' value={formData.unit} onChange={e => setFormData({...formData, unit: e.target.value})} placeholder='Pcs' />
              </div>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', color: '#fca5a5', marginBottom: '0.4rem' }}>Expiry Date *</label>
              <input required type='date' className='form-input' style={{ borderColor: 'rgba(239,68,68,0.3)' }} value={formData.expiryDate} onChange={e => setFormData({...formData, expiryDate: e.target.value})} />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', color: '#94a3b8', marginBottom: '0.4rem' }}>Purchase Date</label>
              <input type='date' className='form-input' value={formData.purchaseDate} onChange={e => setFormData({...formData, purchaseDate: e.target.value})} />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', color: '#94a3b8', marginBottom: '0.4rem' }}>Supplier Details</label>
              <input className='form-input' value={formData.supplier} onChange={e => setFormData({...formData, supplier: e.target.value})} placeholder='e.g., FreshFarm Co' />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', color: '#94a3b8', marginBottom: '0.4rem' }}>Batch Number</label>
              <input className='form-input' value={formData.batchNumber} onChange={e => setFormData({...formData, batchNumber: e.target.value})} placeholder='Lot/Batch tracking code' />
            </div>
            
            <div style={{ gridColumn: 'span 2' }}>
              <label style={{ display: 'block', fontSize: '0.8rem', color: '#94a3b8', marginBottom: '0.4rem' }}>Storage Location</label>
              <input className='form-input' value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} placeholder='e.g., Aisle 3, Freezer B' />
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '2rem', paddingTop: '1rem', borderTop: '1px solid var(--border-color)' }}>
            <button type='button' className='btn-ghost' onClick={onCancel}>Cancel</button>
            <button type='submit' className='btn-primary'>Save Product</button>
          </div>
        </form>
      </div>
    </div>
  );
}
