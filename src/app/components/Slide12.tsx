export default function Slide12() {
  return (
    <div className="max-w-6xl w-full flex flex-col justify-center space-y-5">
      <h2 className="text-3xl" style={{ fontWeight: 300, color: 'var(--text-primary)' }}>
        Why Now
      </h2>

      <p className="text-xl" style={{ color: 'var(--text-secondary)', fontWeight: 300 }}>
        The future bottleneck is not access to AI. It is decision coherence.
      </p>

      <div className="grid grid-cols-2 gap-5">
        <div
          className="p-5 rounded-lg"
          style={{
            backgroundColor: 'var(--surface-card)',
            border: '1px solid var(--border-subtle)'
          }}
        >
          <p className="text-4xl mb-2" style={{ fontWeight: 300, color: 'var(--text-primary)' }}>$684B</p>
          <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            invested in AI 2025. $547B+ failed to deliver value.
          </p>
        </div>

        <div
          className="p-5 rounded-lg"
          style={{
            backgroundColor: 'var(--surface-card)',
            border: '1px solid var(--border-subtle)'
          }}
        >
          <p className="text-4xl mb-2" style={{ fontWeight: 300, color: 'var(--text-primary)' }}>52.5%</p>
          <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            of global VC went to AI in 2025. Every funded product hits strategic inflection within 18mo.
          </p>
        </div>

        <div
          className="p-5 rounded-lg"
          style={{
            backgroundColor: 'var(--surface-accent)',
            border: '1px solid var(--accent-warning)'
          }}
        >
          <p
            className="text-4xl mb-2 font-mono"
            style={{ fontWeight: 300, color: 'var(--accent-warning)' }}
          >
            17% → 42%
          </p>
          <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            Abandonment accelerating. 2.5x increase in one year.
          </p>
          <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>S&P Global</p>
        </div>

        <div
          className="p-5 rounded-lg"
          style={{
            backgroundColor: 'var(--surface-card)',
            border: '1px solid var(--border-subtle)'
          }}
        >
          <p className="text-4xl mb-2" style={{ fontWeight: 300, color: 'var(--text-primary)' }}>67% vs 33%</p>
          <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            Vendor-led vs. internal AI project success rate.
          </p>
          <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>MIT NANDA</p>
        </div>
      </div>

      <div className="space-y-2 pt-2">
        <p className="text-lg text-center" style={{ fontWeight: 300, color: 'var(--text-primary)' }}>
          The substrate flywheel only compounds for the company that captures volume first.
        </p>
        <p className="text-lg text-center" style={{ fontWeight: 300, color: 'var(--text-primary)' }}>
          Cross-environment intelligence is a one-time category-formation opportunity.
        </p>
      </div>
    </div>
  );
}
