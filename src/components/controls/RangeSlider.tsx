import { useId, type CSSProperties } from 'react';

export interface RangeSliderProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  unit?: string;
  theme?: 'dark' | 'light' | 'orange';
  className?: string;
}

const THEME_STYLES = {
  dark: {
    label: 'text-white/90',
    readout: 'text-white/65',
    track: 'bg-white/25',
    fill: 'bg-white',
    thumb: '#FFFFFF',
    thumbRing: 'rgba(18, 18, 18, 0.35)',
  },
  orange: {
    label: 'text-[#0A0A0A]',
    readout: 'text-[#0A0A0A]/80',
    track: 'bg-black/25',
    fill: 'bg-[#0A0A0A]',
    thumb: '#0A0A0A',
    thumbRing: 'rgba(255, 106, 0, 0.4)',
  },
  light: {
    label: 'text-[#0A0A0A]',
    readout: 'text-[#0A0A0A]/65',
    track: 'bg-black/20',
    fill: 'bg-[#0A0A0A]',
    thumb: '#0A0A0A',
    thumbRing: 'rgba(236, 236, 238, 0.85)',
  },
} as const;

export function RangeSlider({
  label,
  value,
  onChange,
  min = 0,
  max = 100,
  unit = '%',
  theme = 'dark',
  className = '',
}: RangeSliderProps) {
  const inputId = useId();
  const styles = THEME_STYLES[theme];
  const clamped = Math.max(min, Math.min(max, value));
  const percent = max === min ? 0 : ((clamped - min) / (max - min)) * 100;

  const sliderStyle = {
    '--slider-thumb': styles.thumb,
    '--slider-thumb-ring': styles.thumbRing,
  } as CSSProperties;

  return (
    <div className={`w-full ${className}`}>
      <div className="mb-1.5 flex items-baseline justify-between gap-4">
        <label
          htmlFor={inputId}
          className={`text-[10.5px] font-semibold uppercase tracking-[0.12em] ${styles.label}`}
        >
          {label}
        </label>
        <span
          className={`tabular-nums text-[11px] font-semibold tracking-[0.02em] ${styles.readout}`}
        >
          {clamped}
          {unit}
        </span>
      </div>

      <div className="relative flex h-10 items-center lg:h-6">
        {/* Hairline 1px base track */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 top-1/2 h-[1px] -translate-y-1/2 ${styles.track}`}
        />
        {/* Active filled bar */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute left-0 top-1/2 h-[1.5px] -translate-y-1/2 transition-[width] duration-75 ${styles.fill}`}
          style={{ width: `${percent}%` }}
        />

        <input
          id={inputId}
          type="range"
          min={min}
          max={max}
          value={clamped}
          aria-label={label}
          onChange={(event) => onChange(Number(event.target.value))}
          className="polar-slider relative z-10 h-10 w-full lg:h-6"
          style={sliderStyle}
        />
      </div>
    </div>
  );
}
