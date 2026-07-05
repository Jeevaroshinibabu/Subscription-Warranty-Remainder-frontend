import { useEffect, useState } from 'react';
import { Plus, Search, Repeat } from 'lucide-react';
import toast from 'react-hot-toast';
import {
  getSubscriptions, createSubscription, updateSubscription, deleteSubscription,
} from '../services/subscriptionService';
import { getCategories } from '../services/miscService';
import SubscriptionCard from '../components/SubscriptionCard';
import SubscriptionForm from '../components/SubscriptionForm';
import Modal from '../components/Modal';
import EmptyState from '../components/EmptyState';
import ConfirmDialog from '../components/ConfirmDialog';

const statusFilters = [
  { value: '', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'paused', label: 'Paused' },
  { value: 'cancelled', label: 'Cancelled' },
];

export default function SubscriptionsPage() {
  const [subs, setSubs] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const load = () => {
    setLoading(true);
    getSubscriptions({ search: search || undefined, status: status || undefined })
      .then((data) => setSubs(data.subscriptions))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    getCategories().then((data) => setCategories(data.categories)).catch(() => {});
  }, []);

  useEffect(() => {
    const t = setTimeout(load, 250); // debounce search
    return () => clearTimeout(t);
  }, [search, status]);

  const openAdd = () => { setEditing(null); setModalOpen(true); };
  const openEdit = (sub) => { setEditing(sub); setModalOpen(true); };

  const handleSubmit = async (form) => {
    try {
      const payload = { ...form, cost: Number(form.cost), customCycleDays: form.customCycleDays ? Number(form.customCycleDays) : undefined };
      if (editing) {
        await updateSubscription(editing._id, payload);
        toast.success('Subscription updated');
      } else {
        await createSubscription(payload);
        toast.success('Subscription added');
      }
      setModalOpen(false);
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Something went wrong');
    }
  };

  const handleDelete = async () => {
    try {
      await deleteSubscription(deleteTarget._id);
      toast.success('Subscription deleted');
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
          <h1 className="font-display text-3xl font-bold">Subscriptions</h1>
          <p className="text-[var(--color-muted)] mt-1">Everything renewing automatically, in one place.</p>
        </div>
        <button
          onClick={openAdd}
          className="flex items-center gap-2 gradient-primary text-white font-semibold rounded-xl px-4 py-2.5 hover:opacity-90 transition-opacity"
        >
          <Plus size={18} /> Add subscription
        </button>
      </div>

      <div className="flex items-center gap-3 flex-wrap">
        <div className="flex items-center gap-2 bg-white rounded-xl px-4 py-2.5 shadow-sm flex-1 min-w-[200px]">
          <Search size={16} className="text-[var(--color-muted)]" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search subscriptions…"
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
      ) : subs.length === 0 ? (
        <EmptyState
          icon={Repeat}
          title="No subscriptions yet"
          subtitle="Add your first one — Netflix, gym, software, whatever's quietly billing you."
          actionLabel="Add subscription"
          onAction={openAdd}
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-2">
          {subs.map((sub) => (
            <SubscriptionCard key={sub._id} sub={sub} onEdit={openEdit} onDelete={setDeleteTarget} />
          ))}
        </div>
      )}

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit subscription' : 'Add subscription'}>
        <SubscriptionForm
          initialData={editing}
          categories={categories}
          onSubmit={handleSubmit}
          onCancel={() => setModalOpen(false)}
          submitLabel={editing ? 'Save changes' : 'Add subscription'}
        />
      </Modal>

      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete subscription?"
        message={`This will permanently remove "${deleteTarget?.name}" and its payment history.`}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
      />
    </div>
  );
}
