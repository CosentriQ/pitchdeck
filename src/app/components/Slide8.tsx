export default function Slide8() {
  return (
    <div className="max-w-6xl w-full flex flex-col justify-center space-y-5">
      <h2 className="text-3xl" style={{ fontWeight: 300, color: 'var(--text-primary)' }}>
        Cross-Environment Intelligence Is The Moat
      </h2>

      <p className="text-base" style={{ color: 'var(--text-secondary)', fontWeight: 300 }}>
        Most competitors see one decision scope. CosentriQ structurally sees across four.
      </p>

      <div className="grid grid-cols-2 gap-6">
        <div className="space-y-2">
          <p className="text-base mb-2" style={{ color: 'var(--text-primary)', fontWeight: 400 }}>
            Single-scope visibility:
          </p>
          <ul className="space-y-1.5 pl-4">
            <li className="text-xs flex items-start gap-2" style={{ color: 'var(--text-secondary)' }}>
              <span style={{ color: 'var(--accent-danger)' }}>×</span>
              Product analytics see the product, not the organization
            </li>
            <li className="text-xs flex items-start gap-2" style={{ color: 'var(--text-secondary)' }}>
              <span style={{ color: 'var(--accent-danger)' }}>×</span>
              Operational platforms see the organization, not the product
            </li>
            <li className="text-xs flex items-start gap-2" style={{ color: 'var(--text-secondary)' }}>
              <span style={{ color: 'var(--accent-danger)' }}>×</span>
              AI evaluation tools see the model, not strategy
            </li>
            <li className="text-xs flex items-start gap-2" style={{ color: 'var(--text-secondary)' }}>
              <span style={{ color: 'var(--accent-danger)' }}>×</span>
              M&A tools see the deal, not the reality
            </li>
          </ul>
        </div>

        <div className="space-y-2">
          <p className="text-base mb-2" style={{ color: 'var(--text-primary)', fontWeight: 400 }}>
            CosentriQ sees across all four:
          </p>
          <div
            className="space-y-1.5 p-4 rounded-lg"
            style={{
              backgroundColor: 'var(--surface-card)',
              border: '1px solid var(--accent-positive)'
            }}
          >
            <div className="flex items-start gap-2">
              <div className="w-1.5 h-1.5 rounded-full mt-1" style={{ backgroundColor: 'var(--accent-positive)' }}></div>
              <p className="text-xs" style={{ color: 'var(--text-primary)' }}>Decision observes the AI product</p>
            </div>
            <div className="flex items-start gap-2">
              <div className="w-1.5 h-1.5 rounded-full mt-1" style={{ backgroundColor: 'var(--accent-positive)' }}></div>
              <p className="text-xs" style={{ color: 'var(--text-primary)' }}>Adoption observes the organization</p>
            </div>
            <div className="flex items-start gap-2">
              <div className="w-1.5 h-1.5 rounded-full mt-1" style={{ backgroundColor: 'var(--accent-positive)' }}></div>
              <p className="text-xs" style={{ color: 'var(--text-primary)' }}>Integration observes the architecture</p>
            </div>
            <div className="flex items-start gap-2">
              <div className="w-1.5 h-1.5 rounded-full mt-1" style={{ backgroundColor: 'var(--accent-positive)' }}></div>
              <p className="text-xs" style={{ color: 'var(--text-primary)' }}>Diligence observes the investment</p>
            </div>
          </div>
        </div>
      </div>

      <p className="text-base text-center pt-6" style={{ fontWeight: 300, color: 'var(--text-primary)' }}>
        Cross-environment intelligence cannot be fast-followed.
      </p>
    </div>
  );
}
