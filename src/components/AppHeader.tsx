import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Send, X, Menu, Sun, Moon } from 'lucide-react';
import { useTheme } from '@/shared/theme/ThemeProvider';
import { motion, AnimatePresence } from 'framer-motion';
import { FONT_OPTIONS } from '@/features/marketplace/lib/mock-data';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const NAV_LINKS = [
  { path: '/browse-offers', label: 'browse offers' },
  { path: '/how-it-works', label: 'how it works' },
  { path: '/agent-profile', label: 'become agent' },
] as const;

const FONT_STORAGE_KEY = 'payupp-selected-font';

export function AppHeader() {
  const { theme, setTheme } = useTheme();
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [selectedFont, setSelectedFont] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      try {
        const stored = localStorage.getItem(FONT_STORAGE_KEY);
        if (stored) return stored;
      } catch (_) {}
    }
    return FONT_OPTIONS[0]?.value ?? 'Inter, sans-serif';
  });

  useEffect(() => {
    document.body.style.fontFamily = selectedFont;
    try {
      localStorage.setItem(FONT_STORAGE_KEY, selectedFont);
    } catch (_) {}
  }, [selectedFont]);

  return (
    <header className="border-b border-border bg-white dark:bg-black text-deep-navy dark:text-white z-50 top-0 fixed w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16">
          <div className="flex items-center gap-3 sm:gap-4 md:gap-8 min-w-0">
            <Link
              to="/"
              className="flex items-center gap-2 text-lg sm:text-xl font-bold text-foreground shrink-0"
              onClick={() => setShowMobileMenu(false)}
            >
              <div className="w-7 h-7 sm:w-8 sm:h-8 bg-primary rounded-lg flex items-center justify-center shrink-0">
                <Send className="text-primary-foreground" size={16} />
              </div>
              <span className="hidden sm:inline truncate">PayUpp</span>
            </Link>

            <nav className="hidden md:flex items-center gap-4 lg:gap-6 text-sm font-medium">
              {NAV_LINKS.map(({ path, label }) => (
                <Link
                  key={path}
                  to={path}
                  className="text-muted-foreground hover:text-primary transition-colors whitespace-nowrap"
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-1 sm:gap-2 md:gap-4 shrink-0">
            <button
              type="button"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-2 rounded-lg text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors cursor-pointer"
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <Select value={selectedFont} onValueChange={setSelectedFont}>
              <SelectTrigger
                size="sm"
                className="hidden sm:flex w-fit min-w-0 gap-1 px-2 sm:px-3 py-1.5 h-7 text-xs font-medium text-muted-foreground border-border"
              >
                <span className="text-[10px]">Aa</span>
                <SelectValue />
              </SelectTrigger>
              <SelectContent align="end" className="w-48 bg-background text-foreground">
                {FONT_OPTIONS.map((font) => (
                  <SelectItem key={font.value} value={font.value}>
                    <span style={{ fontFamily: font.value }}>{font.name}</span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <div className="hidden sm:flex gap-2 md:gap-4">
              <Link
                to="/login"
                className="text-sm font-medium text-muted-foreground hover:text-primary py-2 px-2 md:px-0"
              >
                Log in
              </Link>
              <Link
                to="/signup"
                className="py-2 px-3 md:px-4 bg-primary text-primary-foreground text-sm font-medium rounded-lg hover:opacity-90 transition-all"
              >
                Sign up
              </Link>
            </div>

            <button
              onClick={() => setShowMobileMenu(!showMobileMenu)}
              className="md:hidden p-2 -m-2 text-muted-foreground hover:bg-accent rounded-lg"
              aria-label={showMobileMenu ? 'Close menu' : 'Open menu'}
            >
              {showMobileMenu ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {showMobileMenu && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] md:hidden"
          >
            <div
              className="absolute inset-0 bg-black/30"
              onClick={() => setShowMobileMenu(false)}
              aria-hidden
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.2 }}
              className="absolute right-0 top-0 bottom-0 w-full max-w-[280px] bg-slate-100 dark:bg-black shadow-xl flex flex-col"
            >
              <div className="flex items-center justify-between p-4 border-b border-border">
                <span className="font-bold text-foreground">Menu</span>
                <button
                  onClick={() => setShowMobileMenu(false)}
                  className="p-2 -m-2 text-muted-foreground"
                  aria-label="Close"
                >
                  <X size={20} />
                </button>
              </div>
              <nav className="p-4 flex flex-col gap-1 overflow-y-auto bg-background">
                <Link
                  to="/"
                  onClick={() => setShowMobileMenu(false)}
                  className="text-left py-3 px-3 rounded-lg text-foreground hover:bg-accent hover:text-primary font-medium transition-colors"
                >
                  Home
                </Link>
                {NAV_LINKS.map(({ path, label }) => (
                  <Link
                    key={path}
                    to={path}
                    onClick={() => setShowMobileMenu(false)}
                    className="text-left py-3 px-3 rounded-lg text-foreground hover:bg-accent hover:text-primary font-medium transition-colors"
                  >
                    {label}
                  </Link>
                ))}
                <div className="border-t border-border mt-2 pt-4 flex flex-col gap-1">
                  <Link
                    to="/login"
                    onClick={() => setShowMobileMenu(false)}
                    className="text-left py-3 px-3 rounded-lg text-foreground hover:bg-accent font-medium"
                  >
                    Log in
                  </Link>
                  <Link
                    to="/signup"
                    onClick={() => setShowMobileMenu(false)}
                    className="text-left py-3 px-3 rounded-lg bg-primary text-primary-foreground font-medium"
                  >
                    Sign up
                  </Link>
                </div>
              </nav>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
