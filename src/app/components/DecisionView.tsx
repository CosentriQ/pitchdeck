/**
 * DecisionView — high-fidelity mockup of the CoTerminal Decision module.
 * Replaces DecisionDashboardMockup on Slide 6.
 * Mockup represents the live product UI at cosentriq.com.
 * All styling is inline + scoped to this component (does NOT use deck theme tokens)
 * because this is the product, not the deck — it stays dark regardless of deck mode.
 */

// Hard-coded CoTerminal product palette
const C = {
  bg: '#0a0a0a',
  card: '#141414',
  border: 'rgba(255,255,255,0.06)',
  borderHover: 'rgba(255,255,255,0.12)',
  text: '#f6f4f0',
  textSecondary: '#bec6b8',
  textMuted: '#6b7a73',
  positive: '#97c459',
  warning: '#e4b364',
  danger: '#e88a8a',
  mono: "ui-monospace, 'SF Mono', Menlo, monospace"
} as const;

export default function DecisionView() {
  return (
    <div
      style={{
        backgroundColor: C.bg,
        borderRadius: 8,
        overflow: 'hidden',
        border: `1px solid ${C.border}`,
        color: C.text,
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif',
        display: 'grid',
        gridTemplateColumns: '158px 1fr',
        boxSizing: 'border-box',
        width: '100%',
        maxWidth: 980
      }}
    >
      {/* ============ SIDEBAR ============ */}
      <aside style={{ backgroundColor: C.bg, borderRight: `1px solid ${C.border}`, padding: '14px 12px' }}>
        {/* Brand */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 4px 14px' }}>
          <div
            style={{
              width: 18,
              height: 18,
              borderRadius: '50%',
              border: `1.5px solid ${C.positive}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <div style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: C.positive }} />
          </div>
          <div>
            <div style={{ fontSize: 11, color: C.text, letterSpacing: '0.02em', lineHeight: 1.2 }}>
              CoTerminal
            </div>
            <div style={{ fontSize: 9, color: C.textMuted, letterSpacing: '0.02em' }}>by CosentriQ</div>
          </div>
        </div>

        {/* Project context */}
        <div
          style={{
            padding: '8px 4px 14px',
            borderBottom: '1px solid rgba(255,255,255,0.04)',
            marginBottom: 10
          }}
        >
          <div style={{ marginBottom: 6 }}>
            <span
              style={{
                display: 'inline-block',
                width: 5,
                height: 5,
                borderRadius: '50%',
                backgroundColor: C.positive,
                marginRight: 6,
                verticalAlign: 'middle'
              }}
            />
            <span
              style={{
                fontSize: 9,
                color: C.textMuted,
                textTransform: 'uppercase',
                letterSpacing: '0.08em'
              }}
            >
              AI copilot for RevOps
            </span>
          </div>
        </div>

        {/* Greeting */}
        <div style={{ fontSize: 10, color: C.textMuted, padding: 4, marginTop: 6 }}>Welcome back,</div>
        <div style={{ fontSize: 14, color: C.text, padding: '0 4px 10px', fontWeight: 400 }}>Alex</div>

        {/* Org chip */}
        <div
          style={{
            display: 'inline-block',
            fontSize: 10,
            padding: '3px 8px',
            border: `1px solid rgba(151,196,89,0.3)`,
            color: C.positive,
            borderRadius: 4,
            margin: '0 4px 14px',
            backgroundColor: 'rgba(151,196,89,0.04)'
          }}
        >
          Revliy Inc.
        </div>

        {/* Module nav */}
        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 1 }}>
          {[
            { label: 'Decision', active: true },
            { label: 'Canvas' },
            { label: 'Risk Modeling' },
            { label: 'Money Reality' },
            { label: 'Market Strategy' },
            { label: 'AI Foundation' },
            { label: 'Build Path' }
          ].map((item) => (
            <li
              key={item.label}
              style={{
                fontSize: 11,
                color: item.active ? C.positive : C.textSecondary,
                backgroundColor: item.active ? 'rgba(151,196,89,0.06)' : 'transparent',
                padding: '7px 10px',
                borderRadius: 4
              }}
            >
              {item.label}
            </li>
          ))}
        </ul>
      </aside>

      {/* ============ MAIN CONTENT ============ */}
      <main style={{ padding: '16px 22px 22px' }}>
        {/* Top header bar */}
        <div
          style={{
            display: 'flex',
            gap: 14,
            alignItems: 'center',
            paddingBottom: 14,
            borderBottom: '1px solid rgba(255,255,255,0.04)',
            marginBottom: 18
          }}
        >
          <div
            style={{
              fontSize: 10,
              padding: '4px 9px',
              borderRadius: 999,
              backgroundColor: 'rgba(228,179,100,0.1)',
              color: C.warning,
              border: '1px solid rgba(228,179,100,0.2)'
            }}
          >
            <span
              style={{
                display: 'inline-block',
                width: 5,
                height: 5,
                borderRadius: '50%',
                backgroundColor: C.warning,
                marginRight: 5,
                verticalAlign: 'middle'
              }}
            />
            AI copilot for RevOps teams
          </div>
          <div style={{ display: 'flex', gap: 16, flex: 1 }}>
            {[
              { label: 'MRR', value: '$12K' },
              { label: 'Users', value: '312 (67 paying)' },
              { label: 'Stage', value: 'Stalled growth', warn: true },
              { label: 'Runway', value: '7.2mo' }
            ].map((m) => (
              <div key={m.label} style={{ display: 'flex', flexDirection: 'column' }}>
                <span
                  style={{
                    fontSize: 9,
                    color: C.textMuted,
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em'
                  }}
                >
                  {m.label}
                </span>
                <span
                  style={{
                    fontSize: 11,
                    color: m.warn ? C.warning : C.text,
                    fontFamily: C.mono,
                    marginTop: 2
                  }}
                >
                  {m.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Two-column body: verdict + right rail */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 200px', gap: 22 }}>
          {/* LEFT COLUMN — verdict content */}
          <div>
            <div
              style={{
                fontSize: 9,
                color: C.textMuted,
                textTransform: 'uppercase',
                letterSpacing: '0.12em',
                display: 'inline-block',
                padding: '3px 8px',
                border: `1px solid ${C.border}`,
                borderRadius: 4,
                backgroundColor: C.card,
                marginBottom: 16
              }}
            >
              THE DECISION
            </div>
            <div
              style={{
                fontSize: 56,
                fontWeight: 300,
                color: C.text,
                lineHeight: 1,
                letterSpacing: '-0.01em',
                marginBottom: 14
              }}
            >
              Pivot
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                fontSize: 11,
                color: C.positive,
                marginBottom: 16
              }}
            >
              <span style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: C.positive }} />
              82% Confidence
            </div>
            <div
              style={{
                fontSize: 15,
                color: C.text,
                fontWeight: 400,
                lineHeight: 1.5,
                marginBottom: 22,
                maxWidth: 520
              }}
            >
              You're solving the right problem — for the wrong user.
            </div>

            {/* Impact metrics */}
            <div
              style={{
                fontSize: 9,
                color: C.textMuted,
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                marginBottom: 8
              }}
            >
              PROJECTED IMPACT · 90 DAYS
            </div>
            <div style={{ display: 'flex', gap: 56, marginBottom: 20 }}>
              {[
                { label: 'REVENUE RECOVERY', value: '+28%', color: C.positive },
                { label: 'MRR', value: '+$42K', color: C.positive },
                { label: 'RUNWAY RISK', value: '-12%', color: C.danger }
              ].map((m) => (
                <div key={m.label} style={{ display: 'flex', flexDirection: 'column' }}>
                  <div
                    style={{
                      fontSize: 38,
                      fontWeight: 300,
                      fontFamily: C.mono,
                      lineHeight: 1,
                      color: m.color
                    }}
                  >
                    {m.value}
                  </div>
                  <div
                    style={{
                      fontSize: 9,
                      color: C.textMuted,
                      textTransform: 'uppercase',
                      letterSpacing: '0.08em',
                      marginTop: 6
                    }}
                  >
                    {m.label}
                  </div>
                </div>
              ))}
            </div>

            <div
              style={{
                fontSize: 9,
                color: C.textMuted,
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                marginBottom: 8
              }}
            >
              ROOT CAUSE
            </div>
            <div
              style={{
                fontSize: 12,
                color: C.textSecondary,
                lineHeight: 1.55,
                maxWidth: 520,
                marginBottom: 14
              }}
            >
              The product is solving a real problem with strong AI capability, but it's pointed at a generalist user when the data shows a vertical user is the one rewarding it.
            </div>

            {[
              {
                color: C.warning,
                label: 'USER EXPERIENCE',
                text: 'Onboarding is generic. Vertical users figure out value despite the UX, not because of it.'
              },
              {
                color: C.positive,
                label: 'VALUE DELIVERY',
                text: "The AI is delivering value, but more specific than the product's framing suggests."
              },
              {
                color: C.danger,
                label: 'PMF SIGNAL',
                text: 'Cohort retention is dramatically uneven. Vertical 90-day retention: 68%. Generalist: 22%.'
              }
            ].map((row) => (
              <div key={row.label} style={{ display: 'flex', gap: 10, marginBottom: 12 }}>
                <div
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: '50%',
                    marginTop: 6,
                    flexShrink: 0,
                    backgroundColor: row.color
                  }}
                />
                <div>
                  <div
                    style={{
                      fontSize: 9,
                      color: C.textMuted,
                      textTransform: 'uppercase',
                      letterSpacing: '0.08em',
                      marginBottom: 3
                    }}
                  >
                    {row.label}
                  </div>
                  <div style={{ fontSize: 12, color: C.text, lineHeight: 1.5 }}>{row.text}</div>
                </div>
              </div>
            ))}
          </div>

          {/* RIGHT COLUMN — three stacked side panels */}
          <div>
            {/* Why this decision */}
            <div
              style={{
                backgroundColor: C.card,
                border: `1px solid ${C.border}`,
                borderRadius: 6,
                padding: '14px 16px',
                marginBottom: 12
              }}
            >
              <div
                style={{
                  fontSize: 9,
                  color: C.textMuted,
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  marginBottom: 12
                }}
              >
                WHY THIS DECISION
              </div>
              {[
                {
                  n: '01',
                  title: 'AI stronger than product asks of it',
                  body:
                    'Pricing captures 60% of demonstrated WTP — gap is positioning, not product.'
                },
                {
                  n: '02',
                  title: 'Generalist framing in shifting market',
                  body: 'Two vertical-native AI competitors shipped in last 90 days.'
                },
                {
                  n: '03',
                  title: 'Cohort signal points to real ICP',
                  body: "Power users skew toward a vertical you don't market to. Retention 2.3x average."
                }
              ].map((item) => (
                <div key={item.n} style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
                  <div
                    style={{
                      fontSize: 10,
                      color: C.positive,
                      fontWeight: 500,
                      flexShrink: 0,
                      fontFamily: C.mono,
                      paddingTop: 1
                    }}
                  >
                    {item.n}
                  </div>
                  <div>
                    <div
                      style={{
                        fontSize: 11,
                        color: C.text,
                        fontWeight: 400,
                        lineHeight: 1.4,
                        marginBottom: 3
                      }}
                    >
                      {item.title}
                    </div>
                    <div style={{ fontSize: 10, color: C.textSecondary, lineHeight: 1.55 }}>
                      {item.body}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* AI Risk layer */}
            <div
              style={{
                backgroundColor: C.card,
                border: `1px solid ${C.border}`,
                borderRadius: 6,
                padding: '14px 16px',
                marginBottom: 12
              }}
            >
              <div
                style={{
                  fontSize: 9,
                  color: C.textMuted,
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  marginBottom: 12
                }}
              >
                AI RISK LAYER
              </div>
              {[
                {
                  title: 'Infrastructure scale',
                  sub: 'Inference hits 38% rev by M4',
                  tag: 'HIGH',
                  color: C.danger
                },
                {
                  title: 'Commoditization',
                  sub: 'Core AI table-stakes by Q3',
                  tag: 'MED',
                  color: C.warning
                },
                {
                  title: 'Model dependency',
                  sub: 'Single-provider exposure',
                  tag: 'MED',
                  color: C.warning
                }
              ].map((r) => (
                <div
                  key={r.title}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    padding: '7px 0',
                    borderBottom: '1px solid rgba(255,255,255,0.04)'
                  }}
                >
                  <div>
                    <div style={{ fontSize: 11, color: C.text, fontWeight: 400 }}>{r.title}</div>
                    <div style={{ fontSize: 10, color: C.textSecondary, marginTop: 2 }}>{r.sub}</div>
                  </div>
                  <span
                    style={{
                      fontSize: 9,
                      padding: '2px 7px',
                      borderRadius: 3,
                      fontWeight: 500,
                      backgroundColor: `${r.color}20`,
                      color: r.color,
                      border: `1px solid ${r.color}40`
                    }}
                  >
                    {r.tag}
                  </span>
                </div>
              ))}
            </div>

            {/* Next steps */}
            <div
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
                  marginBottom: 12
                }}
              >
                NEXT STEPS
              </div>
              {[
                { text: 'Narrow product to vertical workflow where AI wins clearly', time: 'Wk 1-2' },
                { text: 'Reprice to match AI-delivered value', time: 'Wk 2-3' },
                { text: 'Ship vertical-specific onboarding', time: 'Wk 3-4' }
              ].map((n, i) => (
                <div
                  key={i}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: 12,
                    padding: '9px 10px',
                    marginBottom: 7,
                    borderLeft: `2px solid ${C.warning}`,
                    backgroundColor: 'rgba(228,179,100,0.04)',
                    borderRadius: '0 4px 4px 0'
                  }}
                >
                  <div style={{ fontSize: 11, color: C.text, lineHeight: 1.4 }}>{n.text}</div>
                  <div style={{ fontSize: 10, color: C.textMuted, fontFamily: C.mono, flexShrink: 0 }}>
                    {n.time}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}