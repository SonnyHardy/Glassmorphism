import type {HTMLAttributes, ReactNode} from 'react';

export type CardSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  size?: CardSize;
  children: ReactNode;
  glass?: boolean;
}

export const Card = ({ size = 'md', children, glass = true, className = '', ...props }: CardProps) => {
  const sizeClasses = {
    xs: 'card-xs',
    sm: 'card-sm',
    md: 'card-md',
    lg: 'card-lg',
    xl: 'card-xl',
  };

  const classes = [
    'card',
    sizeClasses[size],
    glass && 'glass-surface',
    'transition-all duration-[var(--motion-base)]',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes} {...props}>
      {children}
    </div>
  );
};

interface CardBodyProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export const CardBody = ({ children, className = '', ...props }: CardBodyProps) => {
  return (
    <div className={`card-body ${className}`} {...props}>
      {children}
    </div>
  );
};

interface CardTitleProps extends HTMLAttributes<HTMLHeadingElement> {
  children: ReactNode;
}

export const CardTitle = ({ children, className = '', ...props }: CardTitleProps) => {
  return (
    <h2 className={`card-title ${className}`} {...props}>
      {children}
    </h2>
  );
};

interface CardActionsProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export const CardActions = ({ children, className = '', ...props }: CardActionsProps) => {
  return (
    <div className={`card-actions ${className}`} {...props}>
      {children}
    </div>
  );
};
