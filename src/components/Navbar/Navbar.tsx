import { type ReactNode } from 'react';

interface NavbarProps {
  children: ReactNode;
  className?: string;
}

export const Navbar = ({ children, className = '' }: NavbarProps) => {
  return (
    <div className={`navbar glass-surface ${className}`}>
      {children}
    </div>
  );
};

interface NavbarSectionProps {
  children: ReactNode;
}

export const NavbarStart = ({ children }: NavbarSectionProps) => {
  return <div className="navbar-start">{children}</div>;
};

export const NavbarCenter = ({ children }: NavbarSectionProps) => {
  return <div className="navbar-center">{children}</div>;
};

export const NavbarEnd = ({ children }: NavbarSectionProps) => {
  return <div className="navbar-end">{children}</div>;
};
