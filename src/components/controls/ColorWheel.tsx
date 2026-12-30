import {
  useCallback,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from 'react';

export interface ColorWheelProps {
  hue: number;
  onChange: (hue: number) => void;
  activeColor: string;
  label?: string;
  className?: string;
}

const RING_OUTER_RADIUS_PCT = 44;
const RING_INNER_RADIUS_PCT = 30;
const KNOB_RADIUS_PCT = (RING_OUTER_RADIUS_PCT + RING_INNER_RADIUS_PCT) / 2;

const CONIC_GRADIENT =
  'conic-gradient(from 0deg, hsl(0 92% 54%), hsl(30 96% 52%), hsl(60 94% 50%), hsl(120 76% 46%), hsl(180 86% 46%), hsl(218 92% 52%), hsl(265 86% 56%), hsl(310 86% 54%), hsl(360 92% 54%))';

const TICK_ANGLES = Array.from({ length: 12 }, (_, idx) => idx * 30);

function normalizeHue(value: number): number {
  return ((value % 360) + 360) % 360;
}

export function ColorWheel({
  hue,
  onChange,
  activeColor,
  label,
  className = '',
}: ColorWheelProps) {
  const wheelRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);
  const [isDragging, setIsDragging] = useState(false);

  const normalizedHue = normalizeHue(hue);
  const displayHue = Math.round(normalizedHue) % 360;
  const knobRad = ((normalizedHue - 90) * Math.PI) / 180;
  const knobLeftPct = 50 + KNOB_RADIUS_PCT * Math.cos(knobRad);
  const knobTopPct = 50 + KNOB_RADIUS_PCT * Math.sin(knobRad);

  const computeHueFromPoint = useCallback(
    (clientX: number, clientY: number, requireRingHit: boolean) => {
      const el = wheelRef.current;
      if (!el) return null;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = clientX - cx;
      const dy = clientY - cy;
      const radius = Math.min(rect.width, rect.height) / 2;
      const dist = Math.hypot(dx, dy);

      if (requireRingHit && dist < radius * 0.42) {
        return null;
      }

      const deg = (Math.atan2(dy, dx) * 180) / Math.PI + 90;
      return normalizeHue(deg);
    },
    []
  );

  const handlePointerDown = useCallback(
    (event: PointerEvent<HTMLDivElement>) => {
      if (event.pointerType === 'mouse' && event.button !== 0) return;
      const nextHue = computeHueFromPoint(event.clientX, event.clientY, true);
      if (nextHue === null) return;

      event.preventDefault();
      event.currentTarget.setPointerCapture(event.pointerId);
      draggingRef.current = true;
      setIsDragging(true);
      onChange(Math.round(nextHue) % 360);
    },
    [computeHueFromPoint, onChange]
  );

  const handlePointerMove = useCallback(
    (event: PointerEvent<HTMLDivElement>) => {
      if (!draggingRef.current) return;
      const nextHue = computeHueFromPoint(event.clientX, event.clientY, false);
      if (nextHue === null) return;
      onChange(Math.round(nextHue) % 360);
    },
    [computeHueFromPoint, onChange]
  );

  const endDrag = useCallback((event: PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    setIsDragging(false);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  }, []);

  const handleKeyDown = useCallback(
    (event: KeyboardEvent<HTMLDivElement>) => {
      const step = event.shiftKey ? 15 : 1;
      let nextHue: number | null = null;

      switch (event.key) {
        case 'ArrowRight':
        case 'ArrowUp':
          nextHue = normalizedHue + step;
          break;
        case 'ArrowLeft':
        case 'ArrowDown':
          nextHue = normalizedHue - step;
          break;
        case 'PageUp':
          nextHue = normalizedHue + 30;
          break;
        case 'PageDown':
          nextHue = normalizedHue - 30;
          break;
        case 'Home':
          nextHue = 0;
          break;
        case 'End':
          nextHue = 359;
          break;
        default:
          return;
      }

      event.preventDefault();
      onChange(Math.round(normalizeHue(nextHue)) % 360);
    },
    [normalizedHue, onChange]
  );

  return (
    <div className={`inline-flex flex-col items-start gap-2.5 ${className}`}>
      {label ? (
        <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/55">
          {label}
        </span>
      ) : null}

      <div
        ref={wheelRef}
        role="slider"
        tabIndex={0}
        aria-label={label ?? 'Color hue wheel'}
        aria-valuemin={0}
        aria-valuemax={359}
        aria-valuenow={displayHue}
        aria-valuetext={`${displayHue} degrees`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onKeyDown={handleKeyDown}
        className={`relative h-[168px] w-[168px] touch-none select-none rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-4 focus-visible:ring-offset-[#121212] sm:h-[184px] sm:w-[184px] ${
          isDragging ? 'cursor-grabbing' : 'cursor-pointer'
        }`}
      >
        {/* Outer precision crosshair ticks */}
        <svg
          viewBox="0 0 200 200"
          className="pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <circle
            cx="100"
            cy="100"
            r="93"
            fill="none"
            stroke="rgba(255,255,255,0.10)"
            strokeWidth="0.75"
          />
          {TICK_ANGLES.map((angle) => {
            const isCardinal = angle % 90 === 0;
            const rad = ((angle - 90) * Math.PI) / 180;
            const rOuter = 98;
            const rInner = isCardinal ? 90 : 94;
            return (
              <line
                key={angle}
                x1={100 + rInner * Math.cos(rad)}
                y1={100 + rInner * Math.sin(rad)}
                x2={100 + rOuter * Math.cos(rad)}
                y2={100 + rOuter * Math.sin(rad)}
                stroke={
                  isCardinal
                    ? 'rgba(255,255,255,0.52)'
                    : 'rgba(255,255,255,0.22)'
                }
                strokeWidth={isCardinal ? 1 : 0.75}
              />
            );
          })}
        </svg>

        {/* Tactile conic-gradient hue ring */}
        <div
          className="pointer-events-none absolute inset-[6%] rounded-full shadow-[inset_0_0_0_1px_rgba(255,255,255,0.14),0_16px_38px_rgba(0,0,0,0.45)]"
          style={{
            background: CONIC_GRADIENT,
          }}
        />

        {/* Subtle radial bevel inside the hue band */}
        <div
          className="pointer-events-none absolute inset-[6%] rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(0,0,0,0.38) 64%, rgba(255,255,255,0.08) 82%, rgba(0,0,0,0.28) 100%)',
          }}
        />

        {/* Hollow matte-charcoal center hub */}
        <div className="pointer-events-none absolute inset-[20%] flex flex-col items-center justify-center rounded-full border border-white/[0.12] bg-[#141416] shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_8px_24px_rgba(0,0,0,0.55)]">
          {/* Subtle inner hub crosshair lines */}
          <svg
            viewBox="0 0 100 100"
            className="absolute inset-0 h-full w-full opacity-35"
            aria-hidden="true"
          >
            <line x1="50" y1="6" x2="50" y2="14" stroke="white" strokeWidth="0.75" />
            <line x1="50" y1="86" x2="50" y2="94" stroke="white" strokeWidth="0.75" />
            <line x1="6" y1="50" x2="14" y2="50" stroke="white" strokeWidth="0.75" />
            <line x1="86" y1="50" x2="94" y2="50" stroke="white" strokeWidth="0.75" />
          </svg>

          <span
            className="mb-1.5 h-2.5 w-2.5 rounded-full border border-white/60 shadow-sm transition-colors duration-150"
            style={{ backgroundColor: activeColor }}
          />
          <span className="tabular-nums text-[22px] font-bold leading-none tracking-[-0.03em] text-white sm:text-[24px]">
            {displayHue}°
          </span>
          <span className="mt-1 text-[8.5px] font-semibold uppercase tracking-[0.2em] text-white/45">
            Hue
          </span>
        </div>

        {/* Circular indicator knob tracking hue angle */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute h-[22px] w-[22px] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-[0_3px_10px_rgba(0,0,0,0.55),inset_0_0_0_1px_rgba(0,0,0,0.22)] transition-transform duration-150 ease-out ${
            isDragging ? 'scale-[1.16]' : 'scale-100'
          }`}
          style={{
            left: `${knobLeftPct}%`,
            top: `${knobTopPct}%`,
            backgroundColor: activeColor,
          }}
        />
      </div>
    </div>
  );
}
