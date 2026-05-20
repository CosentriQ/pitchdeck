/**
 * BuildPathView — high-fidelity mockup of the CoTerminal Build Path module.
 * Module-only.
 * Optional product showcase slide. Holds well as a "what you actually build" demo
 * if you want a new product slide; otherwise hold for later.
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

function CheckedBox() {
  return (
    <div
      style={{
        width: 14,
        height: 14,
        borderRadius: 3,
        backgroundColor: C.positive,
        flexShrink: 0,
        marginTop: 2,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}
    >
      <svg width="9" height="9" viewBox="0 0 9 9">
        <path
          d="M2 4.5 L4 6.5 L7 2.5"
          stroke={C.bg}
          strokeWidth="1.8"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

export default function BuildPathView() {
  const buildItems = [
    {
      title: 'Vertical-specific onboarding flow',
      delivery: '22% OF DELIVERY',
      meta: '$8K-$15K · 3 weeks',
      impact: 'Activation +18% in target cohort',
      body:
        "Activation lift in the vertical cohort enables the repricing to land — the cohort actually rewarding the product needs to convert at higher rates before the WTP tier matters."
    },
    {
      title: 'Agent-layer architecture migration',
      delivery: '70% OF DELIVERY',
      meta: '$25K-$40K · 6 weeks',
      impact: 'Unlocks pricing tier at WTP ceiling',
      body:
        "The agent architecture unlocks the WTP ceiling. Without it, the product can't deliver the multi-step workflows the vertical user is willing to pay $254/seat for."
    },
    {
      title: 'Cohort analytics surface',
      delivery: '8% OF DELIVERY',
      meta: '$5K-$10K · 2 weeks',
      impact: 'Validates pivot direction in real time',
      body:
        "Direct revenue impact is small. Indirect impact is significant — without it, the founder can't catch course-correction signals in time."
    }
  ];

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
          BUILD PATH
        </span>
        <span style={{ fontSize: 10, color: C.positive, display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: C.positive }} />
          DEEP DIAGNOSTIC
        </span>
      </div>

      {/* Verdict delivery callout */}
      <div
        style={{
          border: `1px solid ${C.border}`,
          backgroundColor: C.card,
          borderRadius: 6,
          padding: '16px 18px',
          marginBottom: 22
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
          <span
            style={{
              fontSize: 9,
              color: C.positive,
              textTransform: 'uppercase',
              letterSpacing: '0.12em',
              fontWeight: 500
            }}
          >
            ● VERDICT DELIVERY
          </span>
          <span style={{ fontSize: 10, color: C.textMuted }}>
            What this build path delivers against the Decision
          </span>
        </div>
        <div style={{ fontSize: 18, color: C.text, fontWeight: 400, marginBottom: 16 }}>
          Agent-layer migration with vertical-specific surface
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 24 }}>
          <div>
            <div
              style={{
                fontSize: 9,
                color: C.textMuted,
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                marginBottom: 4
              }}
            >
              REVENUE RECOVERY
            </div>
            <div
              style={{ fontSize: 28, color: C.positive, fontWeight: 300, fontFamily: C.mono, lineHeight: 1 }}
            >
              +28%
            </div>
            <div style={{ fontSize: 10, color: C.textMuted, marginTop: 4 }}>
              in target cohort over 90 days
            </div>
          </div>
          <div>
            <div
              style={{
                fontSize: 9,
                color: C.textMuted,
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                marginBottom: 4
              }}
            >
              TOTAL INVESTMENT
            </div>
            <div style={{ fontSize: 28, color: C.text, fontWeight: 300, fontFamily: C.mono, lineHeight: 1 }}>
              $38K-$65K
            </div>
            <div style={{ fontSize: 10, color: C.textMuted, marginTop: 4 }}>6–8 weeks</div>
          </div>
          <div>
            <div
              style={{
                fontSize: 9,
                color: C.textMuted,
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                marginBottom: 4
              }}
            >
              PATH
            </div>
            <div style={{ fontSize: 18, color: C.text, fontWeight: 400, lineHeight: 1.2, marginTop: 2 }}>
              Developer MVP
            </div>
            <div style={{ fontSize: 10, color: C.textMuted, marginTop: 4 }}>
              Real engineering, not no-code
            </div>
          </div>
        </div>
      </div>

      {/* Build header */}
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 12 }}>
        <span
          style={{
            fontSize: 9,
            color: C.textMuted,
            textTransform: 'uppercase',
            letterSpacing: '0.12em'
          }}
        >
          BUILD
        </span>
        <span style={{ fontSize: 13, color: C.text }}>What to ship</span>
        <span style={{ fontSize: 10, color: C.textMuted }}>· uncheck items to see scope tradeoffs</span>
      </div>

      {/* Build items */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {buildItems.map((b) => (
          <div
            key={b.title}
            style={{
              backgroundColor: C.card,
              border: `1px solid ${C.border}`,
              borderRadius: 6,
              padding: '14px 16px'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
              <CheckedBox />
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'baseline',
                    marginBottom: 4
                  }}
                >
                  <span style={{ fontSize: 13, color: C.text }}>{b.title}</span>
                  <span style={{ fontSize: 10, color: C.positive, fontFamily: C.mono }}>{b.delivery}</span>
                </div>
                <div style={{ fontSize: 10, color: C.textMuted, fontFamily: C.mono, marginBottom: 6 }}>
                  {b.meta} · <span style={{ color: C.positive }}>{b.impact}</span>
                </div>
                <div style={{ fontSize: 11, color: C.textSecondary, lineHeight: 1.5 }}>{b.body}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
