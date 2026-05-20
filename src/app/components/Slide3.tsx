export default function Slide3() {
  return (
    <div className="max-w-5xl w-full flex flex-col justify-center space-y-6">
      <h2 className="text-3xl" style={{ fontWeight: 300, color: 'var(--text-primary)' }}>
        The Infrastructure Gap
      </h2>

      <div className="space-y-5">
        <p className="text-xl" style={{ fontWeight: 400, color: 'var(--text-primary)' }}>
          AI accelerated execution. It did not improve decision-making.
        </p>

        <p className="text-base leading-relaxed" style={{ color: 'var(--text-secondary)', fontWeight: 300 }}>
          Organizations can now generate products faster, automate workflows faster, deploy AI tools faster, ship software faster.
        </p>

        <div className="pl-6 space-y-2 border-l-2" style={{ borderColor: 'var(--accent-positive)' }}>
          <p className="text-sm" style={{ color: 'var(--text-primary)' }}>
            But they still cannot answer:
          </p>
          <ul className="space-y-1.5 text-sm" style={{ color: 'var(--text-secondary)' }}>
            <li>What AI products should be refined, pivoted, rebuilt, validated, or scaled?</li>
            <li>Where should AI actually be adopted in our organization?</li>
            <li>How should AI be integrated into our existing products?</li>
            <li>Which AI investments create leverage versus operational fragility?</li>
          </ul>
        </div>

        <p className="text-2xl text-center pt-2" style={{ fontWeight: 300, color: 'var(--text-primary)' }}>
          The market evolved its execution layer. It never evolved its decision layer.
        </p>
      </div>
    </div>
  );
}
