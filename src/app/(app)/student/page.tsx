import { Users } from 'lucide-react';

export default function StudentPage() {
  return <PlaceholderPage icon={<Users size={32} />} title="Students" />;
}

function PlaceholderPage({ icon, title }: { icon: React.ReactNode; title: string }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
      <div
        className="w-20 h-20 rounded-3xl flex items-center justify-center text-white"
        style={{ background: 'linear-gradient(135deg,#3B82F6,#22D3EE)' }}
      >
        {icon}
      </div>
      <h1
        className="text-2xl font-bold"
        style={{ fontFamily: 'var(--font-poppins)', color: 'var(--text)' }}
      >
        {title}
      </h1>
      <p className="text-sm text-center max-w-xs" style={{ color: 'var(--muted)' }}>
        This feature is coming soon in Phase 2. Stay tuned!
      </p>
      <span
        className="px-4 py-1.5 rounded-full text-xs font-semibold text-white"
        style={{ background: 'linear-gradient(90deg,#3B82F6,#22D3EE)' }}
      >
        Coming Soon
      </span>
    </div>
  );
}
