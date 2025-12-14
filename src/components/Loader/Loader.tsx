import React, { type HTMLAttributes } from 'react';

export interface LoaderProps extends HTMLAttributes<HTMLDivElement> {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'primary' | 'text';
  label?: string;
}

const sizeMap = {
  sm: 'h-4 w-4',
  md: 'h-8 w-8',
  lg: 'h-12 w-12',
};

const variantStyles = {
  primary: 'border-primary border-t-transparent',
  text: 'border-text border-t-transparent',
};

/**
 * Loader component
 * Animated spinner for loading states
 */
export const Loader: React.FC<LoaderProps> = ({
  size = 'md',
  variant = 'primary',
  label = 'Loading...',
  className = '',
  ...props
}) => {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-3 ${className}`}
      role="status"
      aria-live="polite"
      {...props}
    >
      <div
        className={`${sizeMap[size]} ${variantStyles[variant]} border-4 rounded-full animate-spin`}
        aria-hidden="true"
      />
      <span className="text-sm text-muted">{label}</span>
    </div>
  );
};
