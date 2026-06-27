import Reveal from './ui/Reveal';
import Icon from './ui/Icon';
import Eyebrow from './ui/Eyebrow';

export default function Quote() {
  return (
    <section className="py-24 max-lg:py-20 bg-vr-sand" aria-labelledby="mission-heading">
      <Reveal className="max-w-site mx-auto px-8 max-sm:px-5">
        <div className="max-w-[820px] mx-auto text-center">
          <Eyebrow>Why we&rsquo;re building this</Eyebrow>
          <h2 id="mission-heading" className="text-section font-bold text-heading text-balance">
            In Doha today, an accessible ride still means a phone call, a favour, or a wait.
          </h2>
          <p className="mt-6 text-[18px] leading-[1.7] text-copy max-w-[60ch] mx-auto">
            VisioRide exists to change that — to make a safe, predictable, dignified ride something every passenger can book in seconds, without explaining themselves. We&rsquo;re building it with the community we serve, not around them.
          </p>
          <div className="mt-9 inline-flex items-center gap-3 text-[14px] font-semibold text-vr-green-700 bg-vr-paper border-2 border-vr-green-100 px-5 py-3 rounded-full">
            <Icon name="users" size={18} color="#2E8B5C" />
            <span>Co-designed with accessibility advocates in Qatar</span>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
