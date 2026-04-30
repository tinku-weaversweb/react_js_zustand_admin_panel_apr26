import { Outlet } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Moon, Sun, Languages } from 'lucide-react';
import { useAuth } from '@/features/auth';
import { useThemeStore } from '@/store/themeStore';
import { Select } from '@/components/ui';

export const AdminLayout = () => {
  const { logout, user } = useAuth();
  const { t, i18n } = useTranslation('common');
  const { theme, toggleTheme } = useThemeStore();

  const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    i18n.changeLanguage(e.target.value);
  };
  
  return (
    <div className="flex min-h-screen bg-gray-100 dark:bg-slate-900 transition-colors duration-300">
      {/* Sidebar Mock */}
      <aside className="w-64 bg-gray-900 text-white flex flex-col hidden md:flex">
        <div className="h-16 flex items-center px-6 font-bold text-lg border-b border-gray-800">
          {t('admin.panel')}
        </div>
        <nav className="flex-1 px-4 py-6 space-y-2">
          <a href="/dashboard" className="block px-4 py-2 rounded bg-gray-800 transition-colors hover:bg-gray-800/80">{t('admin.dashboard')}</a>
        </nav>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col">
        <header className="h-16 bg-white dark:bg-slate-800 shadow flex items-center justify-between px-6 transition-colors duration-300">
          <div className="text-gray-800 dark:text-gray-100 font-medium">
            {t('admin.welcomeUser', { name: user?.name || 'User' })}
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 group">
              <Languages size={18} className="text-gray-500 dark:text-gray-400 group-hover:text-indigo-500 transition-colors" />
              <Select
                value={i18n.language}
                onChange={handleLanguageChange}
                className="w-32 h-8 py-0 px-2 bg-transparent"
              >
                <option value="en">English</option>
                <option value="es">Español</option>
              </Select>
            </div>

            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-gray-100 dark:bg-slate-700 text-gray-800 dark:text-gray-100 hover:bg-gray-200 dark:hover:bg-slate-600 transition-colors"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </button>
            <button onClick={logout} className="text-sm text-red-600 hover:text-red-700 font-medium whitespace-nowrap">
              {t('admin.logout')}
            </button>
          </div>
        </header>
        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
