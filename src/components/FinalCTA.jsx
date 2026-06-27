import Reveal from './ui/Reveal';
import Icon from './ui/Icon';
import Eyebrow from './ui/Eyebrow';
import Waitlist from './Waitlist';

export default function FinalCTA() {
  return (
    <section className="pt-8 pb-24 max-lg:pb-20" id="waitlist" aria-labelledby="cta-heading">
      <Reveal className="max-w-site mx-auto px-8 max-sm:px-5">
        <div
          className="relative overflow-hidden rounded-[36px] max-sm:rounded-3xl px-[72px] py-[84px] max-sm:px-7 max-sm:py-[52px]"
          style={{ background: 'linear-gradient(140deg, #061220 0%, #0F2F5F 58%, #1B4D38 130%)' }}
        >
          <span
            className="absolute pointer-events-none rounded-full"
            style={{
              width: 580, height: 580,
              background: 'radial-gradient(circle, rgba(58,185,125,0.28), transparent 65%)',
              top: -200, right: -160,
              filter: 'blur(40px)',
            }}
            aria-hidden="true"
          />

          <div className="relative z-[1] text-center max-w-[640px] mx-auto">
            <Eyebrow onDark>We&rsquo;re just getting started</Eyebrow>
            <h2 id="cta-heading" className="text-section font-bold text-white text-balance">
              Be among the first riders when we launch.
            </h2>
            <p className="mt-5 text-[17px] leading-[1.7] text-white/80 max-w-[52ch] mx-auto">
              Join the waitlist for early access in Doha. We&rsquo;ll email you when bookings open — and we&rsquo;ll ask what would make your first ride feel right.
            </p>

            <div className="mt-9 flex justify-center">
              <Waitlist onDark />
            </div>

            <div className="mt-10 pt-7 border-t border-white/15 flex items-center justify-center gap-2 flex-wrap text-[14px] text-white/70">
              <span>Prefer email?</span>
              <a
                href="mailto:hello@visioride.com"
                className="inline-flex items-center gap-2 font-semibold text-white underline underline-offset-4 decoration-white/40 hover:decoration-white"
              >
                <Icon name="mail" size={16} color="#fff" />
                hello@visioride.com
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
