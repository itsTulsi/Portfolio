import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

type TagName = keyof JSX.IntrinsicElements;

const motionTagCache = new Map<TagName, ReturnType<typeof motion.create>>();

function getMotionComponent(tag: TagName) {
  let comp = motionTagCache.get(tag);
  if (!comp) {
    comp = motion.create(tag);
    motionTagCache.set(tag, comp);
  }
  return comp;
}

interface FadeInProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  y?: number;
  as?: TagName;
  className?: string;
  style?: React.CSSProperties;
}

export const FadeIn: React.FC<FadeInProps> = ({
  children,
  delay = 0,
  duration = 0.4,
  y = 12,
  as = 'div',
  className = '',
  style,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const clampedDuration = Math.min(0.4, Math.max(0, duration));
  const clampedY = Math.max(-12, Math.min(12, y));

  if (prefersReducedMotion) {
    const PlainTag = as as React.ElementType;
    return (
      <PlainTag className={className} style={style}>
        {children}
      </PlainTag>
    );
  }

  const MotionTag = getMotionComponent(as) as React.ComponentType<Record<string, unknown>>;

  return (
    <MotionTag
      initial={{ opacity: 0, y: clampedY }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '40px', amount: 0 }}
      transition={{
        duration: clampedDuration,
        delay,
        ease: 'easeOut',
      }}
      className={className}
      style={style}
    >
      {children}
    </MotionTag>
  );
};
