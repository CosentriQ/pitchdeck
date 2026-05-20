export default function Slide18() {
  return (
    <div className="max-w-5xl w-full flex flex-col items-center justify-center text-center space-y-12 relative">
      {/* Header context — smaller, sets up the close */}
      <h2 className="text-3xl" style={{ fontWeight: 300, color: 'var(--text-secondary)' }}>
        Building the decision layer for the AI economy.
      </h2>

      {/* Open conversations — moved up into the upper-right, smaller */}
      <div className="absolute top-0 right-0 max-w-xs text-left">
        <p
          className="text-xs mb-3 uppercase tracking-wider"
          style={{ color: 'var(--text-muted)', fontWeight: 500 }}
        >
          Open conversations with
        </p>
        <ul className="space-y-2">
          <li className="text-xs flex items-start gap-2" style={{ color: 'var(--text-secondary)' }}>
            <span style={{ color: 'var(--accent-warning)' }}>•</span>
            Investors aligned with decision intelligence infrastructure
          </li>
          <li className="text-xs flex items-start gap-2" style={{ color: 'var(--text-secondary)' }}>
            <span style={{ color: 'var(--accent-warning)' }}>•</span>
            Distribution partners in advisory networks
          </li>
          <li className="text-xs flex items-start gap-2" style={{ color: 'var(--text-secondary)' }}>
            <span style={{ color: 'var(--accent-warning)' }}>•</span>
            Strategic collaborators in AI infrastructure
          </li>
        </ul>
      </div>

      {/* Hero — the closing two lines */}
      <div className="space-y-6 pt-12">
        <p className="text-6xl leading-tight" style={{ fontWeight: 300, color: 'var(--text-primary)' }}>
          AI changed how organizations execute.
        </p>
        <p className="text-6xl leading-tight" style={{ fontWeight: 300, color: 'var(--text-primary)' }}>
          CosentriQ changes how they{' '}
          <span style={{ color: 'var(--accent-warning)', fontWeight: 500 }}>decide</span>.
        </p>
      </div>

      <div className="absolute bottom-0 text-xs" style={{ color: 'var(--text-muted)' }}>
        <p>Ari Abramson</p>
        <p>Founder & CEO, CosentriQ</p>
        <p className="mt-1">cosentriq.com</p>
      </div>
    </div>
  );
}
