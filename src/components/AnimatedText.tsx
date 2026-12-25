import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion, MotionValue } from 'framer-motion';

interface WordProps {
  word: string;
  baseClassName: string;
  highlighted: boolean;
  progress: MotionValue<number>;
  range: [number, number];
}

const AnimatedWord: React.FC<WordProps> = ({
  word,
  baseClassName,
  highlighted,
  progress,
  range,
}) => {
  const opacity = useTransform(progress, range, [0, 1]);
  const activeColorClass = highlighted ? 'text-sand-fg' : 'text-fg';

  return (
    <span className="relative inline-block">
      <span className={baseClassName}>{word}</span>
      <motion.span
        aria-hidden="true"
        className={`pointer-events-none absolute left-0 top-0 ${activeColorClass}`}
        style={{ opacity }}
      >
        {word}
      </motion.span>
    </span>
  );
};

interface AnimatedTextProps {
  text: string;
  baseClassName?: string;
  highlight?: string[];
  className?: string;
  style?: React.CSSProperties;
}

export const AnimatedText: React.FC<AnimatedTextProps> = ({
  text,
  baseClassName = 'text-fg-3',
  highlight = [],
  className = '',
  style,
}) => {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.85', 'end 0.35'],
  });

  const words = text.split(' ');
  const highlightSet = new Set(highlight);

  if (prefersReducedMotion) {
    return (
      <p ref={containerRef} className={className} style={style}>
        {words.map((word, wordIdx) => (
          <React.Fragment key={wordIdx}>
            <span className={highlightSet.has(word) ? 'text-sand-fg' : 'text-fg'}>{word}</span>
            {wordIdx < words.length - 1 ? ' ' : ''}
          </React.Fragment>
        ))}
      </p>
    );
  }

  const totalWords = Math.max(1, words.length);

  return (
    <p ref={containerRef} className={className} style={style}>
      {words.map((word, wordIdx) => {
        const start = wordIdx / totalWords;
        const end = (wordIdx + 1) / totalWords;
        return (
          <React.Fragment key={wordIdx}>
            <AnimatedWord
              word={word}
              baseClassName={baseClassName}
              highlighted={highlightSet.has(word)}
              progress={scrollYProgress}
              range={[start, end]}
            />
            {wordIdx < words.length - 1 ? ' ' : ''}
          </React.Fragment>
        );
      })}
    </p>
  );
};
