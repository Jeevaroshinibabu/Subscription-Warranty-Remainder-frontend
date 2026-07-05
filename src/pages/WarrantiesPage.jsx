import { useEffect, useState } from 'react';
import { Plus, Search, ShieldCheck } from 'lucide-react';
import toast from 'react-hot-toast';
import { getWarranties, createWarranty, updateWarranty, deleteWarranty } from '../services/warrantyService';
import { getCategories } from '../services/miscService';
import WarrantyCard from '../components/WarrantyCard';
import WarrantyForm from '../components/WarrantyForm';
import Modal from '../components/Modal';
import EmptyState from '../components/EmptyState';
import ConfirmDialog from '../components/ConfirmDialog';

const statusFilters = [
  { value: '', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'expired', label: 'Expired' },
  { value: 'claimed', label: 'Claimed' },
];

export default function WarrantiesPage() {
  const [warranties, setWarranties] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const load = () => {
    setLoading(true);
    getWarranties({ search: search || undefined, status: status || undefined })
      .then((data) => setWarranties(data.warranties))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    getCategories().then((data) => setCategories(data.categories)).catch(() => {});
  }, []);

  useEffect(() => {
    const t = setTimeout(load, 250);
    return () => clearTimeout(t);
  }, [search, status]);

  const openAdd = () => { setEditing(null); setModalOpen(true); };
  const openEdit = (w) => { setEditing(w); setModalOpen(true); };

  const handleSubmit = async (form) => {
    try {
      const payload = {
        ...form,
        purchasePrice: form.purchasePrice ? Number(form.purchasePrice) : undefined,
        warrantyDurationMonths: Number(form.warrantyDurationMonths),
      };
      if (editing) {
        await updateWarranty(editing._id, payload);
        toast.success('Warranty updated');
      } else {
        await createWarranty(payload);
        toast.success('Warranty added');
      }
      setModalOpen(false);
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Something went wrong');
    }
  };

  const handleDelete = async () => {
    try {
      await deleteWarranty(deleteTarget._id);
      toast.success('Warranty deleted');
      setDeleteTarget(null);
      load();
    } catch (err) {
      toast.error('Failed to delete');
    }
  };

  return (
    <div className="pt-6 md:pt-8 flex flex-col gap-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="font-display text-3xl font-bold">Warranties</h1>
          <p className="text-[var(--color-muted)] mt-1">Know exactly when coverage runs out.</p>
        </div>
        <button
          onClick={openAdd}
          className="flex items-center gap-2 gradient-primary text-white font-semibold rounded-xl px-4 py-2.5 hover:opacity-90 transition-opacity"
        >
          <Plus size={18} /> Add warranty
        </button>
      </div>

      <div className="flex items-center gap-3 flex-wrap">
        <div className="flex items-center gap-2 bg-white rounded-xl px-4 py-2.5 shadow-sm flex-1 min-w-[200px]">
          <Search size={16} className="text-[var(--color-muted)]" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search warranties…"
            className="outline-none flex-1 text-sm bg-transparent"
          />
        </div>
        <div className="flex gap-1.5">
          {statusFilters.map((f) => (
            <button
              key={f.value}
              onClick={() => setStatus(f.value)}
              className={`px-3.5 py-2 rounded-xl text-sm font-medium transition-colors ${
                status === f.value ? 'gradient-primary text-white' : 'bg-white text-[var(--color-muted)] hover:bg-black/5'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center h-64">
          <div className="w-10 h-10 rounded-full border-4 border-violet-200 border-t-violet-600 animate-spin" />
        </div>
      ) : warranties.length === 0 ? (
        <EmptyState
          icon={ShieldCheck}
          title="No warranties yet"
          subtitle="Add a product to track when its warranty runs out — appliances, electronics, anything covered."
          actionLabel="Add warranty"
          onAction={openAdd}
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-2">
          {warranties.map((w) => (
            <WarrantyCard key={w._id} warranty={w} onEdit={openEdit} onDelete={setDeleteTarget} />
          ))}
        </div>
      )}

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit warranty' : 'Add warranty'}>
        <WarrantyForm
          initialData={editing}
          categories={categories}
          onSubmit={handleSubmit}
          onCancel={() => setModalOpen(false)}
          submitLabel={editing ? 'Save changes' : 'Add warranty'}
        />
      </Modal>

      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete warranty?"
        message={`This will permanently remove "${deleteTarget?.productName}".`}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
      />
    </div>
  );
}
