import type { ReactNode } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';

interface Tilt3DCardProps {
  children: ReactNode;
  className?: string;
  reducedMotion?: boolean;
  delay?: number;
}

export function Tilt3DCard({
  children,
  className = '',
  reducedMotion = false,
  delay = 0,
}: Tilt3DCardProps) {
  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.5);

  const smoothX = useSpring(pointerX, { stiffness: 240, damping: 24 });
  const smoothY = useSpring(pointerY, { stiffness: 240, damping: 24 });

  const rotateY = useTransform(smoothX, [0, 1], [-3.2, 3.2]);
  const rotateX = useTransform(smoothY, [0, 1], [3.2, -3.2]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    pointerX.set((e.clientX - rect.left) / rect.width);
    pointerY.set((e.clientY - rect.top) / rect.height);
  };

  const handlePointerLeave = () => {
    pointerX.set(0.5);
    pointerY.set(0.5);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 14, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.3, delay, ease: [0.16, 1, 0.3, 1] }}
      style={
        reducedMotion
          ? undefined
          : {
              transformPerspective: 1200,
              rotateX,
              rotateY,
              transformStyle: 'preserve-3d',
            }
      }
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={className}
    >
      {children}
    </motion.div>
  );
}
