import Reveal from './ui/Reveal';
import Card from './ui/Card';
import Icon from './ui/Icon';
import Eyebrow from './ui/Eyebrow';

const steps = [
  { icon: 'pin',   n: '01', t: "Tell us where you're going",  d: "Set your pickup and destination — by tap or entirely by voice. We auto-match the right vehicle to your needs." },
  { icon: 'users', n: '02', t: 'Match with a trained helper', d: "Not just a driver. Every helper is trained for visual, hearing, and mobility assistance, and arrives in an adapted EV." },
  { icon: 'flag',  n: '03', t: 'Door-to-door, supported',     d: "Live tracking, clear updates, and a helper who meets you at the entrance — confirmed door to door." },
];

export default function HowItWorks() {
  return (
    <section className="py-24 max-lg:py-20" id="how" aria-labelledby="how-heading">
      <div className="max-w-site mx-auto px-8 max-sm:px-5">
        <Reveal className="max-w-[640px] mx-auto mb-16 text-center">
          <Eyebrow>How VisioRide works</Eyebrow>
          <h2 id="how-heading" className="text-section font-bold text-heading text-balance">
            A calmer way to get where you&rsquo;re going
          </h2>
          <p className="mt-5 text-[17px] leading-[1.7] text-muted">
            Three simple steps — designed to answer one question at a time: where am I, what&rsquo;s happening now, and what&rsquo;s the safest next action.
          </p>
        </Reveal>

        <div className="grid grid-cols-3 max-lg:grid-cols-1 gap-[22px]">
          {steps.map((s, i) => (
            <Reveal delay={i * 0.08} key={s.n}>
              <Card padding={28} interactive>
                <div className="flex items-center justify-between mb-5">
                  <span className="w-14 h-14 rounded-2xl bg-vr-sand flex items-center justify-center">
                    <Icon name={s.icon} size={24} color="#1A4A8C" />
                  </span>
                  <span className="text-[40px] font-bold text-vr-border-strong leading-none tracking-[-0.03em] tabular-nums">
                    {s.n}
                  </span>
                </div>
                <h3 className="text-[18px] font-semibold text-heading mb-2.5 leading-[1.3]">{s.t}</h3>
                <p className="text-[14.5px] leading-[1.7] text-muted">{s.d}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
