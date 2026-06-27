import Reveal from './ui/Reveal';
import Card from './ui/Card';
import Badge from './ui/Badge';
import Icon from './ui/Icon';
import Eyebrow from './ui/Eyebrow';
import MapArt from './ui/MapArt';

const feats = [
  { icon: 'map',    t: 'Live ride tracking',  d: 'A gradient route line and a moving helper pin — always know exactly where your ride is.' },
  { icon: 'sos',    t: 'SOS that escalates',  d: 'One tap alerts your guardian first, then a secondary contact, then our support team — on a timer.' },
  { icon: 'users',  t: 'Guardian dashboard',  d: 'Loved ones and carers can watch any ride, approve trips, and get a check-in when you arrive.' },
  { icon: 'shield', t: 'Geofence zones',      d: 'Set safe areas on a map and get alerted if a destination falls outside them.' },
];

export default function Safety() {
  return (
    <section className="py-24 max-lg:py-20" id="safety" aria-labelledby="safety-heading">
      <div className="max-w-site mx-auto px-8 max-sm:px-5 grid grid-cols-2 max-lg:grid-cols-1 gap-14 items-center">
        {/* Copy */}
        <Reveal>
          <Eyebrow>Safety is the whole point</Eyebrow>
          <h2 id="safety-heading" className="text-section font-bold text-heading text-balance max-lg:text-center">
            Someone is always looking out
          </h2>
          <p className="mt-5 text-[17px] leading-[1.72] text-muted max-w-[32em] max-lg:text-center max-lg:mx-auto">
            From the first tap to the door, VisioRide keeps passengers, helpers, and guardians on the same page — calmly, and in real time.
          </p>

          <div className="mt-9 grid grid-cols-2 max-sm:grid-cols-1 gap-7 gap-x-8">
            {feats.map(f => (
              <div key={f.t} className="flex gap-3.5">
                <span className="flex-shrink-0 w-[46px] h-[46px] rounded-[14px] bg-vr-sand flex items-center justify-center">
                  <Icon name={f.icon} size={22} color="#1A4A8C" />
                </span>
                <div>
                  <h4 className="text-[16px] font-semibold text-heading mb-1">{f.t}</h4>
                  <p className="text-[13.5px] leading-[1.6] text-muted">{f.d}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Visual */}
        <Reveal delay={0.1} className="relative">
          <Card padding={0} radius={24}>
            <MapArt height={230} radius={0} />
            <div className="px-5 py-[18px] pb-5">
              <div className="flex items-center justify-between mb-4">
                <Badge status="inride">In ride · on route</Badge>
                <span className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-heading">
                  <Icon name="clock" size={15} color="#1A4A8C" /> 6 min
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-[46px] h-[46px] rounded-full bg-vr-green-050 text-vr-green-700 flex items-center justify-center font-bold text-[15px]">
                  LM
                </span>
                <div>
                  <strong className="block text-[15px] text-heading">Layla is on her way home</strong>
                  <span className="block text-[12.5px] text-muted">Shared live with you · Guardian view</span>
                </div>
              </div>
            </div>
          </Card>

          {/* Float badge */}
          <div className="absolute bottom-[-22px] right-[-14px] flex items-center gap-2.5 bg-vr-paper px-4 py-3 rounded-[14px] border border-vr-border shadow-chip text-[13.5px] font-semibold text-heading">
            <span className="w-[9px] h-[9px] rounded-full bg-vr-green-500 animate-pulse-dot" />
            <Icon name="shield" size={18} color="#3AB97D" />
            <span>Arrived safely — check-in sent</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
