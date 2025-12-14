import { type InputHTMLAttributes, forwardRef, useId } from 'react';
import type {LucideIcon} from 'lucide-react';
import { Icon } from '../Icon';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: LucideIcon;
  iconPosition?: 'left' | 'right';
  helperText?: string;
}


/**
 * Input component
 * Text input with optional icon, label, error states, and glassmorphism styling
 */
export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      error,
      icon,
      iconPosition = 'left',
      helperText,
      className = '',
      id,
      disabled = false,
      ...props
    },
    ref
  ) => {
      const generatedId = useId();
    const inputId = id || `input-${generatedId}`;

    const baseInputStyles =
      'w-full px-4 py-2.5 glass rounded-md text-text placeholder:text-muted transition-base focus:border-primary focus:shadow-[0_0_16px_rgba(255,214,10,0.2)] disabled:opacity-50 disabled:cursor-not-allowed';

    const errorStyles = error
      ? 'border-danger focus:border-danger focus:shadow-[0_0_16px_rgba(255,82,82,0.3)]'
      : '';

    const iconPaddingStyles = icon
      ? iconPosition === 'left'
        ? 'pl-10'
        : 'pr-10'
      : '';

    const inputClasses = `${baseInputStyles} ${errorStyles} ${iconPaddingStyles} ${className}`;

    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={inputId}
            className="block text-sm font-medium text-text mb-2"
          >
            {label}
          </label>
        )}
        <div className="relative">
          {icon && (
            <div
              className={`absolute top-1/2 -translate-y-1/2 ${
                iconPosition === 'left' ? 'left-3' : 'right-3'
              } text-muted pointer-events-none`}
            >
              <Icon icon={icon} size="md" aria-hidden="true" />
            </div>
          )}
          <input
            ref={ref}
            id={inputId}
            className={inputClasses}
            disabled={disabled}
            aria-invalid={!!error}
            aria-describedby={
              error
                ? `${inputId}-error`
                : helperText
                ? `${inputId}-helper`
                : undefined
            }
            {...props}
          />
        </div>
        {error && (
          <p
            id={`${inputId}-error`}
            className="mt-1.5 text-sm text-danger"
            role="alert"
          >
            {error}
          </p>
        )}
        {helperText && !error && (
          <p id={`${inputId}-helper`} className="mt-1.5 text-sm text-muted">
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
