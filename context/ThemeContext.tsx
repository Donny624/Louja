import React, { createContext, useState, useContext } from 'react';

type ThemeType = 'light' | 'dark';

export const colors = {
  light: { 
    background: '#ffffff', 
    tabBar: '#f8f9fa', 
    text: '#1a1d20', 
    icon: '#666', 
    tabActive: '#1a1d20' 
  },
  dark: { 
    background: '#1a1d20', 
    tabBar: '#2d3436', 
    text: '#ffffff', 
    icon: '#b2bec3', 
    tabActive: '#ffffff' 
  }
};

const ThemeContext = createContext({
  theme: 'light' as ThemeType,
  toggleTheme: () => {},
  colors: colors.light
});

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const [theme, setTheme] = useState<ThemeType>('light');

  const toggleTheme = () => setTheme(prev => (prev === 'light' ? 'dark' : 'light'));

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, colors: colors[theme] }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);