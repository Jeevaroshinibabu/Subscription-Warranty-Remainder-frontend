import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import AuthShell from '../components/AuthShell';
import { Field } from './LoginPage';

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await register(form);
      toast.success('Account created! Welcome to Pocket Patrol.');
      navigate('/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      title="Create your account"
      subtitle="Takes less than a minute."
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Field
          label="Name"
          type="text"
          value={form.name}
          onChange={(v) => setForm({ ...form, name: v })}
          placeholder="Your name"
          required
        />
        <Field
          label="Email"
          type="email"
          value={form.email}
          onChange={(v) => setForm({ ...form, email: v })}
          placeholder="you@example.com"
          required
        />
        <Field
          label="Password"
          type="password"
          value={form.password}
          onChange={(v) => setForm({ ...form, password: v })}
          placeholder="At least 6 characters"
          required
        />
        <button
          type="submit"
          disabled={loading}
          className="mt-2 gradient-primary text-white font-semibold rounded-xl py-3 hover:opacity-90 transition-opacity disabled:opacity-60"
        >
          {loading ? 'Creating account…' : 'Create account'}
        </button>
      </form>
      <p className="text-sm text-[var(--color-muted)] mt-6 text-center">
        Already have an account?{' '}
        <Link to="/login" className="text-[var(--color-violet)] font-semibold">
          Log in
        </Link>
      </p>
    </AuthShell>
  );
}
