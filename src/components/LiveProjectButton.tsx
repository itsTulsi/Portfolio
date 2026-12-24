import React from 'react';
import { Magnet } from './Magnet';

interface LiveProjectButtonProps {
  href?: string;
  onClick?: () => void;
  className?: string;
}

export const LiveProjectButton: React.FC<LiveProjectButtonProps> = ({
  href,
  onClick,
  className = '',
}) => {
  const sharedClasses = `inline-flex items-center justify-center rounded-full border-2 border-[#D7E2EA] text-[#D7E2EA] font-medium uppercase tracking-widest px-8 py-3 sm:px-10 sm:py-3.5 text-sm sm:text-base transition-colors duration-200 hover:bg-[#D7E2EA]/10 whitespace-nowrap ${className}`;

  if (href) {
    return (
      <Magnet padding={40} magnetStrength={4}>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={sharedClasses}
        >
          Live Project
        </a>
      </Magnet>
    );
  }

  return (
    <Magnet padding={40} magnetStrength={4}>
      <button type="button" onClick={onClick} className={sharedClasses}>
        Live Project
      </button>
    </Magnet>
  );
};
