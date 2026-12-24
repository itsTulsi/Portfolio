import React from 'react';
import { motion } from 'framer-motion';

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
  x?: number;
  y?: number;
  as?: TagName;
  className?: string;
  style?: React.CSSProperties;
}

export const FadeIn: React.FC<FadeInProps> = ({
  children,
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
  as = 'div',
  className = '',
  style,
}) => {
  const MotionTag = getMotionComponent(as) as React.ComponentType<Record<string, unknown>>;

  return (
    <MotionTag
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '50px', amount: 0 }}
      transition={{
        duration,
        delay,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      className={className}
      style={style}
    >
      {children}
    </MotionTag>
  );
};
