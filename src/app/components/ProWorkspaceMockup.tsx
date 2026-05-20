export default function ProWorkspaceMockup() {
  return (
    <div className="w-full max-w-5xl bg-white rounded-lg shadow-lg overflow-hidden" style={{ border: '1px solid var(--cosentriq-sage)' }}>
      {/* Header */}
      <div className="px-6 py-4 border-b flex items-center justify-between" style={{ borderColor: 'var(--cosentriq-light-green)', backgroundColor: 'var(--cosentriq-cream)' }}>
        <div>
          <p className="text-sm mb-0.5" style={{ color: 'var(--cosentriq-dark-teal)', fontWeight: 500 }}>CoTerminal Pro Workspace</p>
          <p className="text-xs" style={{ color: 'var(--cosentriq-sage)' }}>Acme Advisory Partners</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-xs" style={{ color: 'var(--cosentriq-sage)' }}>Active Deployments</p>
            <p className="text-lg" style={{ fontWeight: 400, color: 'var(--cosentriq-dark-teal)' }}>23</p>
          </div>
          <span className="text-xs px-3 py-1 rounded-full" style={{ backgroundColor: 'var(--cosentriq-amber)', color: 'var(--cosentriq-dark-teal)' }}>
            Pro Unlimited
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="grid grid-cols-3 gap-6">
          {/* Left Column - Stats */}
          <div className="space-y-4">
            <div>
              <p className="text-xs uppercase tracking-wide mb-3" style={{ color: 'var(--cosentriq-sage)' }}>
                This Month
              </p>
              <div className="space-y-3">
                <div className="p-3 rounded-lg" style={{ backgroundColor: 'var(--cosentriq-light-green)' }}>
                  <p className="text-2xl mb-0.5" style={{ fontWeight: 300, color: 'var(--cosentriq-dark-teal)' }}>23</p>
                  <p className="text-xs" style={{ color: 'var(--cosentriq-sage)' }}>Client Deployments</p>
                </div>
                <div className="p-3 rounded-lg" style={{ backgroundColor: 'var(--cosentriq-light-green)' }}>
                  <p className="text-2xl mb-0.5" style={{ fontWeight: 300, color: 'var(--cosentriq-dark-teal)' }}>$31.2K</p>
                  <p className="text-xs" style={{ color: 'var(--cosentriq-sage)' }}>Revenue Generated</p>
                </div>
                <div className="p-3 rounded-lg" style={{ backgroundColor: 'var(--cosentriq-light-green)' }}>
                  <p className="text-2xl mb-0.5" style={{ fontWeight: 300, color: 'var(--cosentriq-dark-teal)' }}>89%</p>
                  <p className="text-xs" style={{ color: 'var(--cosentriq-sage)' }}>Client Satisfaction</p>
                </div>
              </div>
            </div>
          </div>

          {/* Middle & Right Columns - Client List */}
          <div className="col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-xs uppercase tracking-wide" style={{ color: 'var(--cosentriq-sage)' }}>
                Active Client Diagnostics
              </p>
              <button className="text-xs px-3 py-1.5 rounded-lg" style={{ backgroundColor: 'var(--cosentriq-dark-teal)', color: 'white' }}>
                + New Deployment
              </button>
            </div>

            <div className="space-y-2 max-h-64 overflow-y-auto">
              {[
                { client: 'TechStartup Co', env: 'Adoption', status: 'Processing', progress: 65 },
                { client: 'Enterprise Solutions', env: 'Decision', status: 'Ready', progress: 100 },
                { client: 'InnovateLabs', env: 'Adoption', status: 'Intake', progress: 20 },
                { client: 'GrowthCo', env: 'Decision', status: 'Processing', progress: 45 },
                { client: 'ScaleUp Inc', env: 'Adoption', status: 'Ready', progress: 100 },
                { client: 'DataFlow Systems', env: 'Decision', status: 'Processing', progress: 80 }
              ].map((item, index) => (
                <div
                  key={index}
                  className="p-3 rounded-lg border"
                  style={{ borderColor: 'var(--cosentriq-sage)', backgroundColor: item.status === 'Ready' ? 'var(--cosentriq-light-green)' : 'white' }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <p className="text-sm mb-0.5" style={{ color: 'var(--cosentriq-dark-teal)', fontWeight: 400 }}>{item.client}</p>
                      <p className="text-xs" style={{ color: 'var(--cosentriq-sage)' }}>{item.env}</p>
                    </div>
                    <span
                      className="text-xs px-2 py-0.5 rounded-full"
                      style={{
                        backgroundColor: item.status === 'Ready' ? 'var(--cosentriq-amber)' : 'var(--cosentriq-sage)',
                        color: 'var(--cosentriq-dark-teal)'
                      }}
                    >
                      {item.status}
                    </span>
                  </div>
                  {/* Progress Bar */}
                  <div className="w-full h-1 rounded-full overflow-hidden" style={{ backgroundColor: 'var(--cosentriq-cream)' }}>
                    <div
                      className="h-full transition-all"
                      style={{
                        width: `${item.progress}%`,
                        backgroundColor: item.status === 'Ready' ? 'var(--cosentriq-amber)' : 'var(--cosentriq-medium-teal)'
                      }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
