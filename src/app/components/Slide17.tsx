export default function Slide17() {
  return (
    <div className="max-w-5xl w-full flex flex-col justify-center space-y-10">
      <div className="flex flex-col items-center space-y-4">
        {/*
          PLACEHOLDER: replace this div with an <img> once you have a headshot.
          Suggested: 120x120 circular crop, professional, eye-level.
          Example: <img src="/headshot.jpg" alt="Ari Abramson" className="w-28 h-28 rounded-full object-cover" />
        */}
        <div
          className="w-28 h-28 rounded-full flex items-center justify-center"
          style={{
            backgroundColor: 'var(--surface-card)',
            border: '2px solid var(--border-default)'
          }}
        >
          <span className="text-3xl" style={{ color: 'var(--text-muted)', fontWeight: 300 }}>
            AA
          </span>
        </div>

        <div className="text-center space-y-1">
          <h2 className="text-4xl" style={{ fontWeight: 300, color: 'var(--text-primary)' }}>
            Ari Abramson
          </h2>
          <p className="text-base" style={{ color: 'var(--text-secondary)' }}>
            Founder & CEO, CosentriQ
          </p>
        </div>
      </div>

      <p className="text-xl text-center leading-relaxed" style={{ color: 'var(--text-primary)', fontWeight: 300 }}>
        Second-time founder building the decision layer for the AI economy.
      </p>

      <div
        className="p-6 rounded-lg"
        style={{
          backgroundColor: 'var(--surface-card)',
          border: '1px solid var(--border-subtle)'
        }}
      >
        <p className="text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          Previously built DivySci to $1M+ ARR before learning firsthand what happens when high-stakes product decisions get made without decision infrastructure: product debt, infrastructure fragmentation, organizational scaling drag. CosentriQ is the system that didn't exist when I needed it.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-8">
        <div className="space-y-4">
          <p className="text-lg mb-3" style={{ color: 'var(--text-primary)', fontWeight: 400 }}>
            Credentials & Recognition
          </p>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
            <li>Columbia University — M.S.</li>
            <li>National Science Foundation — recognized for ethical AI research</li>
            <li>DARPA finalist</li>
            <li>Black Ambition · Google for Startups · AWS for Startups — institutional backing</li>
            <li>Camelback Ventures — long-term evaluator/advisor</li>
          </ul>
        </div>

        <div className="space-y-4">
          <p className="text-lg mb-3" style={{ color: 'var(--text-primary)', fontWeight: 400 }}>
            Operating Entities
          </p>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
            <li>Aldira Group LLC — portfolio operating company (Florida LLC, S-corp election)</li>
            <li>Khysana Holdings LLC — IP holding entity (OAI³, CAGA, CLAGA)</li>
          </ul>
        </div>
      </div>

      <p className="text-2xl text-center pt-8" style={{ fontWeight: 300, color: 'var(--text-primary)' }}>
        The hardest part of building AI systems is not shipping them. It is knowing what should actually be built.
      </p>
    </div>
  );
}
