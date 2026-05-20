/**
 * MoneyRealityView — high-fidelity mockup of the CoTerminal Money Reality module.
 * Pricing & WTP tab. Module-only.
 * Candidate for a new product showcase slide between current Slides 7 and 8.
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

export default function MoneyRealityView() {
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
          MONEY REALITY
        </span>
        <span style={{ fontSize: 10, color: C.positive, display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: C.positive }} />
          INTERACTIVE
        </span>
      </div>

      {/* Tab bar */}
      <div
        style={{
          display: 'flex',
          gap: 24,
          borderBottom: `1px solid ${C.border}`,
          marginBottom: 18
        }}
      >
        {[
          { label: 'Pricing & WTP', active: true },
          { label: 'Forecast & Burn' },
          { label: 'AI Cost Curve' }
        ].map((t) => (
          <div
            key={t.label}
            style={{
              fontSize: 11,
              padding: '8px 0',
              color: t.active ? C.text : C.textMuted,
              borderBottom: `2px solid ${t.active ? C.positive : 'transparent'}`
            }}
          >
            {t.label}
          </div>
        ))}
      </div>

      {/* Three price stat cards */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12, marginBottom: 22 }}>
        {[
          { label: 'CURRENT PRICE', value: '$179', sub: '67 of 312 paying', color: C.text },
          {
            label: 'SELECTED PRICE',
            value: '$254',
            sub: 'At or above recommendation',
            color: C.positive,
            accent: true
          },
          { label: 'WTP CEILING', value: '$299', sub: 'Demonstrated by users', color: C.text }
        ].map((s) => (
          <div
            key={s.label}
            style={{
              backgroundColor: C.card,
              border: `1px solid ${s.accent ? 'rgba(151,196,89,0.3)' : C.border}`,
              borderRadius: 6,
              padding: '14px 16px'
            }}
          >
            <div
              style={{
                fontSize: 9,
                color: C.textMuted,
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                marginBottom: 6
              }}
            >
              {s.label}
            </div>
            <div style={{ fontSize: 24, color: s.color, fontWeight: 400, fontFamily: C.mono, lineHeight: 1.3 }}>
              {s.value}
            </div>
            <div style={{ fontSize: 10, color: C.textMuted, marginTop: 4 }}>{s.sub}</div>
          </div>
        ))}
      </div>

      {/* Slider */}
      <div style={{ marginBottom: 24, padding: '16px 0 12px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
          <span style={{ fontSize: 11, color: C.positive }}>Drag to test pricing</span>
          <span style={{ fontSize: 10, color: C.textMuted, fontFamily: C.mono }}>$179 → $299</span>
        </div>
        <div style={{ position: 'relative', height: 4, backgroundColor: 'rgba(255,255,255,0.06)', borderRadius: 2, marginTop: 28 }}>
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              height: '100%',
              backgroundColor: C.positive,
              borderRadius: 2,
              width: '62.5%'
            }}
          />
          <div
            style={{
              position: 'absolute',
              top: '50%',
              transform: 'translate(-50%, -50%)',
              width: 14,
              height: 14,
              borderRadius: '50%',
              backgroundColor: C.positive,
              border: `2px solid ${C.bg}`,
              boxShadow: `0 0 0 1px ${C.positive}`,
              left: '62.5%'
            }}
          />
          <div
            style={{
              position: 'absolute',
              top: -22,
              transform: 'translateX(-50%)',
              fontSize: 9,
              color: C.positive,
              fontFamily: C.mono,
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              whiteSpace: 'nowrap',
              left: '62.5%'
            }}
          >
            RECOMMENDED $254
          </div>
        </div>
      </div>

      {/* Three outcome cards */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12, marginBottom: 18 }}>
        {[
          { label: 'DAY 90 — CURRENT', value: '$14.4K', color: C.text },
          { label: 'DAY 90 — AT SELECTED', value: '$20.4K', color: C.positive },
          { label: 'LIFT', value: '+$6.0K', sub: '(+42%)', color: C.positive }
        ].map((s) => (
          <div
            key={s.label}
            style={{
              backgroundColor: C.card,
              border: `1px solid ${C.border}`,
              borderRadius: 6,
              padding: '14px 16px'
            }}
          >
            <div
              style={{
                fontSize: 9,
                color: C.textMuted,
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                marginBottom: 6
              }}
            >
              {s.label}
            </div>
            <div style={{ fontSize: 18, color: s.color, fontWeight: 400, fontFamily: C.mono }}>
              {s.value}
              {s.sub && <span style={{ fontSize: 12, color: C.textMuted, marginLeft: 6 }}>{s.sub}</span>}
            </div>
          </div>
        ))}
      </div>

      {/* MRR trajectory chart */}
      <div
        style={{
          backgroundColor: C.card,
          border: `1px solid ${C.border}`,
          borderRadius: 6,
          padding: '14px 16px',
          marginBottom: 14
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 12 }}>
          <div
            style={{
              fontSize: 9,
              color: C.textMuted,
              textTransform: 'uppercase',
              letterSpacing: '0.1em'
            }}
          >
            MRR TRAJECTORY · 90 DAYS
          </div>
          <div style={{ fontSize: 9, color: C.textMuted }}>
            <span
              style={{
                display: 'inline-block',
                width: 12,
                height: 0,
                borderTop: `1px dashed ${C.textSecondary}`,
                verticalAlign: 'middle',
                marginRight: 4
              }}
            />
            Current ·
            <span
              style={{
                display: 'inline-block',
                width: 12,
                height: 0,
                borderTop: `2px solid ${C.positive}`,
                verticalAlign: 'middle',
                margin: '0 4px 0 8px'
              }}
            />
            At selected price
          </div>
        </div>
        <svg viewBox="0 0 580 160" style={{ width: '100%', height: 'auto', display: 'block' }}>
          <defs>
            <pattern id="moneyreality-grid" width="60" height="32" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 32" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
            </pattern>
            <linearGradient id="moneyreality-area" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={C.positive} stopOpacity="0.18" />
              <stop offset="100%" stopColor={C.positive} stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect x="0" y="0" width="580" height="140" fill="url(#moneyreality-grid)" />
          {['$22K', '$17K', '$11K', '$6K', '$0K'].map((label, i) => (
            <text
              key={label}
              x="0"
              y={20 + i * 30}
              fontSize="9"
              fill={C.textMuted}
              fontFamily={C.mono}
            >
              {label}
            </text>
          ))}
          <text x="40" y="156" fontSize="9" fill={C.textMuted} fontFamily={C.mono}>
            Day 0
          </text>
          <text x="280" y="156" fontSize="9" fill={C.textMuted} fontFamily={C.mono}>
            30
          </text>
          <text x="420" y="156" fontSize="9" fill={C.textMuted} fontFamily={C.mono}>
            60
          </text>
          <text x="555" y="156" fontSize="9" fill={C.textMuted} fontFamily={C.mono}>
            90
          </text>
          <path d="M 40 60 Q 200 50 575 14 L 575 140 L 40 140 Z" fill="url(#moneyreality-area)" />
          <path d="M 40 60 Q 200 50 575 14" stroke={C.positive} strokeWidth="2" fill="none" />
          <path
            d="M 40 75 Q 200 70 575 55"
            stroke={C.textSecondary}
            strokeWidth="1.5"
            fill="none"
            strokeDasharray="4 4"
            opacity="0.6"
          />
        </svg>
      </div>

      {/* What this means */}
      <div>
        <div
          style={{
            fontSize: 9,
            color: C.textMuted,
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            marginBottom: 6
          }}
        >
          WHAT THIS MEANS
        </div>
        <div style={{ fontSize: 12, color: C.textSecondary, lineHeight: 1.6, maxWidth: 580 }}>
          Current pricing captures roughly 60% of demonstrated WTP. Repricing to the recommended target captures the gap with no build cost — pure margin. Sequence: capture this first, then run the pivot. The WTP ceiling moves higher after the vertical reframing lands.
        </div>
      </div>
    </div>
  );
}
