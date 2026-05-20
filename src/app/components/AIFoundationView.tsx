/**
 * AIFoundationView — high-fidelity mockup of the CoTerminal AI Foundation module.
 * Capability tab. Module-only.
 * Candidate to replace MIAInterfaceMockup on Slide 7, or anchor a new product showcase slide.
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

function CapabilityRow({
  name,
  from,
  to,
  gap,
  gapColor
}: {
  name: string;
  from: number;
  to: number;
  gap: number;
  gapColor: string;
}) {
  const pct = Math.round((from / to) * 100);
  return (
    <div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'baseline',
          marginBottom: 4
        }}
      >
        <span style={{ fontSize: 12, color: C.text }}>{name}</span>
        <span style={{ fontSize: 10, color: C.textSecondary, fontFamily: C.mono }}>
          {from} → {to} <span style={{ color: gapColor }}>(gap {gap})</span>
        </span>
      </div>
      <div style={{ height: 6, backgroundColor: 'rgba(255,255,255,0.04)', borderRadius: 3, overflow: 'hidden' }}>
        <div style={{ width: `${pct}%`, height: '100%', backgroundColor: C.positive }} />
      </div>
    </div>
  );
}

export default function AIFoundationView() {
  const todayRows = [
    { label: 'MODEL', value: 'GPT-4o (general-purpose)' },
    { label: 'PROMPT', value: 'Single-shot prompting' },
    { label: 'REASONING', value: 'None — single-pass response' },
    { label: 'OUTPUT', value: 'Text completion' }
  ];
  const requiredRows = [
    { label: 'MODEL', value: 'Claude Sonnet (frontier reasoning)' },
    { label: 'PROMPT', value: 'Structured planning + tool selection' },
    { label: 'REASONING', value: 'Multi-step agent with state' },
    { label: 'OUTPUT', value: 'Tool calls + verifiable structured output' }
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
          AI FOUNDATION
        </span>
        <span style={{ fontSize: 10, color: C.positive, display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: C.positive }} />
          DEEP DIAGNOSTIC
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
          { label: 'Capability', active: true },
          { label: 'Scale & Dependencies' },
          { label: 'Moat & Risk' }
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

      {/* Section 01: Current vs Required */}
      <div style={{ marginBottom: 6 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 14 }}>
          <span style={{ fontSize: 10, color: C.positive, fontFamily: C.mono }}>01</span>
          <span style={{ fontSize: 13, color: C.text }}>Current vs Required Capability</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 20 }}>
          {[
            { tag: 'TODAY', tagColor: C.textMuted, rows: todayRows, accent: false },
            { tag: 'REQUIRED', tagColor: C.positive, rows: requiredRows, accent: true }
          ].map((col) => (
            <div
              key={col.tag}
              style={{
                backgroundColor: col.accent ? 'rgba(151,196,89,0.02)' : C.card,
                border: `1px solid ${col.accent ? 'rgba(151,196,89,0.3)' : C.border}`,
                borderRadius: 6,
                padding: '14px 16px'
              }}
            >
              <div
                style={{
                  fontSize: 9,
                  color: col.tagColor,
                  textTransform: 'uppercase',
                  letterSpacing: '0.12em',
                  marginBottom: 12
                }}
              >
                {col.tag}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {col.rows.map((r) => (
                  <div key={r.label}>
                    <div
                      style={{
                        fontSize: 9,
                        color: C.textMuted,
                        textTransform: 'uppercase',
                        letterSpacing: '0.08em',
                        marginBottom: 3
                      }}
                    >
                      {r.label}
                    </div>
                    <div style={{ fontSize: 12, color: C.text }}>{r.value}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Section 02: Capability Gap */}
      <div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 14 }}>
          <span style={{ fontSize: 10, color: C.positive, fontFamily: C.mono }}>02</span>
          <span style={{ fontSize: 13, color: C.text }}>Capability Gap</span>
          <span style={{ fontSize: 11, color: C.textMuted, marginLeft: 'auto' }}>
            What it takes to close · timeline
          </span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <CapabilityRow name="Reasoning depth" from={35} to={90} gap={55} gapColor={C.danger} />
          <CapabilityRow name="Tool integration" from={20} to={85} gap={65} gapColor={C.danger} />
          <CapabilityRow name="Output structure" from={50} to={80} gap={30} gapColor={C.warning} />
          <CapabilityRow name="Quality under variance" from={60} to={85} gap={25} gapColor={C.warning} />
        </div>

        {/* To Close summary */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: 16,
            padding: '12px 14px',
            backgroundColor: C.card,
            border: `1px solid ${C.border}`,
            borderRadius: 6
          }}
        >
          <div style={{ display: 'flex', gap: 22 }}>
            <div>
              <div
                style={{
                  fontSize: 9,
                  color: C.textMuted,
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em'
                }}
              >
                TO CLOSE
              </div>
              <div style={{ fontSize: 14, color: C.positive, fontFamily: C.mono, marginTop: 3 }}>
                $25K - $40K
              </div>
            </div>
            <div>
              <div
                style={{
                  fontSize: 9,
                  color: C.textMuted,
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em'
                }}
              >
                TIMELINE
              </div>
              <div style={{ fontSize: 14, color: C.positive, fontFamily: C.mono, marginTop: 3 }}>
                6 weeks
              </div>
            </div>
          </div>
          <span style={{ fontSize: 10, color: C.textMuted, fontStyle: 'italic' }}>
            Full scope in Build Path
          </span>
        </div>
      </div>
    </div>
  );
}
