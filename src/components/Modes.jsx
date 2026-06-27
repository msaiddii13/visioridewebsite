import Reveal from './ui/Reveal';
import Card from './ui/Card';
import Icon from './ui/Icon';
import Eyebrow from './ui/Eyebrow';

const modes = [
  {
    tag: 'Visual support', icon: 'eye', accent: '#1A4A8C', surf: '#EEF4F8',
    t: 'Travel with your voice',
    d: 'A voice assistant activates on every screen. Book, track, and rate entirely by voice, with hot-cold haptics that guide you to your helper.',
    points: ['Full voice booking', 'Haptic proximity cues', 'Large 18px+ high-contrast type'],
  },
  {
    tag: 'Hearing support', icon: 'ear', accent: '#2E8B5C', surf: '#EAF7F1',
    t: 'No calls needed',
    d: "A live transcript bridge turns your helper's speech into text and your text into audio on their phone. Arrival is a visual flash and vibration — never a honk.",
    points: ['Live transcript bridge', 'Quick-message panel', 'Visual + vibration alerts'],
  },
  {
    tag: 'Mobility support', icon: 'wheelchair', accent: '#1A4A8C', surf: '#EDE5D8',
    t: 'Door to door, with care',
    d: 'Wheelchair-accessible vehicles, curbside-precise pickup, and a mandatory assist checklist so your helper meets you at the entrance — every time.',
    points: ['Adapted vehicle matching', 'Comfort routing', 'Door-to-door confirmation'],
  },
];

export default function Modes() {
  return (
    <section className="py-24 max-lg:py-20 bg-vr-sand" id="modes" aria-labelledby="modes-heading">
      <div className="max-w-site mx-auto px-8 max-sm:px-5">
        <Reveal className="max-w-[640px] mx-auto mb-16 text-center">
          <Eyebrow>Built around real needs</Eyebrow>
          <h2 id="modes-heading" className="text-section font-bold text-heading text-balance">
            Designed around how you travel
          </h2>
          <p className="mt-5 text-[17px] leading-[1.72] text-muted">
            VisioRide adapts the entire experience to you — three accessibility modes, each shaped with the people who use them.
          </p>
        </Reveal>

        <div className="grid grid-cols-3 max-lg:grid-cols-1 gap-[22px]">
          {modes.map((m, i) => (
            <Reveal delay={i * 0.08} key={m.tag}>
              <Card padding={28} className="h-full">
                <span
                  className="w-16 h-16 rounded-[20px] flex items-center justify-center mb-[22px]"
                  style={{ background: m.surf }}
                >
                  <Icon name={m.icon} size={30} color={m.accent} />
                </span>
                <span className="text-[11px] font-semibold tracking-[0.09em] uppercase" style={{ color: m.accent }}>
                  {m.tag}
                </span>
                <h3 className="text-[22px] font-bold text-heading mt-2.5 mb-3 leading-[1.25] tracking-[-0.01em]">
                  {m.t}
                </h3>
                <p className="text-[14.5px] leading-[1.7] text-muted">{m.d}</p>
                <ul className="list-none p-0 mt-[22px] flex flex-col gap-[11px] border-t border-vr-border pt-5">
                  {m.points.map(p => (
                    <li key={p} className="flex items-center gap-2.5 text-[14px] font-medium text-copy">
                      <Icon name="check" size={17} color="#3AB97D" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
