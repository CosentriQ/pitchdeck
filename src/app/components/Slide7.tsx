export default function Slide7() {
  return (
    <div className="max-w-6xl w-full flex flex-col justify-center space-y-4">
      <h2 className="text-3xl" style={{ fontWeight: 300, color: 'var(--text-primary)' }}>
        The Four Decision Environments
      </h2>

      <p className="text-base" style={{ color: 'var(--text-secondary)', fontWeight: 300 }}>
        CoTerminal is the platform. Four environments operate on the shared substrate.
      </p>

      <div className="space-y-3">
        <div className="grid grid-cols-4 gap-3 pb-2 border-b-2" style={{ borderColor: 'var(--border-default)' }}>
          <p className="text-xs uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>Environment</p>
          <p className="text-xs uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>Decision Scope</p>
          <p className="text-xs uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>Buyer Question</p>
          <p className="text-xs uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>Horizon</p>
        </div>

        {[
          {
            env: 'CoTerminal Decision',
            scope: 'AI product decisions',
            question: '"How should our AI product evolve?"',
            horizon: '2026',
            active: true
          },
          {
            env: 'CoTerminal Adoption',
            scope: 'Organizational AI adoption',
            question: '"How should our organization adopt AI?"',
            horizon: '2026',
            active: false
          },
          {
            env: 'CoTerminal Integration',
            scope: 'AI integration into existing products',
            question: '"How should AI be integrated into our existing product?"',
            horizon: '2026',
            active: false
          },
          {
            env: 'CoTerminal Diligence',
            scope: 'AI investment & acquisition decisions',
            question: '"Should we invest in / acquire this AI asset?"',
            horizon: '2027+',
            active: false
          }
        ].map((row, index) => (
          <div
            key={index}
            className="grid grid-cols-4 gap-3 py-2 border-b px-3 rounded"
            style={{
              borderColor: 'var(--border-subtle)',
              backgroundColor: row.active ? 'var(--surface-accent)' : 'transparent'
            }}
          >
            <div>
              <p className="text-sm" style={{ color: 'var(--text-primary)', fontWeight: 400 }}>{row.env}</p>
              {row.active && <span className="inline-block mt-0.5 px-1.5 py-0.5 text-xs rounded" style={{ backgroundColor: 'var(--accent-warning)', color: '#0a0a0a' }}>Active</span>}
            </div>
            <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>{row.scope}</p>
            <p className="text-xs italic" style={{ color: 'var(--text-secondary)' }}>{row.question}</p>
            <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>{row.horizon}</p>
          </div>
        ))}
      </div>

      <p className="text-xs text-center" style={{ color: 'var(--text-muted)' }}>
        Every environment runs on the same substrate — MIA built on OAI³ framework and CAGA scoring engine.
      </p>

      <div className="space-y-3">
        <p className="text-lg text-center" style={{ fontWeight: 300, color: 'var(--text-primary)' }}>
          Same architecture. Different decision environments. Compounding intelligence across all four.
        </p>

        {/* Callout */}
        <p className="text-sm text-center italic" style={{ color: 'var(--accent-warning)' }}>
          Stack analysis from Adoption → Decision verdicts
        </p>

      </div>
    </div>
  );
}
