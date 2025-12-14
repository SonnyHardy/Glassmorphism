import { createContext, useContext, type ReactNode } from 'react';

interface ThemeContextType {
  theme: 'glassmorphism';
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};

interface ThemeProviderProps {
  children: ReactNode;
}

export const ThemeProvider = ({ children }: ThemeProviderProps) => {
  return (
    <ThemeContext.Provider value={{ theme: 'glassmorphism' }}>
      <div data-theme="glassmorphism" className="min-h-screen">
        {children}
      </div>
    </ThemeContext.Provider>
  );
};
