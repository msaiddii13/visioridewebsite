import MapArt from './MapArt';
import Badge from './Badge';
import Icon from './Icon';

export default function PhoneMock({ width = 300 }) {
  const h = Math.round(width * (812 / 375));

  return (
    <div
      className="relative overflow-hidden font-sans"
      style={{
        width,
        height: h,
        borderRadius: 42,
        background: '#fff',
        boxShadow: '0 0 0 10px #08162A, 0 0 0 12px rgba(8,22,42,0.2), 0 48px 96px -24px rgba(8,22,42,0.4)',
      }}
    >
      <div className="absolute inset-0">
        <MapArt height={h} radius={0} />
      </div>

      {/* Status bar */}
      <div className="absolute top-0 left-0 right-0 z-[3] flex items-center justify-between px-[26px] pt-[14px]">
        <span className="font-semibold text-sm text-vr-navy">9:41</span>
        <Icon name="waves" size={16} color="#08162A" />
      </div>

      {/* ETA pill */}
      <div className="absolute top-14 left-1/2 -translate-x-1/2 z-[3]">
        <div className="inline-flex items-center gap-2 bg-white px-[18px] py-[9px] rounded-full border border-vr-navy/[0.07] whitespace-nowrap"
          style={{ boxShadow: '0 4px 16px rgba(8,22,42,0.15)' }}>
          <Icon name="clock" size={16} color="#1A4A8C" />
          <span className="font-semibold text-[13px] text-vr-navy">Arriving in 4 min</span>
        </div>
      </div>

      {/* Bottom strip */}
      <div className="absolute left-0 right-0 bottom-0 z-[3] flex items-center gap-3 px-5 pt-4 pb-7 border-t border-vr-navy/[0.06] bg-white/[0.96] backdrop-blur-md">
        <span className="w-2.5 h-2.5 rounded-full flex-shrink-0 bg-vr-green-500 animate-pulse-dot" />
        <div className="flex-1 min-w-0">
          <div className="font-semibold text-[15px] text-vr-navy">Ahmed is on the way</div>
          <div className="text-xs text-muted mt-0.5">Trained helper · EV vehicle</div>
        </div>
        <Badge status="inride" size="sm">In route</Badge>
      </div>
    </div>
  );
}
