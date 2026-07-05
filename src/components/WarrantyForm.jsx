import { useEffect, useState } from 'react';
import { TextField, SelectField, TextAreaField } from './FormFields';

const emptyForm = {
  productName: '', brand: '', serialNumber: '', purchaseDate: new Date().toISOString().split('T')[0],
  purchasePrice: '', seller: '', warrantyDurationMonths: '12', extendedWarranty: false, category: '', notes: '',
};

export default function WarrantyForm({ initialData, categories, onSubmit, onCancel, submitLabel }) {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (initialData) {
      setForm({
        ...emptyForm,
        ...initialData,
        category: initialData.category?._id || initialData.category || '',
        purchaseDate: initialData.purchaseDate ? initialData.purchaseDate.split('T')[0] : emptyForm.purchaseDate,
      });
    } else {
      setForm(emptyForm);
    }
  }, [initialData]);

  const set = (field) => (value) => setForm((f) => ({ ...f, [field]: value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <TextField label="Product name" value={form.productName} onChange={set('productName')} placeholder="Samsung Refrigerator" required />

      <div className="grid grid-cols-2 gap-4">
        <TextField label="Brand" value={form.brand} onChange={set('brand')} placeholder="Samsung" />
        <TextField label="Seller" value={form.seller} onChange={set('seller')} placeholder="Amazon" />
      </div>

      <SelectField
        label="Category"
        value={form.category}
        onChange={set('category')}
        options={(categories || []).map((c) => ({ value: c._id, label: `${c.icon || ''} ${c.name}`.trim() }))}
      />

      <TextField label="Serial number" value={form.serialNumber} onChange={set('serialNumber')} placeholder="SN-12345" />

      <div className="grid grid-cols-2 gap-4">
        <TextField label="Purchase date" type="date" value={form.purchaseDate} onChange={set('purchaseDate')} required />
        <TextField label="Purchase price" type="number" step="0.01" value={form.purchasePrice} onChange={set('purchasePrice')} placeholder="25000" />
      </div>

      <TextField label="Warranty duration (months)" type="number" value={form.warrantyDurationMonths} onChange={set('warrantyDurationMonths')} placeholder="24" required />

      <label className="flex items-center gap-2 text-sm font-medium">
        <input
          type="checkbox"
          checked={!!form.extendedWarranty}
          onChange={(e) => set('extendedWarranty')(e.target.checked)}
          className="w-4 h-4 accent-[var(--color-violet)]"
        />
        Extended warranty purchased
      </label>

      <TextAreaField label="Notes" value={form.notes} onChange={set('notes')} placeholder="Anything worth remembering…" />

      <div className="flex gap-3 mt-2">
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 py-2.5 rounded-xl border border-black/10 font-medium hover:bg-[var(--color-paper-dim)] transition-colors"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="flex-1 py-2.5 rounded-xl gradient-primary text-white font-semibold hover:opacity-90 transition-opacity"
        >
          {submitLabel || 'Save'}
        </button>
      </div>
    </form>
  );
}
