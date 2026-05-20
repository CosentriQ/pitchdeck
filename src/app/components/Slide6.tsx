import DecisionView from './DecisionView';

export default function Slide6() {
  return (
    <div className="max-w-6xl w-full flex flex-col justify-center space-y-4">
      <h2 className="text-4xl text-center" style={{ fontWeight: 300, color: 'var(--text-primary)' }}>
        CosentriQ
      </h2>

      <div className="space-y-4">
        <p className="text-xl text-center" style={{ fontWeight: 400, color: 'var(--text-primary)' }}>
          Decision intelligence infrastructure for the AI era.
        </p>

        <p className="text-sm leading-relaxed text-center max-w-3xl mx-auto" style={{ color: 'var(--text-secondary)', fontWeight: 300 }}>
          One intelligence substrate operating across multiple decision environments. Same intelligence architecture. Different decision environments.
        </p>

        <div
          className="p-6 rounded-lg space-y-4"
          style={{
            backgroundColor: 'var(--surface-card)',
            border: '1px solid var(--border-subtle)'
          }}
        >
          <p className="text-sm mb-3" style={{ color: 'var(--text-primary)', fontWeight: 400 }}>
            The substrate produces decisions, not reports:
          </p>

          <div className="grid grid-cols-3 gap-x-6 gap-y-2">
            <div>
              <p className="text-sm" style={{ color: 'var(--text-primary)', fontWeight: 400 }}>Structured decisions</p>
              <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>Bounded, defensible verdicts</p>
            </div>
            <div>
              <p className="text-sm" style={{ color: 'var(--text-primary)', fontWeight: 400 }}>Capacity-aware verdicts</p>
              <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>Factors operator capacity</p>
            </div>
            <div>
              <p className="text-sm" style={{ color: 'var(--text-primary)', fontWeight: 400 }}>Persistent intelligence</p>
              <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>Compounds with each decision</p>
            </div>
          </div>
        </div>

        {/* High-fidelity Decision view — matches live product UI at cosentriq.com */}
        <div className="flex justify-center">
          <div className="scale-[0.65] origin-top">
            <DecisionView />
          </div>
        </div>
      </div>
    </div>
  );
}
