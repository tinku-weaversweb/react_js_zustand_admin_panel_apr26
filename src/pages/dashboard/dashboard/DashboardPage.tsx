import { useTranslation } from 'react-i18next';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui';

export const DashboardPage = () => {
  const { t } = useTranslation('common');

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">{t('dashboard.title')}</h1>
      
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="dark:bg-slate-800 dark:border-slate-700">
          <CardHeader>
            <CardTitle className="dark:text-gray-100">{t('dashboard.totalUsers')}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-indigo-600 dark:text-indigo-400">10,483</p>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{t('dashboard.fromLastMonth', { percent: 12 })}</p>
          </CardContent>
        </Card>
        
        <Card className="dark:bg-slate-800 dark:border-slate-700">
          <CardHeader>
            <CardTitle className="dark:text-gray-100">{t('dashboard.activeSubscriptions')}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-indigo-600 dark:text-indigo-400">4,204</p>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{t('dashboard.fromLastMonth', { percent: 2 })}</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
