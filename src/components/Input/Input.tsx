import {type InputHTMLAttributes, forwardRef } from 'react';
import type {LucideIcon} from 'lucide-react';

export type InputSize = 'sm' | 'md' | 'lg';
export type InputVariant = 'primary' | 'ghost';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  inputSize?: InputSize;
  variant?: InputVariant;
  icon?: LucideIcon;
  error?: boolean;
  label?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ inputSize = 'md', variant = 'primary', icon: Icon, error, label, className = '', ...props }, ref) => {
    const sizeClasses = {
      sm: 'input-sm',
      md: 'input-md',
      lg: 'input-lg',
    };

    const variantClasses = {
      primary: 'input-primary',
      ghost: 'input-ghost',
    };

    const inputClasses = [
      'input',
      sizeClasses[inputSize],
      variantClasses[variant],
      error && 'input-error',
      'transition-all duration-[var(--motion-base)]',
      'focus:shadow-[0_0_15px_var(--glass-accent)]',
      className,
    ]
      .filter(Boolean)
      .join(' ');

    if (label || Icon) {
      return (
        <label className="w-full">
          {label && <span className="label text-sm mb-2 block">{label}</span>}
          <div className="relative">
            {Icon && (
              <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-muted)]">
                <Icon size={inputSize === 'sm' ? 16 : inputSize === 'lg' ? 24 : 20} />
              </div>
            )}
            <input
              ref={ref}
              className={`${inputClasses} ${Icon ? 'pl-10' : ''}`}
              {...props}
            />
          </div>
        </label>
      );
    }

    return <input ref={ref} className={inputClasses} {...props} />;
  }
);

Input.displayName = 'Input';
