import Reveal from './ui/Reveal';
import Icon from './ui/Icon';
import Eyebrow from './ui/Eyebrow';

const stats = [
  { n: 'Certified',   l: 'Background-checked and trained for each accessibility mode' },
  { n: 'Adapted EVs', l: 'Ramps, comfort routing, accessible seating'                 },
  { n: 'Favorites',   l: 'Save the helpers you trust and ride with them again'        },
];

export default function Helpers() {
  return (
    <section className="py-24 max-lg:py-20 bg-vr-blue-900" id="helpers" aria-labelledby="helpers-heading">
      <div className="max-w-site mx-auto px-8 max-sm:px-5 grid grid-cols-[1fr_0.9fr] max-lg:grid-cols-1 gap-12 items-center">
        <Reveal className="max-lg:text-center">
          <Eyebrow onDark>Helpers, not just drivers</Eyebrow>
          <h2 id="helpers-heading" className="text-section font-bold text-white text-balance">
            Trained to assist, ready to support
          </h2>
          <p className="mt-5 text-[17px] leading-[1.7] text-white/80 max-w-[34em] max-lg:mx-auto">
            Every VisioRide helper is trained in visual, hearing, and mobility assistance, drives an adapted electric vehicle, and is matched to your needs — and your preferences.
          </p>
          <div className="mt-8 flex gap-3 flex-wrap max-lg:justify-center">
            <a
              href="mailto:helpers@visioride.com?subject=I'd%20like%20to%20be%20a%20VisioRide%20helper"
              className="inline-flex items-center justify-center gap-2 h-14 px-6 rounded-2xl bg-vr-green-500 text-white font-semibold text-[15.5px] shadow-btn-green hover:bg-vr-green-700 transition-colors"
            >
              <Icon name="users" size={18} color="#fff" />
              Apply to be a helper
            </a>
          </div>
        </Reveal>

        <div className="flex flex-col gap-3">
          {stats.map((s, i) => (
            <Reveal delay={i * 0.08} key={s.n}>
              <div className="flex items-center gap-4 bg-white/[0.06] border border-white/15 rounded-2xl px-5 py-[18px]">
                <span className="flex-shrink-0 w-11 h-11 rounded-xl bg-vr-green-500/20 flex items-center justify-center">
                  <Icon name="check" size={18} color="#3AB97D" />
                </span>
                <div>
                  <strong className="block text-[17px] font-semibold text-white mb-0.5">{s.n}</strong>
                  <span className="block text-[14px] leading-[1.5] text-white/75">{s.l}</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
