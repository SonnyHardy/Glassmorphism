import React, { createContext, useContext, type ReactNode } from 'react';

/**
 * Theme context for managing design tokens and theme state
 */
interface ThemeContextType {
  theme: 'dark'; // Currently only dark theme with glassmorphism
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

/**
 * ThemeProvider component
 * Provides theme context to all child components
 * Currently implements dark theme with glassmorphism aesthetic
 */
export const ThemeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const value: ThemeContextType = {
    theme: 'dark',
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

/**
 * Hook to access theme context
 * @throws Error if used outside ThemeProvider
 */
export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};
