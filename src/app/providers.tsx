import { ReactNode } from 'react';
import { QueryProvider } from '@/providers/QueryProvider';
import { ThemeProvider } from '@/providers/ThemeProvider';

interface AppProvidersProps {
  children: ReactNode;
}

/**
 * Aggregates all global providers avoiding the "Provider Hell" in App.tsx.
 */
export function AppProviders({ children }: AppProvidersProps) {
  return (
    <QueryProvider>
      <ThemeProvider>
        {/* Add other global providers here: I18nProvider, AuthProvider */}
        {children}
      </ThemeProvider>
    </QueryProvider>
  );
}
