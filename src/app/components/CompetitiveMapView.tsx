/**
 * CompetitiveMapView — high-fidelity mockup of the CoTerminal Competitive Map.
 * Module-only. Augments Slide 15.
 * Lives under Market Strategy in the real product.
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

export default function CompetitiveMapView() {
  const namedCompetitors = [
    { dot: C.positive, name: 'Revliy Inc.', desc: '(you)' },
    { dot: C.danger, name: 'Generalist Co', desc: '— horizontal AI workflow tool' },
    { dot: C.danger, name: 'VerticalCo', desc: '— vertical-native AI (Q4 2025)' },
    { dot: C.danger, name: 'VerticalAI 2.0', desc: '— AI-native vertical RevOps (Q1 2026)' },
    { dot: C.textMuted, name: 'LegacyTool', desc: '— pre-AI with bolt-on AI features' }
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
        <div>
          <div style={{ fontSize: 16, color: C.text, fontWeight: 400, marginBottom: 4 }}>Competitive Map</div>
          <div style={{ fontSize: 11, color: C.textMuted }}>
            Cross-environment positioning · MIA web intelligence
          </div>
        </div>
        <div style={{ fontSize: 10, color: C.textSecondary, fontFamily: C.mono }}>
          <span style={{ color: C.positive }}>3 AI-native</span>{' '}
          · <span style={{ color: C.textSecondary }}>1 traditional</span>
        </div>
      </div>

      {/* Named competitors pills */}
      <div
        style={{
          display: 'flex',
          gap: 10,
          flexWrap: 'wrap',
          marginBottom: 16,
          paddingBottom: 16,
          borderBottom: '1px solid rgba(255,255,255,0.04)'
        }}
      >
        {namedCompetitors.map((c) => (
          <div
            key={c.name}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 7,
              padding: '6px 10px',
              borderRadius: 999,
              backgroundColor: C.card,
              border: `1px solid ${C.border}`,
              fontSize: 10,
              color: C.textSecondary
            }}
          >
            <div style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: c.dot }} />
            <span style={{ color: C.text, fontWeight: 500 }}>{c.name}</span>
            <span>{c.desc}</span>
          </div>
        ))}
      </div>

      {/* SVG map */}
      <svg viewBox="0 0 640 280" style={{ width: '100%', height: 'auto', display: 'block' }}>
        <defs>
          <pattern id="compmap-grid" width="40" height="32" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 32" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect
          x="40"
          y="20"
          width="580"
          height="220"
          fill="url(#compmap-grid)"
          stroke="rgba(255,255,255,0.06)"
          strokeWidth="1"
          rx="4"
        />
        {/* Axis labels */}
        <text x="22" y="30" fontSize="9" fill={C.textMuted} fontFamily={C.mono}>
          AI-native
        </text>
        <text x="22" y="232" fontSize="9" fill={C.textMuted} fontFamily={C.mono}>
          Traditional
        </text>
        <text x="40" y="260" fontSize="9" fill={C.textMuted} fontFamily={C.mono}>
          ← Generalist
        </text>
        <text x="540" y="260" fontSize="9" fill={C.textMuted} fontFamily={C.mono}>
          Vertical depth →
        </text>

        {/* Opportunity zone */}
        <rect
          x="430"
          y="35"
          width="180"
          height="100"
          fill="rgba(151,196,89,0.04)"
          stroke="rgba(151,196,89,0.4)"
          strokeWidth="1"
          strokeDasharray="3 3"
          rx="4"
        />
        <text x="438" y="52" fontSize="10" fontFamily={C.mono} fill={C.positive}>
          OPPORTUNITY ZONE
        </text>

        {/* Generalist Co (top-left quadrant) */}
        <circle cx="200" cy="80" r="7" fill={C.danger} stroke="rgba(232,138,138,0.3)" strokeWidth="3" />
        <text x="200" y="68" fontSize="11" fill={C.danger} textAnchor="middle">
          Generalist Co
        </text>

        {/* Revliy Inc (you) — center, larger */}
        <circle cx="310" cy="130" r="9" fill={C.positive} stroke="rgba(151,196,89,0.3)" strokeWidth="3" />
        <text x="310" y="158" fontSize="11" fill={C.positive} textAnchor="middle" fontWeight="500">
          Revliy Inc.
        </text>

        {/* VerticalAI 2.0 — in opportunity zone, label below */}
        <circle cx="515" cy="100" r="7" fill={C.danger} stroke="rgba(232,138,138,0.3)" strokeWidth="3" />
        <text x="515" y="120" fontSize="11" fill={C.danger} textAnchor="middle">
          VerticalAI 2.0
        </text>

        {/* VerticalCo — in opportunity zone, label below */}
        <circle cx="560" cy="125" r="7" fill={C.danger} stroke="rgba(232,138,138,0.3)" strokeWidth="3" />
        <text x="560" y="145" fontSize="11" fill={C.danger} textAnchor="middle">
          VerticalCo
        </text>

        {/* LegacyTool — bottom, hollow */}
        <circle cx="430" cy="195" r="7" fill="none" stroke={C.textMuted} strokeWidth="2" />
        <text x="430" y="215" fontSize="11" fill={C.textMuted} textAnchor="middle">
          LegacyTool
        </text>
      </svg>

      {/* Legend */}
      <div
        style={{
          display: 'flex',
          gap: 18,
          flexWrap: 'wrap',
          paddingTop: 14,
          borderTop: '1px solid rgba(255,255,255,0.04)',
          marginTop: 14,
          fontSize: 10
        }}
      >
        {[
          { type: 'dot' as const, color: C.positive, label: 'You' },
          { type: 'dot' as const, color: C.danger, label: 'AI-native competitor' },
          { type: 'ring' as const, color: C.textMuted, label: 'Traditional competitor' },
          { type: 'box' as const, label: 'Opportunity zone' }
        ].map((l) => (
          <div key={l.label} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            {l.type === 'dot' && (
              <span style={{ display: 'inline-block', width: 8, height: 8, borderRadius: '50%', backgroundColor: l.color }} />
            )}
            {l.type === 'ring' && (
              <span
                style={{
                  display: 'inline-block',
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  border: `2px solid ${l.color}`
                }}
              />
            )}
            {l.type === 'box' && (
              <span
                style={{
                  display: 'inline-block',
                  width: 12,
                  height: 8,
                  border: '1px dashed rgba(151,196,89,0.6)',
                  borderRadius: 2
                }}
              />
            )}
            <span style={{ color: C.textSecondary }}>{l.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
