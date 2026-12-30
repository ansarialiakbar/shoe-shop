import {
  DETAIL_SWATCHES,
  type DetailSwatch,
  type DetailTargetId,
} from '../../data/presets';

export interface SwatchGridProps {
  swatches?: DetailSwatch[];
  activeHex: string;
  activeTarget: DetailTargetId;
  onSelectColor: (hex: string, label: string) => void;
  onSelectTarget: (target: DetailTargetId) => void;
  className?: string;
}

const TARGET_OPTIONS: { id: DetailTargetId; label: string }[] = [
  { id: 'all', label: 'ALL' },
  { id: 'laces', label: 'LACES' },
  { id: 'accents', label: 'TRIM' },
  { id: 'outsole', label: 'SOLE' },
];

export function SwatchGrid({
  swatches = DETAIL_SWATCHES,
  activeHex,
  activeTarget,
  onSelectColor,
  onSelectTarget,
  className = '',
}: SwatchGridProps) {
  const normalizedActive = activeHex.toLowerCase();
  const activeSwatch = swatches.find(
    (s) => s.hex.toLowerCase() === normalizedActive
  );
  const activeTargetLabel =
    TARGET_OPTIONS.find((t) => t.id === activeTarget)?.label ?? 'ALL';

  return (
    <div
      className={`w-[156px] rounded-[24px] border border-black/10 bg-[rgba(255,255,255,0.92)] p-3.5 shadow-[0_24px_60px_rgba(0,0,0,0.22)] backdrop-blur-xl ${className}`}
    >
      {/* Micro header */}
      <div className="mb-2.5 flex items-center justify-between">
        <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-[#0A0A0A]/60">
          Final Accents
        </span>
      </div>

      {/* 4-option micro-target strip (40px min touch height) */}
      <div
        role="group"
        aria-label="Detail target"
        className="mb-3 grid grid-cols-2 gap-1 rounded-[12px] border border-black/[0.06] bg-black/[0.05] p-1"
      >
        {TARGET_OPTIONS.map((option) => {
          const isSelected = activeTarget === option.id;
          return (
            <button
              key={option.id}
              type="button"
              onClick={() => onSelectTarget(option.id)}
              aria-label={`Target ${option.label.toLowerCase()} details`}
              aria-pressed={isSelected}
              className={`min-h-[36px] rounded-[8px] px-1.5 py-1 text-[9px] font-bold uppercase tracking-[0.12em] transition-all duration-150 hover:scale-[1.03] active:scale-[0.96] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#0A0A0A] ${
                isSelected
                  ? 'bg-[#0A0A0A] text-white shadow-sm'
                  : 'text-[#0A0A0A]/55 hover:text-[#0A0A0A]'
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>

      <div className="mb-3 h-px w-full bg-black/[0.08]" aria-hidden="true" />

      {/* 2-column circular swatch grid with 40x40 touch targets & active ring pulse */}
      <div className="grid grid-cols-2 place-items-center gap-x-2.5 gap-y-3">
        {swatches.map((swatch) => {
          const isActive = swatch.hex.toLowerCase() === normalizedActive;
          return (
            <button
              key={swatch.id}
              type="button"
              title={swatch.label}
              aria-label={`Set ${activeTargetLabel.toLowerCase()} color to ${swatch.label}`}
              aria-pressed={isActive}
              onClick={() => onSelectColor(swatch.hex, swatch.label)}
              className={`relative h-10 w-10 min-h-[40px] min-w-[40px] rounded-full border border-black/15 transition-transform duration-150 ease-out hover:scale-[1.06] active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A] focus-visible:ring-offset-2 focus-visible:ring-offset-white ${
                isActive
                  ? 'scale-[1.04] ring-[1.5px] ring-[#0A0A0A] ring-offset-[2.5px] ring-offset-[rgba(255,255,255,0.95)]'
                  : 'shadow-[inset_0_1px_2px_rgba(255,255,255,0.35),0_2px_6px_rgba(0,0,0,0.08)]'
              }`}
              style={{ backgroundColor: swatch.hex }}
            >
              {isActive && (
                <span
                  aria-hidden="true"
                  className="polar-swatch-pulse pointer-events-none absolute -inset-1 rounded-full border border-[#0A0A0A]/55"
                />
              )}
              <span className="sr-only">{swatch.label}</span>
            </button>
          );
        })}
      </div>

      {/* Subtle active swatch caption */}
      <div className="mt-3 border-t border-black/[0.07] pt-2 text-center">
        <p className="truncate text-[9.5px] font-semibold tracking-[0.04em] text-[#0A0A0A]/65">
          {activeSwatch ? activeSwatch.label : activeHex.toUpperCase()}
        </p>
      </div>
    </div>
  );
}
