import React, { useState, useEffect } from 'react';
import { Palette, Sun, Moon, Settings } from 'lucide-react';

interface ThemeConfig {
  primary: string;
  secondary: string;
  accent: string;
  mode: 'light' | 'dark';
}

const ThemeSwitcher: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [theme, setTheme] = useState<ThemeConfig>({
    primary: 'blue',
    secondary: 'purple',
    accent: 'orange',
    mode: 'light'
  });

  const colorOptions = [
    { name: 'Blau', value: 'blue', class: 'bg-blue-500' },
    { name: 'Lila', value: 'purple', class: 'bg-purple-500' },
    { name: 'Grün', value: 'green', class: 'bg-green-500' },
    { name: 'Rot', value: 'red', class: 'bg-red-500' },
    { name: 'Orange', value: 'orange', class: 'bg-orange-500' },
    { name: 'Pink', value: 'pink', class: 'bg-pink-500' },
    { name: 'Türkis', value: 'teal', class: 'bg-teal-500' },
    { name: 'Indigo', value: 'indigo', class: 'bg-indigo-500' }
  ];

  // Load theme from localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem('calimero-theme');
    if (savedTheme) {
      const parsedTheme = JSON.parse(savedTheme);
      setTheme(parsedTheme);
      applyTheme(parsedTheme);
    }
  }, []);

  // Apply theme to document
  const applyTheme = (newTheme: ThemeConfig) => {
    const root = document.documentElement;
    
    // Remove existing theme classes
    root.classList.remove('dark');
    
    // Apply dark mode
    if (newTheme.mode === 'dark') {
      root.classList.add('dark');
    }

    // Apply CSS custom properties for colors
    root.style.setProperty('--primary-color', getColorValue(newTheme.primary));
    root.style.setProperty('--secondary-color', getColorValue(newTheme.secondary));
    root.style.setProperty('--accent-color', getColorValue(newTheme.accent));
    
    // Save to localStorage
    localStorage.setItem('calimero-theme', JSON.stringify(newTheme));
    
    // Dispatch custom event for theme change
    window.dispatchEvent(new CustomEvent('themeChange', { detail: newTheme }));
  };

  const getColorValue = (color: string) => {
    const colorMap: { [key: string]: string } = {
      blue: '59 130 246',
      purple: '147 51 234',
      green: '34 197 94',
      red: '239 68 68',
      orange: '249 115 22',
      pink: '236 72 153',
      teal: '20 184 166',
      indigo: '99 102 241'
    };
    return colorMap[color] || colorMap.blue;
  };

  const updateTheme = (updates: Partial<ThemeConfig>) => {
    const newTheme = { ...theme, ...updates };
    setTheme(newTheme);
    applyTheme(newTheme);
  };

  const resetTheme = () => {
    const defaultTheme: ThemeConfig = {
      primary: 'blue',
      secondary: 'purple',
      accent: 'orange',
      mode: 'light'
    };
    setTheme(defaultTheme);
    applyTheme(defaultTheme);
  };

  return (
    <>
      {/* Theme Switcher Button */}
      <div className="fixed right-4 top-1/2 transform -translate-y-1/2 z-50">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`w-12 h-12 rounded-full shadow-lg transition-all duration-300 hover:scale-110 ${
            theme.mode === 'dark' 
              ? 'bg-gray-800 text-white hover:bg-gray-700' 
              : 'bg-white text-gray-700 hover:bg-gray-50'
          } border border-gray-200 dark:border-gray-700`}
          title="Theme-Einstellungen"
        >
          <Palette className="w-6 h-6 mx-auto" />
        </button>
      </div>

      {/* Theme Panel */}
      {isOpen && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
            onClick={() => setIsOpen(false)}
          />
          
          {/* Panel */}
          <div className="fixed right-4 top-1/2 transform -translate-y-1/2 z-50 w-80 max-w-[calc(100vw-2rem)]">
            <div className={`rounded-2xl shadow-2xl border animate-in slide-in-from-right-4 duration-300 ${
              theme.mode === 'dark' 
                ? 'bg-gray-800 border-gray-700 text-white' 
                : 'bg-white border-gray-200 text-gray-900'
            }`}>
              {/* Header */}
              <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold flex items-center gap-2">
                    <Settings className="w-5 h-5" />
                    Theme-Einstellungen
                  </h3>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                  >
                    ×
                  </button>
                </div>
              </div>

              <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
                {/* Dark/Light Mode */}
                <div>
                  <h4 className="font-semibold mb-3">Modus</h4>
                  <div className="flex gap-2">
                    <button
                      onClick={() => updateTheme({ mode: 'light' })}
                      className={`flex-1 p-3 rounded-xl border-2 transition-all duration-200 flex items-center justify-center gap-2 ${
                        theme.mode === 'light'
                          ? 'border-blue-500 bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-300'
                          : 'border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500'
                      }`}
                    >
                      <Sun className="w-4 h-4" />
                      Hell
                    </button>
                    <button
                      onClick={() => updateTheme({ mode: 'dark' })}
                      className={`flex-1 p-3 rounded-xl border-2 transition-all duration-200 flex items-center justify-center gap-2 ${
                        theme.mode === 'dark'
                          ? 'border-blue-500 bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-300'
                          : 'border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500'
                      }`}
                    >
                      <Moon className="w-4 h-4" />
                      Dunkel
                    </button>
                  </div>
                </div>

                {/* Primary Color */}
                <div>
                  <h4 className="font-semibold mb-3">Primärfarbe</h4>
                  <div className="grid grid-cols-4 gap-2">
                    {colorOptions.map((color) => (
                      <button
                        key={color.value}
                        onClick={() => updateTheme({ primary: color.value })}
                        className={`p-3 rounded-xl border-2 transition-all duration-200 hover:scale-105 ${
                          theme.primary === color.value
                            ? 'border-gray-800 dark:border-white'
                            : 'border-gray-200 dark:border-gray-600'
                        }`}
                        title={color.name}
                      >
                        <div className={`w-6 h-6 rounded-full mx-auto ${color.class}`} />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Secondary Color */}
                <div>
                  <h4 className="font-semibold mb-3">Sekundärfarbe</h4>
                  <div className="grid grid-cols-4 gap-2">
                    {colorOptions.map((color) => (
                      <button
                        key={color.value}
                        onClick={() => updateTheme({ secondary: color.value })}
                        className={`p-3 rounded-xl border-2 transition-all duration-200 hover:scale-105 ${
                          theme.secondary === color.value
                            ? 'border-gray-800 dark:border-white'
                            : 'border-gray-200 dark:border-gray-600'
                        }`}
                        title={color.name}
                      >
                        <div className={`w-6 h-6 rounded-full mx-auto ${color.class}`} />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Accent Color */}
                <div>
                  <h4 className="font-semibold mb-3">Akzentfarbe</h4>
                  <div className="grid grid-cols-4 gap-2">
                    {colorOptions.map((color) => (
                      <button
                        key={color.value}
                        onClick={() => updateTheme({ accent: color.value })}
                        className={`p-3 rounded-xl border-2 transition-all duration-200 hover:scale-105 ${
                          theme.accent === color.value
                            ? 'border-gray-800 dark:border-white'
                            : 'border-gray-200 dark:border-gray-600'
                        }`}
                        title={color.name}
                      >
                        <div className={`w-6 h-6 rounded-full mx-auto ${color.class}`} />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Reset Button */}
                <button
                  onClick={resetTheme}
                  className="w-full p-3 rounded-xl border-2 border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500 transition-all duration-200 font-medium"
                >
                  Standard wiederherstellen
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default ThemeSwitcher;