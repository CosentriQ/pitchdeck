export default function Slide2() {
  return (
    <div className="max-w-4xl w-full flex flex-col items-center justify-center text-center space-y-16">
      <div className="space-y-8">
        <p className="text-xl" style={{ color: 'var(--text-secondary)', fontWeight: 300 }}>
          The market has analytics, consulting, and tooling.
        </p>

        <p className="text-6xl leading-tight" style={{ fontWeight: 300, color: 'var(--text-primary)' }}>
          It does not have <span style={{ color: 'var(--accent-warning)', fontWeight: 500 }}>decision infrastructure</span>.
        </p>

        <p className="text-xl" style={{ color: 'var(--text-secondary)', fontWeight: 300 }}>
          That is the gap CosentriQ fills — and the category we are building.
        </p>

        {/* Visual anchor */}
        <div className="flex justify-center pt-4">
          <div className="w-16 h-0.5" style={{ backgroundColor: 'var(--accent-positive)' }}></div>
        </div>
      </div>
    </div>
  );
}
