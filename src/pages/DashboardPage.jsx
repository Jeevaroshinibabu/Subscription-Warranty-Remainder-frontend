import { useEffect, useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { Wallet, Repeat, Clock, Download } from 'lucide-react';
import { getDashboardSummary, exportReportUrl } from '../services/miscService';
import { formatCurrency, relativeDaysLabel } from '../utils/format';
import EmptyState from '../components/EmptyState';

const COLORS = ['#7C3AED', '#FF6B6B', '#2DD4BF', '#FBBF24', '#60A5FA', '#A78BFA', '#34D399', '#94A3B8'];
const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export default function DashboardPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDashboardSummary()
      .then(setData)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="w-10 h-10 rounded-full border-4 border-violet-200 border-t-violet-600 animate-spin" />
      </div>
    );
  }

  const trendData = (data?.monthlyTrend || []).map((m) => ({
    label: `${MONTH_NAMES[m._id.month - 1]}`,
    total: m.total,
  }));

  return (
    <div className="pt-6 md:pt-8 flex flex-col gap-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="font-display text-3xl font-bold">Dashboard</h1>
          <p className="text-[var(--color-muted)] mt-1">Here's where your money's going this month.</p>
        </div>
        <a
          href={exportReportUrl()}
          className="flex items-center gap-2 bg-white shadow-sm rounded-xl px-4 py-2.5 font-medium text-sm hover:shadow-md transition-shadow"
        >
          <Download size={16} /> Export report
        </a>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <SummaryCard
          icon={Wallet}
          label="This month's spend"
          value={formatCurrency(data?.totalMonthlySpend || 0)}
          accent="var(--color-violet)"
        />
        <SummaryCard
          icon={Repeat}
          label="Active subscriptions"
          value={data?.activeSubscriptionsCount ?? 0}
          accent="var(--color-mint)"
        />
        <SummaryCard
          icon={Clock}
          label="Due in 7 days"
          value={data?.upcoming?.length ?? 0}
          accent="var(--color-coral)"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Spend by category */}
        <div className="lg:col-span-1 bg-white rounded-[var(--radius-card)] shadow-sm p-6">
          <h3 className="font-display font-bold mb-4">Spend by category</h3>
          {data?.spendByCategory?.length ? (
            <>
              <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                  <Pie
                    data={data.spendByCategory}
                    dataKey="total"
                    nameKey="_id"
                    innerRadius={55}
                    outerRadius={85}
                    paddingAngle={3}
                  >
                    {data.spendByCategory.map((entry, i) => (
                      <Cell key={entry._id} fill={entry.color || COLORS[i % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(v) => formatCurrency(v)} />
                </PieChart>
              </ResponsiveContainer>
              <ul className="flex flex-col gap-2 mt-2">
                {data.spendByCategory.map((c, i) => (
                  <li key={c._id} className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-2">
                      <span
                        className="w-2.5 h-2.5 rounded-full"
                        style={{ background: c.color || COLORS[i % COLORS.length] }}
                      />
                      {c._id}
                    </span>
                    <span className="font-medium">{formatCurrency(c.total)}</span>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <p className="text-sm text-[var(--color-muted)] text-center py-10">
              No spending recorded yet this month.
            </p>
          )}
        </div>

        {/* Spend trend */}
        <div className="lg:col-span-2 bg-white rounded-[var(--radius-card)] shadow-sm p-6">
          <h3 className="font-display font-bold mb-4">Spend trend (6 months)</h3>
          {trendData.length ? (
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
                <XAxis dataKey="label" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip formatter={(v) => formatCurrency(v)} />
                <Line type="monotone" dataKey="total" stroke="#7C3AED" strokeWidth={3} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-sm text-[var(--color-muted)] text-center py-10">Not enough history yet.</p>
          )}
        </div>
      </div>

      {/* Upcoming renewals/expiries */}
      <div className="bg-white rounded-[var(--radius-card)] shadow-sm p-6">
        <h3 className="font-display font-bold mb-4">Coming up in the next 7 days</h3>
        {data?.upcoming?.length ? (
          <ul className="flex flex-col gap-2">
            {data.upcoming.map((u, i) => (
              <li
                key={i}
                className="flex items-center justify-between px-4 py-3 rounded-xl bg-[var(--color-paper-dim)]"
              >
                <div>
                  <p className="font-medium">{u.name}</p>
                  <p className="text-xs text-[var(--color-muted)] capitalize">{u.type}</p>
                </div>
                <div className="text-right">
                  {u.amount && <p className="font-semibold">{formatCurrency(u.amount)}</p>}
                  <p className="text-xs text-[var(--color-coral)] font-medium">{relativeDaysLabel(u.daysLeft)}</p>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState
            icon={Clock}
            title="All clear for the week"
            subtitle="Nothing renewing or expiring in the next 7 days."
          />
        )}
      </div>
    </div>
  );
}

function SummaryCard({ icon: Icon, label, value, accent }) {
  return (
    <div className="bg-white rounded-[var(--radius-card)] shadow-sm p-5 flex items-center gap-4">
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
        style={{ backgroundColor: `${accent}1A` }}
      >
        <Icon size={22} style={{ color: accent }} />
      </div>
      <div>
        <p className="text-sm text-[var(--color-muted)]">{label}</p>
        <p className="font-display font-bold text-xl">{value}</p>
      </div>
    </div>
  );
}
