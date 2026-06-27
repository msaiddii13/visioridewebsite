import Reveal from './ui/Reveal';
import Icon from './ui/Icon';
import Eyebrow from './ui/Eyebrow';

const points = [
  'Institution codes for staff and members',
  'Centralised oversight and ride reports',
  'Simple monthly billing',
];

const tiles = [
  { icon: 'building', color: '#1A4A8C', label: 'Care centers'    },
  { icon: 'document', color: '#2E8B5C', label: 'Ride reports'    },
  { icon: 'users',    color: '#1A4A8C', label: 'Member codes'    },
  { icon: 'wallet',   color: '#2E8B5C', label: 'Monthly billing' },
];

export default function Institutions() {
  return (
    <section className="py-24 max-lg:py-20" id="institutions" aria-labelledby="institutions-heading">
      <Reveal className="max-w-site mx-auto px-8 max-sm:px-5 grid grid-cols-[1fr_0.85fr] max-lg:grid-cols-1 gap-14 items-center">
        <div className="max-lg:text-center">
          <Eyebrow>For institutions</Eyebrow>
          <h2 id="institutions-heading" className="text-section font-bold text-heading text-balance">
            Mobility for the people in your care
          </h2>
          <p className="mt-5 text-[17px] leading-[1.7] text-muted max-w-[34em] max-lg:mx-auto">
            Centers, clinics, and care providers can offer trusted, accessible rides to their members — with oversight, reporting, and institutional billing built in.
          </p>
          <ul className="list-none p-0 mt-7 flex flex-col gap-3.5">
            {points.map(p => (
              <li key={p} className="flex items-center gap-3 text-[16px] font-medium text-copy max-lg:justify-center">
                <span className="flex-shrink-0 w-[26px] h-[26px] rounded-lg bg-vr-green-500 flex items-center justify-center">
                  <Icon name="check" size={16} color="#fff" />
                </span>
                {p}
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <a
              href="mailto:partners@visioride.com?subject=Institutional%20partnership%20enquiry"
              className="inline-flex items-center justify-center gap-2 h-14 px-6 rounded-2xl bg-vr-blue-700 text-white font-semibold text-[15.5px] shadow-btn-blue hover:bg-vr-blue-900 transition-colors"
            >
              <Icon name="building" size={18} color="#fff" />
              Talk to our team
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {tiles.map(tile => (
            <div
              key={tile.label}
              className="bg-vr-paper border border-vr-border rounded-2xl p-6 shadow-card flex flex-col gap-3 transition-[transform,box-shadow] duration-300 hover:-translate-y-[3px] hover:shadow-card-hover"
            >
              <Icon name={tile.icon} size={26} color={tile.color} />
              <strong className="text-[15px] font-semibold text-heading">{tile.label}</strong>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
