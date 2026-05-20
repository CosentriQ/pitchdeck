export default function Slide1() {
  return (
    <div className="max-w-5xl w-full flex flex-col items-center justify-center text-center space-y-12">
      <h1
        className="text-7xl tracking-tight"
        style={{ fontWeight: 300, color: 'var(--text-primary)' }}
      >
        CosentriQ
      </h1>

      <div className="max-w-3xl">
        <p className="text-2xl" style={{ fontWeight: 400, color: 'var(--text-primary)' }}>
          Decision intelligence infrastructure for the AI era.
        </p>
      </div>

      <div className="absolute bottom-16 text-sm" style={{ color: 'var(--text-muted)' }}>
        <p>Ari Abramson — Founder & CEO</p>
        <p>cosentriq.com</p>
      </div>
    </div>
  );
}
