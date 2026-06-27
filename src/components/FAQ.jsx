import Reveal from './ui/Reveal';
import Eyebrow from './ui/Eyebrow';

const QUESTIONS = [
  {
    q: 'Where will VisioRide operate?',
    a: 'We are launching in Doha, Qatar. Once we have proven the model with passengers, helpers, and partner institutions there, we will expand to other cities in the region.',
  },
  {
    q: 'Is VisioRide only for people with disabilities?',
    a: 'It is built around accessibility needs first, but anyone can book a ride. The point is that the experience is calmer and more supportive for everyone — not segregated.',
  },
  {
    q: 'How are helpers different from regular drivers?',
    a: 'Every helper is background-checked, trained in visual, hearing, and mobility assistance, and drives a vehicle adapted to those needs. They meet you at the door, not just at the curb.',
  },
  {
    q: 'What about my privacy?',
    a: 'Location sharing is opt-in per trip. Guardian visibility is something you grant, not something we assume. We do not sell ride data, and access to your accessibility profile is limited to your matched helper for the duration of the ride.',
  },
  {
    q: 'How much will a ride cost?',
    a: "Pricing is set so accessibility doesn't carry a premium. We are working with care institutions on subsidised options for their members, and individual fares will be benchmarked against standard ride-hailing in Doha.",
  },
  {
    q: 'When does it launch?',
    a: 'We are in active development through 2026. Join the waitlist to be among the first riders, helpers, or institutional partners notified when bookings open.',
  },
];

export default function FAQ() {
  return (
    <section className="pt-24 pb-16 max-lg:pt-20 max-lg:pb-12" id="faq" aria-labelledby="faq-heading">
      <div className="max-w-site mx-auto px-8 max-sm:px-5">
        <Reveal className="max-w-[640px] mx-auto mb-12 text-center">
          <Eyebrow>Questions, answered</Eyebrow>
          <h2 id="faq-heading" className="text-section font-bold text-heading text-balance">
            What people usually ask
          </h2>
        </Reveal>

        <div className="max-w-[760px] mx-auto flex flex-col gap-3">
          {QUESTIONS.map((item, i) => (
            <Reveal delay={i * 0.04} key={item.q}>
              <details className="group bg-vr-paper border-2 border-vr-border rounded-2xl overflow-hidden open:border-vr-border-strong">
                <summary className="cursor-pointer list-none flex items-center justify-between gap-4 px-6 py-5 text-[17px] font-semibold text-heading hover:bg-vr-cream">
                  <span>{item.q}</span>
                  <span
                    aria-hidden="true"
                    className="flex-shrink-0 w-7 h-7 rounded-full border-2 border-vr-border-strong flex items-center justify-center text-vr-navy font-bold text-[18px] leading-none group-open:rotate-45 transition-transform duration-200"
                  >
                    +
                  </span>
                </summary>
                <div className="px-6 pb-5 -mt-1 text-[15.5px] leading-[1.7] text-copy">
                  {item.a}
                </div>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
