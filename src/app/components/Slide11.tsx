import ProWorkspaceMockup from './ProWorkspaceMockup';

export default function Slide11() {
  return (
    <div className="max-w-6xl w-full flex flex-col justify-center space-y-4">
      <h2 className="text-3xl" style={{ fontWeight: 300, color: 'var(--text-primary)' }}>
        CoTerminal Pro
      </h2>

      <p className="text-base" style={{ color: 'var(--text-secondary)', fontWeight: 300 }}>
        Distribution at scale, without a sales team.
      </p>

      <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
        The decision workspace for advisory firms and consultants to deploy CoTerminal across client portfolios.
      </p>

      <div className="grid grid-cols-2 gap-6">
        <div
          className="p-6 rounded-lg flex flex-col items-center justify-center"
          style={{
            backgroundColor: 'var(--surface-card)',
            border: '1px solid var(--border-subtle)'
          }}
        >
          <p
            className="text-sm mb-6 text-center uppercase tracking-wider"
            style={{ color: 'var(--text-muted)', fontWeight: 500 }}
          >
            The multiplier effect
          </p>
          <div className="flex items-center justify-center gap-6">
            <div className="text-center">
              <p
                className="text-8xl font-mono"
                style={{ fontWeight: 300, color: 'var(--accent-warning)', lineHeight: 1 }}
              >
                1
              </p>
              <p className="text-xs mt-3" style={{ color: 'var(--text-secondary)' }}>
                Pro consultant
              </p>
            </div>
            <p
              className="text-6xl"
              style={{ color: 'var(--text-muted)', fontWeight: 300, lineHeight: 1 }}
            >
              ≈
            </p>
            <div className="text-center">
              <p
                className="text-8xl font-mono"
                style={{ fontWeight: 300, color: 'var(--accent-warning)', lineHeight: 1 }}
              >
                20
              </p>
              <p className="text-xs mt-3" style={{ color: 'var(--text-secondary)' }}>
                SMB customers in revenue
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <p className="text-sm" style={{ color: 'var(--text-primary)', fontWeight: 400 }}>
            Why this changes GTM:
          </p>
          <ul className="space-y-2 pl-4 border-l-2" style={{ borderColor: 'var(--accent-positive)' }}>
            <li className="text-xs" style={{ color: 'var(--text-secondary)' }}>
              ~$6,500/mo ARPA per consultant
            </li>
            <li className="text-xs" style={{ color: 'var(--text-secondary)' }}>
              ~$78K ARR per deploying consultant
            </li>
            <li className="text-xs" style={{ color: 'var(--text-secondary)' }}>
              Consultants scale their practice
            </li>
            <li className="text-xs" style={{ color: 'var(--text-secondary)' }}>
              $500B+ category becomes distribution
            </li>
          </ul>
        </div>
      </div>

      <div className="space-y-3">
        <p className="text-base text-center" style={{ fontWeight: 300, color: 'var(--text-primary)' }}>
          Pro turns the most fragmented adjacent category into a scaled, productized distribution layer.
        </p>

        {/* Mockup - Scaled Down */}
        <div className="flex justify-center">
          <div className="scale-75 origin-top">
            <ProWorkspaceMockup />
          </div>
        </div>
      </div>
    </div>
  );
}
