import CanvasView from './CanvasView';

export default function Slide9() {
  return (
    <div className="max-w-6xl w-full flex flex-col justify-center space-y-4">
      <h2 className="text-3xl" style={{ fontWeight: 300, color: 'var(--text-primary)' }}>
        Operator Capacity Awareness
      </h2>

      <p className="text-base" style={{ color: 'var(--text-secondary)', fontWeight: 300 }}>
        The substrate-level differentiator no decision tool reasons about.
      </p>

      <div className="space-y-4">
        <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          Most tools produce technically correct recommendations that fail in execution because they ignore the human running the company.
        </p>

        <div
          className="p-4 rounded-lg border-l-2"
          style={{
            backgroundColor: 'var(--surface-card)',
            borderColor: 'var(--accent-warning)'
          }}
        >
          <p className="text-xs leading-relaxed italic" style={{ color: 'var(--text-primary)' }}>
            A "Rebuild" verdict is catastrophic for a founder stalled 14 months and three months from walking away. The analysis is right. The recommendation is unexecutable.
          </p>
        </div>

        <div className="space-y-2">
          <p className="text-sm" style={{ color: 'var(--text-primary)', fontWeight: 400 }}>
            The same dynamic exists at every scope:
          </p>
          <ul className="space-y-1.5 pl-4">
            <li className="text-xs" style={{ color: 'var(--text-secondary)' }}>
              <span style={{ fontWeight: 400, color: 'var(--text-primary)' }}>Decision:</span> A Rebuild verdict for a depleted founder doesn't ship
            </li>
            <li className="text-xs" style={{ color: 'var(--text-secondary)' }}>
              <span style={{ fontWeight: 400, color: 'var(--text-primary)' }}>Adoption:</span> A six-workflow rollout for an exhausted ops leader stalls
            </li>
            <li className="text-xs" style={{ color: 'var(--text-secondary)' }}>
              <span style={{ fontWeight: 400, color: 'var(--text-primary)' }}>Integration:</span> A full rebuild for a stretched product team won't get prioritized
            </li>
          </ul>
        </div>

        <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
          Rooted in CLAGA — Cognitive Load Aware Growth Agents — the substrate-level principle that reasoning about a human's situation must include their capacity to act on it.
        </p>
      </div>

      <div className="space-y-3">
        <p className="text-base text-center" style={{ fontWeight: 300, color: 'var(--text-primary)' }}>
          No analytics platform, AI evaluation tool, advisory engagement, or BI dashboard reasons this way.
        </p>

        {/* CanvasView — the export-ready summary a founder takes to their board */}
        <div className="flex justify-center">
          <div className="scale-[0.65] origin-top">
            <CanvasView />
          </div>
        </div>
      </div>
    </div>
  );
}
