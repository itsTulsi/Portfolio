import React from 'react';
import { ArrowUpRight } from 'lucide-react';

interface LiveProjectButtonProps {
  label?: string;
  href?: string;
  onClick?: () => void;
  className?: string;
}

export const LiveProjectButton: React.FC<LiveProjectButtonProps> = ({
  label = 'Live site',
  href,
  onClick,
  className = '',
}) => {
  const sharedClasses = `link inline-flex items-center gap-1.5 min-h-[44px] text-base font-medium whitespace-nowrap ${className}`;

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={sharedClasses}
      >
        {label}
        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={sharedClasses}>
      {label}
      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
    </button>
  );
};
