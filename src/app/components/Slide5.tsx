export default function Slide5() {
  return (
    <div className="max-w-6xl w-full flex flex-col justify-center space-y-5">
      <h2 className="text-3xl" style={{ fontWeight: 300, color: 'var(--text-primary)' }}>
        Existing Categories Weren't Built For This
      </h2>

      <p className="text-base" style={{ color: 'var(--text-secondary)', fontWeight: 300 }}>
        The current market is fragmented across adjacent functions. None of them produce decisions.
      </p>

      <div className="space-y-4">
        <div className="grid grid-cols-3 gap-4 pb-2 border-b-2" style={{ borderColor: 'var(--border-default)' }}>
          <p className="text-xs uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>Category</p>
          <p className="text-xs uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>What They Do</p>
          <p className="text-xs uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>Why They Don't Solve This</p>
        </div>

        {[
          {
            category: 'Product analytics',
            examples: 'Amplitude, Mixpanel, Pendo',
            what: 'Describe what happened inside a product',
            why: 'No decision; no organizational context'
          },
          {
            category: 'AI evaluation & observability',
            examples: 'Arize, Weights & Biases, Humanloop',
            what: 'Evaluate the model',
            why: 'No strategic context; sells to ML engineers, not operators'
          },
          {
            category: 'Advisory & consulting',
            examples: '',
            what: 'Deliver an opinion at one point in time',
            why: 'Non-scalable, non-persistent, non-productized'
          },
          {
            category: 'Strategic platforms',
            examples: 'Microsoft, Salesforce, Google',
            what: 'Operate enterprise software at scale',
            why: 'AI is a feature inside a suite, not a decision substrate'
          },
          {
            category: 'BI & planning tools',
            examples: 'Tableau, Looker, Anaplan',
            what: 'Provide tools to think with',
            why: "Require analysts; don't reason about operator capacity"
          }
        ].map((row, index) => (
          <div key={index} className="grid grid-cols-3 gap-4 py-2 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
            <div>
              <p className="text-sm" style={{ color: 'var(--text-primary)', fontWeight: 400 }}>{row.category}</p>
              {row.examples && <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>{row.examples}</p>}
            </div>
            <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>{row.what}</p>
            <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>{row.why}</p>
          </div>
        ))}
      </div>

      <p className="text-xl text-center pt-2" style={{ fontWeight: 300, color: 'var(--text-primary)' }}>
        Everyone serves an adjacent function. No one operates at the decision-infrastructure layer.
      </p>
    </div>
  );
}
