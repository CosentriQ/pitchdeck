import RiskModelingView from './RiskModelingView';

export default function Slide10() {
  return (
    <div className="max-w-6xl w-full flex flex-col justify-center space-y-4">
      <h2 className="text-3xl" style={{ fontWeight: 300, color: 'var(--text-primary)' }}>
        The Scale Layer
      </h2>

      <p className="text-base" style={{ color: 'var(--text-secondary)', fontWeight: 300 }}>
        CoTerminal produces decisions. Scale is what comes after the decision.
      </p>

      <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
        The always-on intelligence layer that monitors execution and feeds outcomes back into future decisions.
      </p>

      <div className="space-y-3">
        <div className="grid grid-cols-4 gap-3 pb-2 border-b-2" style={{ borderColor: 'var(--border-default)' }}>
          <p className="text-xs uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>Tier</p>
          <p className="text-xs uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>Purpose</p>
          <p className="text-xs uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>Audience</p>
          <p className="text-xs uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>Horizon</p>
        </div>

        {[
          {
            tier: 'Scale Monitor',
            purpose: 'Continuous visibility into performance',
            audience: 'Startups, growth teams',
            horizon: 'Late 2027'
          },
          {
            tier: 'Scale Intelligence',
            purpose: 'Predictive risk detection, scenario modeling',
            audience: 'Scaling companies',
            horizon: '2028'
          },
          {
            tier: 'Scale Command',
            purpose: 'Decision Rooms, multi-team orchestration',
            audience: 'Enterprises, portfolios',
            horizon: '2028–2029'
          }
        ].map((row, index) => (
          <div
            key={index}
            className="grid grid-cols-4 gap-3 py-2 border-b px-3 rounded"
            style={{
              borderColor: 'var(--border-subtle)',
              backgroundColor: index === 2 ? 'var(--surface-accent)' : 'transparent'
            }}
          >
            <p className="text-sm" style={{ color: 'var(--text-primary)', fontWeight: 400 }}>{row.tier}</p>
            <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>{row.purpose}</p>
            <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>{row.audience}</p>
            <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>{row.horizon}</p>
          </div>
        ))}
      </div>

      <div className="space-y-3">
        <p className="text-base text-center" style={{ fontWeight: 300, color: 'var(--text-primary)' }}>
          Scale transforms one-time diagnostics into permanent intelligence partnerships.
        </p>

        {/* RiskModelingView — Scale builds on the risk surface we already ship today */}
        <div className="flex justify-center">
          <div className="scale-[0.8] origin-top">
            <RiskModelingView />
          </div>
        </div>
      </div>
    </div>
  );
}
