export function TextField({ label, type = 'text', value, onChange, placeholder, required, step }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-sm font-medium text-[var(--color-ink-text)]">{label}</span>
      <input
        type={type}
        value={value ?? ''}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        step={step}
        className="px-4 py-2.5 rounded-xl border border-black/10 bg-white focus:border-[var(--color-violet)] outline-none transition-colors"
      />
    </label>
  );
}

export function SelectField({ label, value, onChange, options, required }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-sm font-medium text-[var(--color-ink-text)]">{label}</span>
      <select
        value={value ?? ''}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        className="px-4 py-2.5 rounded-xl border border-black/10 bg-white focus:border-[var(--color-violet)] outline-none transition-colors"
      >
        <option value="" disabled>
          Select…
        </option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </label>
  );
}

export function TextAreaField({ label, value, onChange, placeholder, rows = 3 }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-sm font-medium text-[var(--color-ink-text)]">{label}</span>
      <textarea
        value={value ?? ''}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={rows}
        className="px-4 py-2.5 rounded-xl border border-black/10 bg-white focus:border-[var(--color-violet)] outline-none transition-colors resize-none"
      />
    </label>
  );
}
