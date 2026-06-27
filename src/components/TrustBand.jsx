import Icon from './ui/Icon';

const items = [
  { icon: 'shield', label: 'Trained & certified helpers' },
  { icon: 'car',    label: 'Wheelchair-accessible EVs'  },
  { icon: 'users',  label: 'Guardian oversight'         },
  { icon: 'globe',  label: 'Built for Qatar'            },
];

export default function TrustBand() {
  return (
    <section className="border-t border-b border-vr-border bg-vr-paper" aria-label="What we stand for">
      <div className="max-w-site mx-auto px-8 max-sm:px-5 flex items-center gap-x-10 gap-y-4 py-6 flex-wrap">
        <span className="text-[11.5px] font-semibold text-subtle tracking-[0.07em] uppercase whitespace-nowrap">
          An inclusive mobility platform —
        </span>
        <div className="flex gap-x-10 gap-y-3 flex-wrap">
          {items.map(item => (
            <div key={item.label} className="flex items-center gap-2 text-[14px] font-medium text-copy">
              <Icon name={item.icon} size={19} color="#1A4A8C" />
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
