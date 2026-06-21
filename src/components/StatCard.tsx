interface StatCardProps {
  label: string;
  value: number;
  gradient: string;
  icon: React.ReactNode;
}

export function StatCard({ label, value, gradient, icon }: StatCardProps) {
  return (
    <div
      className="flex-1 min-w-0 rounded-2xl p-4 shadow-sm flex flex-col gap-2"
      style={{ background: 'var(--surface)' }}
    >
      <div
        className="w-9 h-9 rounded-xl flex items-center justify-center text-white"
        style={{ background: gradient }}
      >
        {icon}
      </div>
      <div>
        <p
          className="text-2xl font-bold leading-none"
          style={{ fontFamily: 'var(--font-poppins)', color: 'var(--text)' }}
        >
          {value}
        </p>
        <p className="text-xs mt-0.5" style={{ color: 'var(--muted)' }}>
          {label}
        </p>
      </div>
    </div>
  );
}
