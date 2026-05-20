/**
 * CanvasView — high-fidelity mockup of the CoTerminal Canvas module.
 * The "export-ready summary" view — what a founder shares with their board.
 * Replaces VerdictViewMockup on Slide 9.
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

function Sidebar() {
  return (
    <aside style={{ backgroundColor: C.bg, borderRight: `1px solid ${C.border}`, padding: '14px 12px' }}>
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
          <div style={{ fontSize: 11, color: C.text, lineHeight: 1.2 }}>CoTerminal</div>
          <div style={{ fontSize: 9, color: C.textMuted }}>by CosentriQ</div>
        </div>
      </div>
      <div style={{ padding: '8px 4px 14px', borderBottom: '1px solid rgba(255,255,255,0.04)', marginBottom: 10 }}>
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
          <span style={{ fontSize: 9, color: C.textMuted, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
            AI copilot for RevOps
          </span>
        </div>
      </div>
      <div style={{ fontSize: 10, color: C.textMuted, padding: 4, marginTop: 6 }}>Welcome back,</div>
      <div style={{ fontSize: 14, color: C.text, padding: '0 4px 10px', fontWeight: 400 }}>Alex</div>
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
      <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 1 }}>
        {[
          { label: 'Decision' },
          { label: 'Canvas', active: true },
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
  );
}

function TopHeader() {
  return (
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
  );
}

export default function CanvasView() {
  const positions: { h: string; body: React.ReactNode }[] = [
    {
      h: 'ROOT CAUSE',
      body:
        "The product is solving a real problem with strong AI capability, but it's pointed at a generalist user when the data shows a vertical user is the one rewarding it."
    },
    {
      h: 'MONEY POSITION',
      body: (
        <>
          Pricing captures 60% of demonstrated WTP.{' '}
          <strong style={{ color: C.positive, fontWeight: 500 }}>40% gap to ceiling.</strong>
        </>
      )
    },
    { h: 'MARKET POSITION', body: 'Generalist framing in vertical-shifting AI category.' },
    { h: 'AI POSITION', body: 'Capability load-bearing for vertical users, decorative for generalist users.' }
  ];

  return (
    <div
      style={{
        backgroundColor: C.bg,
        borderRadius: 8,
        overflow: 'hidden',
        border: `1px solid ${C.border}`,
        color: C.text,
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif',
        display: 'grid',
        gridTemplateColumns: '158px 1fr',
        boxSizing: 'border-box',
        width: '100%',
        maxWidth: 980
      }}
    >
      <Sidebar />
      <main style={{ padding: '16px 22px 22px' }}>
        <TopHeader />

        {/* Verdict header row */}
        <div
          style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 18 }}
        >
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
                marginBottom: 8
              }}
            >
              CANVAS
            </div>
            <div
              style={{
                fontSize: 9,
                color: C.textMuted,
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                marginBottom: 6
              }}
            >
              VERDICT
            </div>
            <div style={{ fontSize: 44, fontWeight: 300, color: C.text, lineHeight: 1, marginBottom: 14 }}>
              Pivot
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: C.positive }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: C.positive }} />
              82% Confidence
            </div>
          </div>
          <span style={{ fontSize: 10, color: C.positive }}>● EXPORT-READY SUMMARY</span>
        </div>

        {/* Headline + Financial impact card */}
        <div
          style={{
            backgroundColor: C.card,
            border: `1px solid ${C.border}`,
            borderRadius: 6,
            padding: '16px 18px',
            marginBottom: 14
          }}
        >
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
            <div>
              <div
                style={{
                  fontSize: 9,
                  color: C.textMuted,
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  marginBottom: 8
                }}
              >
                HEADLINE REASONING
              </div>
              <div style={{ fontSize: 11, color: C.text, lineHeight: 1.55 }}>
                You're solving the right problem — for the wrong user.
              </div>
            </div>
            <div>
              <div
                style={{
                  fontSize: 9,
                  color: C.textMuted,
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  marginBottom: 8
                }}
              >
                FINANCIAL IMPACT · 90 DAYS
              </div>
              <div style={{ display: 'flex', gap: 36, alignItems: 'baseline' }}>
                {[
                  { v: '+28%', k: 'Revenue recovery', c: C.positive },
                  { v: '+$42K', k: 'MRR', c: C.positive },
                  { v: '-12%', k: 'Runway risk', c: C.danger }
                ].map((m) => (
                  <div key={m.k}>
                    <div
                      style={{
                        fontFamily: C.mono,
                        fontSize: 28,
                        fontWeight: 300,
                        lineHeight: 1,
                        color: m.c
                      }}
                    >
                      {m.v}
                    </div>
                    <div
                      style={{
                        fontSize: 9,
                        color: C.textMuted,
                        textTransform: 'uppercase',
                        letterSpacing: '0.08em',
                        marginTop: 5
                      }}
                    >
                      {m.k}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 2x2 position cards */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 14 }}>
          {positions.map((p) => (
            <div
              key={p.h}
              style={{
                backgroundColor: C.card,
                border: `1px solid ${C.border}`,
                borderRadius: 6,
                padding: '16px 18px'
              }}
            >
              <div
                style={{
                  fontSize: 9,
                  color: C.textMuted,
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  marginBottom: 8
                }}
              >
                {p.h}
              </div>
              <div style={{ fontSize: 11, color: C.text, lineHeight: 1.55 }}>{p.body}</div>
            </div>
          ))}
        </div>

        {/* 30-day next step */}
        <div
          style={{
            backgroundColor: 'rgba(228,179,100,0.04)',
            border: `1px solid rgba(228,179,100,0.2)`,
            borderRadius: 6,
            padding: '14px 16px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}
        >
          <div>
            <div
              style={{
                fontSize: 9,
                color: C.warning,
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                marginBottom: 8
              }}
            >
              30-DAY NEXT STEP
            </div>
            <div style={{ fontSize: 12, color: C.text, lineHeight: 1.5 }}>
              Narrow product to vertical workflow where AI wins clearly
            </div>
          </div>
          <div style={{ fontSize: 10, color: C.textMuted, fontFamily: C.mono }}>Week 1-2</div>
        </div>
      </main>
    </div>
  );
}