import Reveal from './ui/Reveal';
import Icon from './ui/Icon';
import PhoneMock from './ui/PhoneMock';
import Eyebrow from './ui/Eyebrow';

const MODES = [
  { tag: 'Visual',   d: 'Voice booking and haptic guidance'   },
  { tag: 'Hearing',  d: 'Live text bridge — no calls needed'  },
  { tag: 'Mobility', d: 'Adapted EVs, door-to-door support'   },
];

export default function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden pt-20 pb-24 max-lg:pt-16 max-lg:pb-20 bg-vr-cream"
    >
      {/* Concentric rings (decorative) */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <span className="absolute rounded-full border border-vr-sand-dark w-[540px] h-[540px] top-[-180px] right-[-90px] opacity-55" />
        <span className="absolute rounded-full border border-vr-sand-dark w-[800px] h-[800px] top-[-310px] right-[-220px] opacity-30 max-sm:hidden" />
        <span className="absolute rounded-full border border-vr-sand-dark w-[1080px] h-[1080px] top-[-450px] right-[-350px] opacity-[0.15] max-lg:hidden" />
      </div>

      <div className="relative z-[1] max-w-site mx-auto px-8 max-sm:px-5 grid grid-cols-[1.05fr_0.95fr] max-lg:grid-cols-1 gap-14 max-lg:gap-12 items-center">
        {/* Copy column */}
        <div>
          <Reveal>
            <Eyebrow>A startup building for Doha, Qatar</Eyebrow>
          </Reveal>

          <Reveal delay={0.05}>
            <h1 id="hero-heading" className="text-hero font-extrabold text-heading text-balance">
              Mobility built around <span className="text-vr-green-700">people, not just routes.</span>
            </h1>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-6 text-[17.5px] leading-[1.7] text-muted max-w-[34em]">
              VisioRide is an accessibility-first ride platform connecting passengers with visual, hearing, and mobility needs to trained helpers in adapted EVs — designed so every journey feels safe, clear, and supported.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-8 flex gap-3 flex-wrap items-center">
              <a
                href="#waitlist"
                className="inline-flex items-center justify-center gap-2 h-14 px-6 rounded-2xl bg-vr-navy text-white font-semibold text-[15.5px] shadow-card hover:bg-vr-blue-700 transition-colors"
              >
                Join the waitlist
                <Icon name="arrow" size={18} color="#fff" />
              </a>
              <a
                href="#how"
                className="inline-flex items-center justify-center gap-2 h-14 px-6 rounded-2xl bg-vr-paper border-2 border-vr-border-strong text-vr-navy font-semibold text-[15.5px] hover:bg-vr-sand transition-colors"
              >
                See how it works
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.18}>
            <div className="mt-5">
              <span className="inline-flex items-center gap-2 text-[11.5px] font-semibold text-vr-green-700 bg-vr-green-050 border border-vr-green-100 px-3.5 py-2 rounded-full tracking-[0.05em] uppercase">
                <span className="w-[7px] h-[7px] rounded-full bg-vr-green-500 animate-pulse-dot" />
                In development &middot; 2026
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.22}>
            <ul className="mt-10 pt-8 border-t border-vr-border grid grid-cols-3 max-sm:grid-cols-1 gap-x-6 gap-y-5 list-none p-0">
              {MODES.map(m => (
                <li key={m.tag} className="flex flex-col gap-1.5">
                  <span className="text-[12px] font-bold text-vr-green-700 tracking-[0.08em] uppercase">{m.tag}</span>
                  <span className="text-[14px] text-copy leading-[1.5]">{m.d}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* Visual column */}
        <Reveal delay={0.1} className="relative flex justify-center max-lg:order-first">
          <div className="relative z-[1]">
            <PhoneMock width={300} />
          </div>

          <div className="absolute top-16 left-[-8px] z-[2] flex items-center gap-3 bg-vr-paper px-4 py-3 rounded-2xl border border-vr-border shadow-chip animate-float max-sm:hidden">
            <Icon name="shield" size={20} color="#2E8B5C" />
            <div>
              <strong className="block text-[13px] text-heading font-semibold">Shared with guardian</strong>
              <span className="block text-[11.5px] text-muted">Live location, end to end</span>
            </div>
          </div>

          <div className="absolute bottom-24 right-[-14px] z-[2] flex items-center gap-3 bg-vr-paper px-4 py-3 rounded-2xl border border-vr-border shadow-chip animate-float-delayed max-sm:hidden">
            <Icon name="mic" size={20} color="#1A4A8C" />
            <div>
              <strong className="block text-[13px] text-heading font-semibold">Voice assistant active</strong>
              <span className="block text-[11.5px] text-muted">Book entirely by voice</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
