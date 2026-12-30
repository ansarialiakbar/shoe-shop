import { useEffect, useMemo } from 'react';
import {
  isMotionValue,
  motion,
  useMotionValue,
  useTransform,
  type MotionValue,
} from 'framer-motion';

export interface CalloutLineProps {
  x1: number;
  y1: number;
  mx?: number;
  my?: number;
  x2: number;
  y2: number;
  viewBox?: string;
  color?: string;
  strokeWidth?: number;
  progress?: MotionValue<number> | number;
  dotAt?: 'start' | 'end' | 'both';
  className?: string;
}

export function CalloutLine({
  x1,
  y1,
  mx,
  my,
  x2,
  y2,
  viewBox,
  color = 'currentColor',
  strokeWidth = 1,
  progress = 1,
  dotAt = 'end',
  className = '',
}: CalloutLineProps) {
  const fallbackProgress = useMotionValue(
    typeof progress === 'number' ? progress : 1
  );

  useEffect(() => {
    if (typeof progress === 'number') {
      fallbackProgress.set(progress);
    }
  }, [progress, fallbackProgress]);

  const activeProgress = isMotionValue(progress) ? progress : fallbackProgress;

  const startDotOpacity = useTransform(activeProgress, [0, 0.14], [0, 1]);
  const endDotOpacity = useTransform(activeProgress, [0.76, 1], [0, 1]);
  const endDotScale = useTransform(activeProgress, [0.76, 1], [0.4, 1]);

  const pathData = useMemo(() => {
    if (typeof mx === 'number' && typeof my === 'number') {
      return `M ${x1} ${y1} L ${mx} ${my} L ${x2} ${y2}`;
    }
    return `M ${x1} ${y1} L ${x2} ${y2}`;
  }, [x1, y1, mx, my, x2, y2]);

  const computedViewBox = useMemo(() => {
    if (viewBox) return viewBox;
    const xs = typeof mx === 'number' ? [x1, mx, x2] : [x1, x2];
    const ys = typeof my === 'number' ? [y1, my, y2] : [y1, y2];
    const pad = 10;
    const minX = Math.min(...xs) - pad;
    const minY = Math.min(...ys) - pad;
    const w = Math.max(20, Math.max(...xs) - Math.min(...xs) + pad * 2);
    const h = Math.max(20, Math.max(...ys) - Math.min(...ys) + pad * 2);
    return `${minX} ${minY} ${w} ${h}`;
  }, [viewBox, x1, y1, mx, my, x2, y2]);

  const showStart = dotAt === 'start' || dotAt === 'both';
  const showEnd = dotAt === 'end' || dotAt === 'both';

  return (
    <svg
      viewBox={computedViewBox}
      fill="none"
      className={`pointer-events-none block overflow-visible ${className}`}
      aria-hidden="true"
    >
      {/* Blueprint leader path */}
      <motion.path
        d={pathData}
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ pathLength: activeProgress }}
      />

      {/* Origin anchor dot */}
      {showStart && (
        <motion.g style={{ opacity: startDotOpacity }}>
          <circle cx={x1} cy={y1} r={2.2} fill={color} />
          <circle
            cx={x1}
            cy={y1}
            r={5}
            stroke={color}
            strokeWidth={Math.max(0.75, strokeWidth * 0.75)}
            strokeOpacity={0.42}
          />
        </motion.g>
      )}

      {/* Target terminal dot (hollow ring + crisp core) */}
      {showEnd && (
        <motion.g
          style={{
            opacity: endDotOpacity,
            scale: endDotScale,
            transformOrigin: `${x2}px ${y2}px`,
          }}
        >
          <circle cx={x2} cy={y2} r={2.4} fill={color} />
          <circle
            cx={x2}
            cy={y2}
            r={5.8}
            stroke={color}
            strokeWidth={Math.max(0.8, strokeWidth * 0.85)}
            strokeOpacity={0.5}
          />
        </motion.g>
      )}
    </svg>
  );
}
