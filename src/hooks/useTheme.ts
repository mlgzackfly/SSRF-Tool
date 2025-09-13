import { useState, useEffect, useCallback } from 'react';

type ThemeMode = 'light' | 'dark' | 'system';

// 計算當前應該使用的 isDark 值
const calculateIsDark = (mode: ThemeMode): boolean => {
  if (mode === 'system') {
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
  return mode === 'dark';
};

export const useTheme = () => {
  const [mode, setMode] = useState<ThemeMode>(() => {
    const saved = localStorage.getItem('theme-mode');
    return (saved as ThemeMode) || 'system';
  });

  const [isDark, setIsDark] = useState(() => calculateIsDark(mode));

  useEffect(() => {
    // 立即更新 localStorage
    localStorage.setItem('theme-mode', mode);
    
    // 立即更新 isDark 狀態
    const newIsDark = calculateIsDark(mode);
    console.log('Updating isDark to', newIsDark, 'for mode:', mode);
    setIsDark(newIsDark);
    
    if (mode === 'system') {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      const handleChange = (e: MediaQueryListEvent) => {
        console.log('System theme changed to:', e.matches ? 'dark' : 'light');
        setIsDark(e.matches);
      };
      
      mediaQuery.addEventListener('change', handleChange);
      
      return () => mediaQuery.removeEventListener('change', handleChange);
    }
  }, [mode]);

  const toggleTheme = useCallback(() => {
    setMode(prev => {
      if (prev === 'light') return 'dark';
      if (prev === 'dark') return 'light';
      return 'light'; // 從 system 切換到 light
    });
  }, []);

  const setTheme = useCallback((newMode: ThemeMode) => {
    console.log('Setting theme mode to:', newMode);
    setMode(newMode);
  }, []);

  return {
    mode,
    isDark,
    toggleTheme,
    setTheme,
  };
};
