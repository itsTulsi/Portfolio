import React from 'react';
import { Magnet } from './Magnet';

interface ContactButtonProps {
  onClick?: () => void;
  className?: string;
}

export const ContactButton: React.FC<ContactButtonProps> = ({
  onClick,
  className = '',
}) => {
  return (
    <Magnet padding={48} magnetStrength={6} maxMove={6}>
      <button
        type="button"
        onClick={onClick}
        className={`contact-btn btn btn-main text-base cursor-pointer ${className}`}
      >
        Contact me
      </button>
    </Magnet>
  );
};
