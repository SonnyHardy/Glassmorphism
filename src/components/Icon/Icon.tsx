import React from 'react';
import type {LucideIcon} from 'lucide-react';

export interface IconProps {
  icon: LucideIcon;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  'aria-label'?: string;
}

const sizeMap = {
  sm: 16,
  md: 20,
  lg: 24,
};

/**
 * Icon component
 * Wrapper for lucide-react icons with consistent sizing
 */
export const Icon: React.FC<IconProps> = ({
  icon: LucideIconComponent,
  size = 'md',
  className = '',
  'aria-label': ariaLabel,
}) => {
  const iconSize = sizeMap[size];

  return (
    <LucideIconComponent
      size={iconSize}
      className={className}
      aria-label={ariaLabel}
      aria-hidden={!ariaLabel}
    />
  );
};
