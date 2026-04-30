import { useTranslation } from 'react-i18next';
import { LoginForm } from '@/features/auth';

export const LoginPage = () => {
  const { t } = useTranslation('auth');

  return (
    <>
      <div className="text-center mb-8">
        <h2 className="text-3xl font-extrabold text-gray-900">{t('title')}</h2>
        <p className="mt-2 text-sm text-gray-600">
          {t('or')} <a href="#" className="font-medium text-indigo-600 hover:text-indigo-500">{t('startTrial')}</a>
        </p>
      </div>
      <LoginForm />
    </>
  );
};
