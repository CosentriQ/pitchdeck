import CompetitiveMapView from './CompetitiveMapView';

export default function Slide15() {
  return (
    <div className="max-w-6xl w-full flex flex-col justify-center space-y-10">
      <h2 className="text-4xl" style={{ fontWeight: 300, color: 'var(--text-primary)' }}>
        Competitive Landscape
      </h2>

      <p className="text-xl" style={{ color: 'var(--text-secondary)', fontWeight: 300 }}>
        CosentriQ operates at a layer the market has not yet built.
      </p>

      <div className="space-y-6">
        <div className="grid grid-cols-3 gap-4 pb-3 border-b-2" style={{ borderColor: 'var(--border-default)' }}>
          <p className="text-sm uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>Tier</p>
          <p className="text-sm uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>Examples</p>
          <p className="text-sm uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>Why They're Not Us</p>
        </div>

        {[
          {
            tier: '1. Analytics platforms',
            examples: 'Amplitude, Mixpanel, Pendo, PostHog',
            why: "Describe the past. Don't produce decisions."
          },
          {
            tier: '2. Advisory & consulting',
            examples: 'Boutique AI consultancies, fractional CXOs, Accenture/Deloitte-tier',
            why: 'Non-scalable, non-persistent, opinion at a point in time. Pro converts this tier to distribution channel.'
          },
          {
            tier: '3. AI evaluation & observability',
            examples: 'Arize, Weights & Biases, Humanloop, LangSmith',
            why: 'Evaluate the model, not the strategic context'
          },
          {
            tier: '4. Strategic platforms',
            subtitle: '(future acquirers, not competitors)',
            examples: 'Microsoft, Salesforce, Google, ServiceNow',
            why: 'AI as feature in a suite, not a decision substrate. Likely acquirers.',
            highlight: true
          },
          {
            tier: '5. Adjacent decision tooling',
            examples: 'Tableau, Looker, Causal, Pigment, Anaplan',
            why: 'Tools to think with, not decisions to execute'
          }
        ].map((row, index) => (
          <div
            key={index}
            className="grid grid-cols-3 gap-4 py-4 border-b px-4 rounded"
            style={{
              borderColor: 'var(--border-subtle)',
              backgroundColor: row.highlight ? 'var(--surface-accent)' : 'transparent',
              borderLeft: row.highlight ? '3px solid var(--accent-warning)' : '3px solid transparent'
            }}
          >
            <div>
              <p className="text-base" style={{ color: 'var(--text-primary)', fontWeight: 400 }}>{row.tier}</p>
              {row.subtitle && <p className="text-xs italic mt-0.5" style={{ color: 'var(--accent-warning)' }}>{row.subtitle}</p>}
            </div>
            <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{row.examples}</p>
            <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{row.why}</p>
          </div>
        ))}
      </div>

      <div className="space-y-4 pt-6">
        <p className="text-2xl text-center" style={{ fontWeight: 300, color: 'var(--text-primary)' }}>
          The competitive question is not "who else is doing this?" — no one is.
        </p>
        <p className="text-2xl text-center" style={{ fontWeight: 300, color: 'var(--text-primary)' }}>
          The competitive question is "how fast can CosentriQ capture volume in the wedge before a Tier 4 platform decides to acquire its way in?"
        </p>
      </div>

      {/* CompetitiveMapView — the product already ships a competitive map */}
      <div className="flex justify-center pt-4">
        <div className="scale-[0.8] origin-top">
          <CompetitiveMapView />
        </div>
      </div>
    </div>
  );
}
