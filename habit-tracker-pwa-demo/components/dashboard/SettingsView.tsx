'use client';

import { Sun, Moon, Trash2, Info } from 'lucide-react';
import { useTheme } from '@/components/providers/ThemeProvider';

export function SettingsView() {
  const { theme, toggleTheme } = useTheme();

  const handleClearData = () => {
    if (confirm('Are you sure you want to clear all habit data? This cannot be undone.')) {
      const keysToRemove: string[] = [];
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.startsWith('habit-tracker-pwa-demo.')) {
          keysToRemove.push(key);
        }
      }
      keysToRemove.forEach(k => localStorage.removeItem(k));
      window.location.reload();
    }
  };

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-6">
      <div className="flex items-center gap-2 mb-4">
        <h2 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>Settings</h2>
      </div>

      {/* Appearance */}
      <div className="space-y-3">
        <h3 className="font-bold text-sm" style={{ color: 'var(--text-primary)' }}>Appearance</h3>
        <div className="rounded-lg p-3 flex items-center justify-between" style={{ background: 'var(--bg-subtle)', borderColor: 'var(--border)', borderWidth: '1px' }}>
          <div className="flex items-center gap-3">
            {theme === 'dark' ? <Moon size={20} style={{ color: 'var(--primary)' }} /> : <Sun size={20} style={{ color: 'var(--primary)' }} />}
            <div>
              <p className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>Dark Mode</p>
              <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Switch between light and dark themes</p>
            </div>
          </div>
          <button
            onClick={toggleTheme}
            className="w-12 h-6 rounded-full transition-colors relative"
            style={{ background: theme === 'dark' ? 'var(--primary)' : 'var(--border)' }}
            aria-label="Toggle dark mode"
          >
            <div
              className="w-4 h-4 rounded-full bg-white absolute top-1 transition-all"
              style={{ left: theme === 'dark' ? 'calc(100% - 20px)' : '4px' }}
            />
          </button>
        </div>
      </div>

      {/* Data Management */}
      <div className="space-y-3">
        <h3 className="font-bold text-sm" style={{ color: 'var(--text-primary)' }}>Data Management</h3>
        <div className="rounded-lg p-3 flex items-center justify-between" style={{ background: 'var(--bg-subtle)', borderColor: 'var(--border)', borderWidth: '1px' }}>
          <div className="flex items-center gap-3">
            <Trash2 size={20} style={{ color: '#ef4444' }} />
            <div>
              <p className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>Clear All Data</p>
              <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Remove all habit records from this device</p>
            </div>
          </div>
          <button
            onClick={handleClearData}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors hover:opacity-80"
            style={{ background: '#ef4444', color: 'white' }}
          >
            Clear
          </button>
        </div>
      </div>

      {/* About */}
      <div className="space-y-3">
        <h3 className="font-bold text-sm" style={{ color: 'var(--text-primary)' }}>About</h3>
        <div className="rounded-lg p-3" style={{ background: 'var(--bg-subtle)', borderColor: 'var(--border)', borderWidth: '1px' }}>
          <div className="flex items-center gap-3 mb-2">
            <Info size={20} style={{ color: 'var(--primary)' }} />
            <div>
              <p className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>Habit Tracker PWA</p>
              <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Version 1.0.0</p>
            </div>
          </div>
          <div className="space-y-1 text-xs" style={{ color: 'var(--text-secondary)' }}>
            <p>• Offline-first: All data stays on your device</p>
            <p>• No account required</p>
            <p>• Private by design</p>
          </div>
        </div>
      </div>

      {/* Credits */}
      <div className="text-center py-4">
        <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
          Made with care for your daily habits
        </p>
      </div>
    </div>
  );
}