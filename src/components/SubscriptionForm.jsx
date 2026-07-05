import { useEffect, useState } from 'react';
import { TextField, SelectField, TextAreaField } from './FormFields';

const billingOptions = [
  { value: 'weekly', label: 'Weekly' },
  { value: 'monthly', label: 'Monthly' },
  { value: 'quarterly', label: 'Quarterly' },
  { value: 'half_yearly', label: 'Half-yearly' },
  { value: 'yearly', label: 'Yearly' },
  { value: 'one_time', label: 'One-time' },
  { value: 'custom', label: 'Custom (days)' },
];

const emptyForm = {
  name: '', vendor: '', planName: '', description: '', category: '',
  cost: '', currency: 'INR', billingCycle: 'monthly', customCycleDays: '',
  startDate: new Date().toISOString().split('T')[0], autoRenew: true, paymentMethod: '', notes: '',
};

export default function SubscriptionForm({ initialData, categories, onSubmit, onCancel, submitLabel }) {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (initialData) {
      setForm({
        ...emptyForm,
        ...initialData,
        category: initialData.category?._id || initialData.category || '',
        startDate: initialData.startDate ? initialData.startDate.split('T')[0] : emptyForm.startDate,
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
      <TextField label="Name" value={form.name} onChange={set('name')} placeholder="Netflix" required />

      <div className="grid grid-cols-2 gap-4">
        <TextField label="Vendor" value={form.vendor} onChange={set('vendor')} placeholder="Netflix Inc." />
        <TextField label="Plan" value={form.planName} onChange={set('planName')} placeholder="Premium" />
      </div>

      <SelectField
        label="Category"
        value={form.category}
        onChange={set('category')}
        options={(categories || []).map((c) => ({ value: c._id, label: `${c.icon || ''} ${c.name}`.trim() }))}
      />

      <div className="grid grid-cols-2 gap-4">
        <TextField label="Cost" type="number" step="0.01" value={form.cost} onChange={set('cost')} placeholder="499" required />
        <SelectField
          label="Currency"
          value={form.currency}
          onChange={set('currency')}
          options={[{ value: 'INR', label: 'INR (₹)' }, { value: 'USD', label: 'USD ($)' }, { value: 'EUR', label: 'EUR (€)' }]}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <SelectField label="Billing cycle" value={form.billingCycle} onChange={set('billingCycle')} options={billingOptions} required />
        {form.billingCycle === 'custom' && (
          <TextField label="Every X days" type="number" value={form.customCycleDays} onChange={set('customCycleDays')} placeholder="45" />
        )}
      </div>

      <TextField label="Start date" type="date" value={form.startDate} onChange={set('startDate')} required />

      <TextField label="Payment method" value={form.paymentMethod} onChange={set('paymentMethod')} placeholder="HDFC Credit Card" />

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
