import React, { type ButtonHTMLAttributes, type ReactNode } from 'react';
import type {LucideIcon} from 'lucide-react';
import { Icon } from '../Icon';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  icon?: LucideIcon;
  iconPosition?: 'left' | 'right';
  loading?: boolean;
  children: ReactNode;
}

const variantStyles = {
  primary:
    'bg-primary text-on-primary hover:bg-primary-600 hover:shadow-[0_0_20px_rgba(255,214,10,0.4)] active:scale-[0.98]',
  secondary:
    'glass text-text hover:bg-surface hover:shadow-[0_0_16px_rgba(255,255,255,0.1)] active:scale-[0.98]',
  ghost:
    'bg-transparent text-text hover:bg-surface active:scale-[0.98]',
  outline:
    'bg-transparent border-2 border-glass-border text-text hover:border-primary hover:shadow-[0_0_16px_rgba(255,214,10,0.2)] active:scale-[0.98]',
};

const sizeStyles = {
  sm: 'px-3 py-1.5 text-sm gap-1.5',
  md: 'px-4 py-2.5 text-base gap-2',
  lg: 'px-6 py-3.5 text-lg gap-2.5',
};

/**
 * Button component
 * Supports multiple variants, sizes, and icons with glassmorphism styling
 */
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      icon,
      iconPosition = 'left',
      loading = false,
      disabled = false,
      className = '',
      children,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      'inline-flex items-center justify-center font-medium rounded-md transition-base focus-visible:outline-none disabled:opacity-50 disabled:pointer-events-none';

    const classes = `${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`;

    const iconSize = size === 'sm' ? 'sm' : size === 'lg' ? 'lg' : 'md';

    return (
      <button
        ref={ref}
        className={classes}
        disabled={disabled || loading}
        {...props}
      >
        {loading ? (
          <>
            <svg
              className="animate-spin h-4 w-4"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            <span>Loading...</span>
          </>
        ) : (
          <>
            {icon && iconPosition === 'left' && (
              <Icon icon={icon} size={iconSize} aria-hidden="true" />
            )}
            {children}
            {icon && iconPosition === 'right' && (
              <Icon icon={icon} size={iconSize} aria-hidden="true" />
            )}
          </>
        )}
      </button>
    );
  }
);

Button.displayName = 'Button';
