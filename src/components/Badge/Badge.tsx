import React, { type HTMLAttributes, type ReactNode } from 'react';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  children: ReactNode;
  variant?: 'primary' | 'success' | 'danger' | 'muted';
  size?: 'sm' | 'md';
}

const variantStyles = {
  primary: 'bg-primary text-on-primary',
  success: 'bg-success text-on-primary',
  danger: 'bg-danger text-text',
  muted: 'glass text-muted',
};

const sizeStyles = {
  sm: 'px-2 py-0.5 text-xs',
  md: 'px-2.5 py-1 text-sm',
};

/**
 * Badge component
 * Small label for status indicators, counts, or categories
 */
export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  ...props
}) => {
  const baseStyles = 'inline-flex items-center rounded-md font-medium';

  const classes = `${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`;

  return (
    <span className={classes} {...props}>
      {children}
    </span>
  );
};
