import React, { type ReactNode, type HTMLAttributes } from 'react';
import type {LucideIcon} from 'lucide-react';
import { Icon } from '../Icon';

export interface NavbarProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode;
  logo?: ReactNode;
  position?: 'fixed' | 'sticky' | 'static';
}

export interface NavItemProps {
  icon?: LucideIcon;
  children: ReactNode;
  active?: boolean;
  onClick?: () => void;
  href?: string;
}

/**
 * Navbar component
 * Top navigation bar with glassmorphism effect
 */
export const Navbar: React.FC<NavbarProps> = ({
  children,
  logo,
  position = 'sticky',
  className = '',
  ...props
}) => {
  const positionStyles = {
    fixed: 'fixed top-0 left-0 right-0',
    sticky: 'sticky top-0',
    static: '',
  };

  return (
    <nav
      className={`${positionStyles[position]} glass border-b border-glass-border z-50 ${className}`}
      {...props}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {logo && <div className="flex-shrink-0">{logo}</div>}
          <div className="flex items-center gap-1">{children}</div>
        </div>
      </div>
    </nav>
  );
};

/**
 * NavItem component
 * Individual navigation item
 */
export const NavItem: React.FC<NavItemProps> = ({
  icon,
  children,
  active = false,
  onClick,
  href,
}) => {
  const baseStyles =
    'flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-base focus-visible:outline-none';

  const stateStyles = active
    ? 'bg-glass-accent text-primary'
    : 'text-text hover:bg-surface hover:text-primary';

  const classes = `${baseStyles} ${stateStyles}`;

  const content = (
    <>
      {icon && <Icon icon={icon} size="sm" aria-hidden="true" />}
      {children}
    </>
  );

  if (href) {
    return (
      <a href={href} className={classes} onClick={onClick}>
        {content}
      </a>
    );
  }

  return (
    <button className={classes} onClick={onClick}>
      {content}
    </button>
  );
};

/**
 * NavLogo component
 * Logo section for navbar
 */
export const NavLogo: React.FC<{ children: ReactNode; href?: string }> = ({
  children,
  href = '/',
}) => {
  return (
    <a
      href={href}
      className="flex items-center text-primary font-bold text-xl hover:opacity-80 transition-fast focus-visible:outline-none"
    >
      {children}
    </a>
  );
};
