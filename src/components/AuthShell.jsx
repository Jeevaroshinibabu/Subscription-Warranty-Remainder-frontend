export default function AuthShell({ title, subtitle, children }) {
  return (
    <div className="min-h-screen flex">
      {/* Branding panel */}
      <div className="hidden lg:flex lg:w-1/2 gradient-primary text-white flex-col justify-between p-12 relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-white/10" />
        <div className="absolute bottom-12 -left-16 w-72 h-72 rounded-full bg-white/10" />

        <div className="flex items-center gap-2 relative z-10">
          <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center font-display font-bold text-xl">
            P
          </div>
          <span className="font-display font-bold text-xl">Pocket Patrol</span>
        </div>

        <div className="relative z-10">
          <h1 className="font-display text-4xl font-bold leading-tight mb-4">
            Never get blindsided <br /> by a renewal again.
          </h1>
          <p className="text-white/80 text-lg max-w-md">
            Track every subscription and warranty in one place — know exactly
            what's costing you, and when it's about to renew or expire.
          </p>
        </div>

        <div className="relative z-10 text-white/60 text-sm">
          Built for people who hate surprise charges.
        </div>
      </div>

      {/* Form panel */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-12 bg-[var(--color-paper-dim)]">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-sm p-8 sm:p-10">
          <h2 className="font-display text-2xl font-bold mb-1">{title}</h2>
          <p className="text-[var(--color-muted)] mb-6">{subtitle}</p>
          {children}
        </div>
      </div>
    </div>
  );
}
