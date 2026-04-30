import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui';
import { useNavigate } from 'react-router-dom';

export const NotFoundPage = () => {
  const navigate = useNavigate();
  const { t } = useTranslation('common');
  
  return (
    <div className="flex h-screen flex-col items-center justify-center bg-gray-50">
      <h1 className="text-9xl font-extrabold text-indigo-600">{t('notFound.title')}</h1>
      <h2 className="mt-4 text-3xl font-bold text-gray-900">{t('notFound.subtitle')}</h2>
      <p className="mt-2 text-gray-500">{t('notFound.description')}</p>
      <Button className="mt-8" onClick={() => navigate('/')}>
        {t('notFound.backHome')}
      </Button>
    </div>
  );
};
