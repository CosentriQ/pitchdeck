/**
 * RiskModelingView — high-fidelity mockup of the CoTerminal Risk Modeling module.
 * Module-only (no sidebar). Replaces AnalyticsMockup on Slide 10.
 */

const C = {
  bg: '#0a0a0a',
  card: '#141414',
  border: 'rgba(255,255,255,0.06)',
  text: '#f6f4f0',
  textSecondary: '#bec6b8',
  textMuted: '#6b7a73',
  positive: '#97c459',
  warning: '#e4b364',
  danger: '#e88a8a',
  mono: "ui-monospace, 'SF Mono', Menlo, monospace"
} as const;

function SeverityTag({ level }: { level: 'HIGH' | 'MED' | 'LOW' }) {
  const palette: Record<typeof level, string> = {
    HIGH: C.danger,
    MED: C.warning,
    LOW: C.positive
  };
  const c = palette[level];
  return (
    <span
      style={{
        fontSize: 9,
        padding: '2px 7px',
        borderRadius: 3,
        fontWeight: 500,
        backgroundColor: `${c}20`,
        color: c,
        border: `1px solid ${c}40`
      }}
    >
      {level}
    </span>
  );
}

export default function RiskModelingView() {
  return (
    <div
      style={{
        backgroundColor: C.bg,
        border: `1px solid ${C.border}`,
        borderRadius: 8,
        padding: '18px 22px 22px',
        color: C.text,
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif',
        boxSizing: 'border-box',
        width: '100%',
        maxWidth: 820
      }}
    >
      {/* Module header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 18 }}>
        <span
          style={{
            fontSize: 9,
            color: C.textMuted,
            textTransform: 'uppercase',
            letterSpacing: '0.12em',
            padding: '3px 8px',
            border: `1px solid ${C.border}`,
            borderRadius: 4,
            backgroundColor: C.card
          }}
        >
          RISK MODELING
        </span>
        <span style={{ fontSize: 10, color: C.positive, display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: C.positive }} />
          DEEP DIAGNOSTIC
        </span>
      </div>

      {/* Primary Risk callout */}
      <div
        style={{
          border: `1px solid rgba(232,138,138,0.2)`,
          backgroundColor: 'rgba(232,138,138,0.03)',
          borderRadius: 6,
          padding: '16px 18px',
          marginBottom: 18
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
          <span
            style={{
              fontSize: 9,
              color: C.danger,
              textTransform: 'uppercase',
              letterSpacing: '0.12em',
              fontWeight: 500
            }}
          >
            PRIMARY RISK
          </span>
          <span style={{ fontSize: 10, color: C.textMuted }}>The single risk that compounds fastest</span>
        </div>
        <div style={{ fontSize: 18, color: C.text, fontWeight: 400, marginBottom: 8 }}>
          Inference cost curve
        </div>
        <div style={{ fontSize: 12, color: C.textSecondary, lineHeight: 1.55, maxWidth: 580 }}>
          Without architectural shift, AI inference reaches 38% of revenue by month 4. This compounds with model commoditization — by Q3, the capability is table-stakes and the cost structure no longer earns its price.
        </div>
      </div>

      {/* Three risk category cards */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12 }}>
        {[
          {
            title: 'Product Risks',
            subtitle: 'What breaks in the product',
            severity: 'MED' as const,
            count: '2 risks · 2M',
            items: ['Generalist cohort erosion', 'Activation flow degradation'],
            accent: false
          },
          {
            title: 'Business Risks',
            subtitle: 'What breaks in the business',
            severity: 'HIGH' as const,
            count: '1 risk · 1H',
            items: ['Runway compression before next raise'],
            accent: false
          },
          {
            title: 'AI Risks',
            subtitle: 'Five categories no one else names',
            severity: 'HIGH' as const,
            count: '3 risks · 1H 2M',
            items: ['Infrastructure scale', 'Commoditization'],
            footer: '+ 1 more',
            accent: true
          }
        ].map((cat) => (
          <div
            key={cat.title}
            style={{
              backgroundColor: C.card,
              border: `1px solid ${cat.accent ? 'rgba(232,138,138,0.25)' : C.border}`,
              borderRadius: 6,
              padding: '14px 16px'
            }}
          >
            <div style={{ fontSize: 13, color: C.text, marginBottom: 2 }}>{cat.title}</div>
            <div style={{ fontSize: 10, color: C.textMuted }}>{cat.subtitle}</div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                marginTop: 10,
                paddingTop: 10,
                borderTop: '1px solid rgba(255,255,255,0.04)'
              }}
            >
              <SeverityTag level={cat.severity} />
              <span style={{ fontSize: 10, color: C.textMuted, fontFamily: C.mono }}>{cat.count}</span>
            </div>
            <ul style={{ listStyle: 'none', padding: 0, margin: '10px 0 0' }}>
              {cat.items.map((it) => (
                <li key={it} style={{ fontSize: 10, color: C.textSecondary, padding: '3px 0' }}>
                  · {it}
                </li>
              ))}
              {cat.footer && (
                <li style={{ fontSize: 10, color: C.textMuted, padding: '3px 0', fontStyle: 'italic' }}>
                  {cat.footer}
                </li>
              )}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
