import Logo from './ui/Logo';
import Icon from './ui/Icon';

const NAV_LINKS = [
  { href: '#how',          label: 'How it works'     },
  { href: '#modes',        label: 'Accessibility'    },
  { href: '#safety',       label: 'Safety'           },
  { href: '#helpers',      label: 'Helpers'          },
  { href: '#institutions', label: 'For institutions' },
  { href: '#faq',          label: 'FAQ'              },
];

export default function Footer() {
  return (
    <footer className="bg-vr-navy pt-[72px] pb-9" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">Site footer</h2>
      <div className="max-w-site mx-auto px-8 max-sm:px-5">
        <div className="grid grid-cols-[1.4fr_1fr_1fr] max-lg:grid-cols-1 gap-12 pb-12 border-b border-white/10">
          <div>
            <Logo size={40} onDark />
            <p className="mt-[18px] text-[14.5px] leading-[1.65] text-white/70 max-w-[28em]">
              Accessibility-first ride-hailing for people with visual, hearing, and mobility needs. Built in Doha, Qatar.
            </p>
            <a
              href="#waitlist"
              className="mt-6 inline-flex items-center gap-2 h-11 px-5 rounded-xl bg-vr-green-500 text-white font-semibold text-[14px] hover:bg-vr-green-700 transition-colors"
            >
              Join the waitlist
              <Icon name="arrow" size={16} color="#fff" />
            </a>
          </div>

          <nav aria-label="Footer">
            <h3 className="text-[11px] font-bold tracking-[0.08em] uppercase text-white mb-[18px]">
              Explore
            </h3>
            {NAV_LINKS.map(link => (
              <a
                key={link.href}
                href={link.href}
                className="block text-[14.5px] text-white/70 mb-3 transition-colors duration-150 hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div>
            <h3 className="text-[11px] font-bold tracking-[0.08em] uppercase text-white mb-[18px]">
              Contact
            </h3>
            <a
              href="mailto:hello@visioride.com"
              className="inline-flex items-center gap-2 text-[14.5px] text-white/85 mb-3 font-medium hover:text-white"
            >
              <Icon name="mail" size={16} color="#fff" />
              hello@visioride.com
            </a>
            <p className="text-[13.5px] text-white/55 leading-[1.6] mt-3">
              Press, partnerships, accessibility feedback — write to us and we&rsquo;ll reply.
            </p>
          </div>
        </div>

        <div className="flex justify-between pt-6 text-[12.5px] text-white/55 flex-wrap gap-2">
          <span>&copy; {new Date().getFullYear()} VisioRide. All rights reserved.</span>
          <span>Designed for access. Built for trust.</span>
        </div>
      </div>
    </footer>
  );
}
