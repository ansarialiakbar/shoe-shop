import { AnimatePresence, motion } from 'framer-motion';
import { useConfigurator } from '../../context/ConfiguratorContext';
import { SneakerModel } from './SneakerModel';

/**
 * Fixed top-to-bottom "drop into bag" animation overlay.
 * Renders an independent queue of GPU-composited flying shoe clones so rapid
 * clicks across multiple models animate simultaneously without cancelling each other.
 */
export function FlyingShoeAnimation() {
  const { flyingShoes, completeFlyingShoe } = useConfigurator();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[60] overflow-hidden"
    >
      <AnimatePresence>
        {flyingShoes.map((item) => {
          const halfW = item.startWidth / 2;
          const halfH = (item.startWidth * (440 / 820)) / 2;
          const startX = item.startX - halfW;
          const startY = item.startY - halfH;
          const targetX = item.targetX - halfW;
          const targetY = item.targetY - halfH;
          const dx = targetX - startX;
          const dy = targetY - startY;

          // Subtle curved arc: slight upward lift on spawn, then accelerating gravity drop
          const midLiftY = dy < 0 ? startY - 26 : startY - Math.min(44, Math.max(22, Math.abs(dy) * 0.08));
          const midDropY = startY + dy * 0.46;
          const curveX = startX + dx * 0.36;

          return (
            <motion.div
              key={item.id}
              className="pointer-events-none fixed left-0 top-0 will-change-transform"
              style={{
                width: item.startWidth,
                aspectRatio: '820 / 440',
                transformOrigin: '50% 50%',
              }}
              initial={{
                x: startX,
                y: startY,
                scale: 1,
                rotate: 0,
                opacity: 1,
              }}
              animate={{
                x: [startX, curveX, startX + dx * 0.78, targetX],
                y: [startY, midLiftY, midDropY, targetY],
                scale: [1, 0.9, 0.48, 0.18],
                rotate: [0, -6, -13, -18],
                opacity: [1, 1, 0.92, 0],
              }}
              exit={{ opacity: 0 }}
              transition={{
                duration: 0.78,
                times: [0, 0.18, 0.6, 1],
                ease: [0.32, 0.04, 0.76, 1],
              }}
              onAnimationComplete={() => completeFlyingShoe(item.id)}
            >
              <SneakerModel
                config={item.config}
                compact
                instanceId={`fly-${item.id}`}
                className="h-full w-full drop-shadow-[0_14px_24px_rgba(0,0,0,0.28)]"
              />
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
