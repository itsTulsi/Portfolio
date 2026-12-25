import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion, MotionValue } from 'framer-motion';

interface WordProps {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}

const AnimatedWord: React.FC<WordProps> = ({ word, progress, range }) => {
  const opacity = useTransform(progress, range, [0, 1]);

  return (
    <span className="relative inline-block">
      <span className="text-fg-3">{word}</span>
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 text-fg"
        style={{ opacity }}
      >
        {word}
      </motion.span>
    </span>
  );
};

interface AnimatedTextProps {
  text: string;
  className?: string;
  style?: React.CSSProperties;
}

export const AnimatedText: React.FC<AnimatedTextProps> = ({
  text,
  className = '',
  style,
}) => {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.85', 'end 0.35'],
  });

  if (prefersReducedMotion) {
    return (
      <p ref={containerRef} className={`text-fg ${className}`} style={style}>
        {text}
      </p>
    );
  }

  const words = text.split(' ');
  const totalWords = Math.max(1, words.length);

  return (
    <p ref={containerRef} className={className} style={style}>
      {words.map((word, wordIdx) => {
        const start = wordIdx / totalWords;
        const end = (wordIdx + 1) / totalWords;
        return (
          <React.Fragment key={wordIdx}>
            <AnimatedWord word={word} progress={scrollYProgress} range={[start, end]} />
            {wordIdx < words.length - 1 ? ' ' : ''}
          </React.Fragment>
        );
      })}
    </p>
  );
};
