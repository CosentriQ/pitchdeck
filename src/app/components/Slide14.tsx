export default function Slide14() {
  return (
    <div className="max-w-6xl w-full flex flex-col justify-center space-y-10">
      <h2 className="text-4xl" style={{ fontWeight: 300, color: 'var(--text-primary)' }}>
        Business Model & Unit Economics
      </h2>

      <p className="text-xl" style={{ color: 'var(--text-secondary)', fontWeight: 300 }}>
        Productized infrastructure margins, not services margins.
      </p>

      <div className="grid grid-cols-2 gap-8">
        <div className="space-y-6">
          <p className="text-lg" style={{ color: 'var(--text-primary)', fontWeight: 400 }}>
            Three Revenue Layers
          </p>
          <div className="space-y-4">
            {[
              {
                layer: 'Diagnostic Intake',
                desc: 'One-time decision intake into an environment',
                price: '$1,997 (Decision, →$2,997 Q3 2026) · $799 (Adoption)'
              },
              {
                layer: 'Continuous Environment Subscription',
                desc: 'Persistent intelligence layer activates after diagnostic',
                price: '$249/mo across environments'
              },
              {
                layer: 'Pro Workspace',
                desc: 'Consultant deployment workspace',
                price: '$999–$1,999/mo'
              }
            ].map((item, index) => (
              <div
                key={index}
                className="p-4 rounded"
                style={{
                  backgroundColor: 'var(--surface-card)',
                  border: '1px solid var(--border-subtle)'
                }}
              >
                <p className="text-base mb-2" style={{ color: 'var(--text-primary)', fontWeight: 400 }}>{item.layer}</p>
                <p className="text-sm mb-2" style={{ color: 'var(--text-secondary)' }}>{item.desc}</p>
                <p className="text-sm font-mono" style={{ color: 'var(--text-muted)' }}>{item.price}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <p className="text-lg" style={{ color: 'var(--text-primary)', fontWeight: 400 }}>
            Unit Economics Snapshot
          </p>
          <div className="space-y-3">
            <div className="grid grid-cols-3 gap-3 pb-2 border-b" style={{ borderColor: 'var(--border-default)' }}>
              <p className="text-xs uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>Metric</p>
              <p className="text-xs uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>Decision</p>
              <p className="text-xs uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>Adoption</p>
            </div>

            {[
              { metric: 'Gross margin (diagnostic)', decision: '~92–96%', adoption: '—' },
              { metric: 'Gross margin (subscription)', decision: '~85–90%', adoption: '~85–90%' },
              { metric: 'Blended LTV per customer', decision: '~$2,890–$4,485', adoption: '~$996' },
              { metric: 'CAC target', decision: '<$500', adoption: '<$200' },
              { metric: 'LTV:CAC', decision: '~6:1 to 9:1', adoption: '~5:1', highlight: true }
            ].map((row, index) => (
              <div
                key={index}
                className="grid grid-cols-3 gap-3 py-2 px-2 rounded"
                style={{
                  backgroundColor: row.highlight ? 'var(--surface-accent)' : 'transparent',
                  border: row.highlight ? '1px solid var(--accent-warning)' : '1px solid transparent'
                }}
              >
                <p className="text-sm" style={{ color: 'var(--text-primary)' }}>{row.metric}</p>
                <p
                  className="text-sm font-mono"
                  style={{ color: row.highlight ? 'var(--accent-warning)' : 'var(--text-secondary)' }}
                >
                  {row.decision}
                </p>
                <p
                  className="text-sm font-mono"
                  style={{ color: row.highlight ? 'var(--accent-warning)' : 'var(--text-secondary)' }}
                >
                  {row.adoption}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-4 space-y-2">
            <p className="text-sm" style={{ color: 'var(--text-primary)', fontWeight: 400 }}>Why the economics work:</p>
            <ul className="space-y-1 text-xs pl-4" style={{ color: 'var(--text-secondary)' }}>
              <li>Diagnostic alone covers CAC — subscription revenue is pure expansion</li>
              <li>Pro turns advisory firms into a managed deployment channel</li>
              <li>Substrate compounds with every diagnostic processed</li>
            </ul>
          </div>
        </div>
      </div>

      <p className="text-xl text-center pt-4" style={{ fontWeight: 300, color: 'var(--text-primary)' }}>
        Structured intelligence becomes more valuable as organizational complexity compounds.
      </p>
    </div>
  );
}
