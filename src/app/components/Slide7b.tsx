import MoneyRealityView from './MoneyRealityView';

export default function Slide7b() {
  return (
    <div className="max-w-6xl w-full flex flex-col justify-center space-y-5">
      <h2
        className="text-3xl"
        style={{ fontWeight: 300, color: 'var(--text-primary)' }}
      >
        What Using CoTerminal Looks Like
      </h2>

      <p
        className="text-base"
        style={{ color: 'var(--text-secondary)', fontWeight: 300 }}
      >
        Every module is interactive. Founders test pricing, model burn, stress-test scale — and watch outcomes update in real time.
      </p>

      <p
        className="text-sm leading-relaxed max-w-3xl"
        style={{ color: 'var(--text-secondary)' }}
      >
        Money Reality is one of seven modules. It captures the gap between current pricing and demonstrated willingness-to-pay, projects the 90-day MRR lift at any selected price, and threads the result back into the Decision verdict.
      </p>

      <div className="flex justify-center pt-2">
        <div className="scale-[0.85] origin-top">
          <MoneyRealityView />
        </div>
      </div>

      <p
        className="text-base text-center pt-2"
        style={{ fontWeight: 300, color: 'var(--text-primary)' }}
      >
        The substrate doesn't just produce a verdict. It produces the math behind the verdict.
      </p>
    </div>
  );
}
