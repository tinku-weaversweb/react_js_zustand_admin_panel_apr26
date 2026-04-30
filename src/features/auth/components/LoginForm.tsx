import { useForm as useRHForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { useLoginMutation } from '../api/login';
import { loginSchema, LoginFormData } from '../schemas/login.schema';
import { Button, Input } from '@/components/ui';
import { ROUTES } from '@/config/routes';

export const LoginForm = () => {
  const { t } = useTranslation('auth');
  const navigate = useNavigate();
  const { mutate: login, isPending, error } = useLoginMutation();
  const { register, handleSubmit, formState: { errors } } = useRHForm<LoginFormData>({
    resolver: zodResolver(loginSchema)
  });

  const onSubmit = (data: LoginFormData) => {
    login(data, {
      onSuccess: () => {
        navigate(ROUTES.PRIVATE.DASHBOARD);
      }
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {error && <div className="p-3 text-sm text-red-500 bg-red-50 rounded-md">{t('loginFailed')}</div>}
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">{t('email')}</label>
        <Input 
          type="email" 
          {...register('email')} 
          error={!!errors.email} 
          placeholder={t('emailPlaceholder')} 
        />
        {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">{t('password')}</label>
        <Input 
          type="password" 
          {...register('password')} 
          error={!!errors.password} 
          placeholder={t('passwordPlaceholder')} 
        />
        {errors.password && <p className="mt-1 text-sm text-red-500">{errors.password.message}</p>}
      </div>

      <Button type="submit" disabled={isPending} className="w-full">
        {isPending ? t('loggingIn') : t('login')}
      </Button>
    </form>
  );
};
