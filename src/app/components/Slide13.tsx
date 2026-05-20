export default function Slide13() {
  return (
    <div className="max-w-6xl w-full flex flex-col justify-center space-y-10">
      <h2 className="text-4xl" style={{ fontWeight: 300, color: 'var(--text-primary)' }}>
        Market Opportunity
      </h2>

      <p className="text-xl" style={{ color: 'var(--text-secondary)', fontWeight: 300 }}>
        A new infrastructure layer is emerging beneath the AI economy.
      </p>

      <div className="space-y-8">
        <div>
          <p className="text-lg mb-4" style={{ color: 'var(--text-primary)', fontWeight: 400 }}>
            Near-Term Wedges
          </p>
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-4 pb-3 border-b-2" style={{ borderColor: 'var(--border-default)' }}>
              <p className="text-sm uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>Environment</p>
              <p className="text-sm uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>TAM</p>
              <p className="text-sm uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>SOM (Year 1–3)</p>
            </div>

            {[
              { env: 'CoTerminal Decision', tam: '~$3.2B', som: '~$75M–$125M' },
              { env: 'CoTerminal Adoption (Direct)', tam: '~$11B', som: '~$100M–$200M' },
              { env: 'CoTerminal Pro', tam: '~$1.2B–$2.4B', som: '~$100M–$200M' }
            ].map((row, index) => (
              <div
                key={index}
                className="grid grid-cols-3 gap-4 py-4 border-b"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <p className="text-base" style={{ color: 'var(--text-primary)', fontWeight: 400 }}>{row.env}</p>
                <p className="text-base font-mono" style={{ color: 'var(--text-secondary)' }}>{row.tam}</p>
                <p className="text-base font-mono" style={{ color: 'var(--text-secondary)' }}>{row.som}</p>
              </div>
            ))}

            <div
              className="grid grid-cols-3 gap-4 py-4 px-4 rounded"
              style={{
                backgroundColor: 'var(--surface-card)',
                border: '1px solid var(--border-default)'
              }}
            >
              <p className="text-base" style={{ color: 'var(--text-primary)', fontWeight: 500 }}>Combined Wedges</p>
              <p className="text-base font-mono" style={{ color: 'var(--text-primary)', fontWeight: 500 }}>~$15B–$17B</p>
              <p className="text-base font-mono" style={{ color: 'var(--text-primary)', fontWeight: 500 }}>~$275M–$525M</p>
            </div>
          </div>
        </div>

        <div
          className="p-12 border-2 rounded-lg"
          style={{
            backgroundColor: 'var(--surface-accent)',
            borderColor: 'var(--accent-warning)'
          }}
        >
          <p
            className="text-sm mb-6 text-center uppercase"
            style={{ color: 'var(--text-muted)', fontWeight: 500, letterSpacing: '0.15em' }}
          >
            Long-Range Category
          </p>
          <p
            className="text-8xl mb-6 text-center font-mono"
            style={{ fontWeight: 300, color: 'var(--accent-warning)', lineHeight: 1 }}
          >
            ~$200B+
          </p>
          <p
            className="text-sm leading-relaxed text-center max-w-3xl mx-auto"
            style={{ color: 'var(--text-primary)' }}
          >
            Decision intelligence infrastructure across enterprise modernization, operational transformation, and strategic technology decision-making. Currently fragmented across management consulting (~$500B+) and enterprise software ($800B+).
          </p>
        </div>

        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
          Year 3 conservative penetration of wedge SOM: ~$49M+ ARR — before Integration scales, before Diligence launches, before Scale activates the enterprise modernization motion.
        </p>
      </div>

      <p className="text-2xl text-center pt-4" style={{ fontWeight: 300, color: 'var(--text-primary)' }}>
        The AI economy is expanding. Its decision infrastructure layer still does not exist.
      </p>
    </div>
  );
}
