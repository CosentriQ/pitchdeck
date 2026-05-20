export default function Slide4() {
  return (
    <div className="max-w-6xl w-full flex flex-col justify-center space-y-6">
      <h2 className="text-3xl" style={{ fontWeight: 300, color: 'var(--text-primary)' }}>
        The Failure Pattern Is Documented
      </h2>

      <p className="text-base leading-relaxed" style={{ color: 'var(--text-secondary)', fontWeight: 300 }}>
        The cost of operating without decision infrastructure is now overwhelming and well-documented.
      </p>

      <div className="grid grid-cols-2 gap-5">
        <div
          className="p-5 rounded-lg"
          style={{
            backgroundColor: 'var(--surface-card)',
            border: '1px solid var(--border-subtle)'
          }}
        >
          <p className="text-4xl mb-2" style={{ fontWeight: 300, color: 'var(--text-primary)' }}>80.3%</p>
          <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            of enterprise AI projects fail to deliver intended business value
          </p>
          <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>RAND, 2025</p>
        </div>

        <div
          className="p-5 rounded-lg"
          style={{
            backgroundColor: 'var(--surface-card)',
            border: '1px solid var(--border-subtle)'
          }}
        >
          <p className="text-4xl mb-2" style={{ fontWeight: 300, color: 'var(--text-primary)' }}>95%</p>
          <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            of generative AI pilots fail to scale to production
          </p>
          <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>MIT NANDA, 2025</p>
        </div>

        <div
          className="p-5 rounded-lg"
          style={{
            backgroundColor: 'var(--surface-card)',
            border: '1px solid var(--border-subtle)'
          }}
        >
          <p className="text-4xl mb-2" style={{ fontWeight: 300, color: 'var(--text-primary)' }}>$547B+</p>
          <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            of $684B 2025 global AI spend failed to deliver intended value
          </p>
          <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>Multiple sources</p>
        </div>

        <div
          className="p-6 rounded-lg"
          style={{
            backgroundColor: 'var(--surface-accent)',
            border: '1px solid var(--accent-warning)'
          }}
        >
          <p
            className="text-5xl mb-2 font-mono"
            style={{ fontWeight: 300, color: 'var(--accent-warning)' }}
          >
            17% → 42%
          </p>
          <p
            className="text-xs leading-relaxed"
            style={{ color: 'var(--text-primary)', fontWeight: 500 }}
          >
            companies abandoning AI initiatives — 2.5x acceleration
          </p>
          <p
            className="text-xs mt-1"
            style={{ color: 'var(--text-secondary)' }}
          >
            S&P Global
          </p>
        </div>
      </div>

      <p className="text-2xl text-center pt-2" style={{ fontWeight: 300, color: 'var(--text-primary)' }}>
        The model works. The decision layer doesn't exist.
      </p>
    </div>
  );
}
