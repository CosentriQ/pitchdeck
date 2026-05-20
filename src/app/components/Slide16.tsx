export default function Slide16() {
  return (
    <div className="max-w-6xl w-full flex flex-col justify-center space-y-10">
      <h2 className="text-4xl" style={{ fontWeight: 300, color: 'var(--text-primary)' }}>
        Traction & Build Momentum
      </h2>

      <p className="text-xl" style={{ color: 'var(--text-secondary)', fontWeight: 300 }}>
        The infrastructure transition has already started.
      </p>

      <div className="grid grid-cols-3 gap-8">
        <div className="space-y-4">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: 'var(--accent-warning)' }}></div>
            <p className="text-lg" style={{ color: 'var(--text-primary)', fontWeight: 400 }}>Active (2026)</p>
          </div>
          <ul className="space-y-2 text-sm pl-5" style={{ color: 'var(--text-secondary)' }}>
            <li>CoTerminal Decision MVP in active build</li>
            <li>Pilot deployments launching May 2026</li>
            <li>MIA substrate operational</li>
            <li>Aldira Group LLC formed; Khysana Holdings IP entity in place</li>
            <li>Stripe payment infrastructure deployed</li>
            <li>Internal operating system (Ariana Focus) live at app.aldiragroup.com</li>
          </ul>
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: 'var(--accent-positive)' }}></div>
            <p className="text-lg" style={{ color: 'var(--text-primary)', fontWeight: 400 }}>Near-Term (2026)</p>
          </div>
          <ul className="space-y-2 text-sm pl-5" style={{ color: 'var(--text-secondary)' }}>
            <li>CoTerminal Adoption launch</li>
            <li>CoTerminal Integration launch</li>
            <li>CoTerminal Pro launch (deploying with Adoption)</li>
            <li>Pre-raise campaign Q3 2026 with $2,997 pricing transition</li>
          </ul>
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: 'var(--text-muted)' }}></div>
            <p className="text-lg" style={{ color: 'var(--text-primary)', fontWeight: 400 }}>Long-Range (2027+)</p>
          </div>
          <ul className="space-y-2 text-sm pl-5" style={{ color: 'var(--text-secondary)' }}>
            <li>CoTerminal Diligence launch (2027+)</li>
            <li>Scale Monitor launch (late 2027)</li>
            <li>Scale Intelligence (2028)</li>
            <li>Scale Command + enterprise expansion (2028–2029)</li>
            <li>CosentriQ Labs (physical execution surface)</li>
          </ul>
        </div>
      </div>

      <p className="text-3xl text-center pt-8" style={{ fontWeight: 300, color: 'var(--text-primary)' }}>
        We're not pitching the slide. We're already building the substrate.
      </p>
    </div>
  );
}
