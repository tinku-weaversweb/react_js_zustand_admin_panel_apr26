import { Navigate } from 'react-router-dom';
import { AuthLayout } from '@/layouts/AuthLayout';
import { PublicLayout } from '@/layouts/PublicLayout';
import { LoginPage } from '@/pages';
import { ROUTES } from '@/config/routes';

export const publicRoutes = [
  {
    path: '/',
    element: <PublicLayout />,
    children: [
      { path: '/', element: <Navigate to={ROUTES.PUBLIC.LOGIN} /> },
    ],
  },
  {
    element: <AuthLayout />,
    children: [
      { path: ROUTES.PUBLIC.LOGIN, element: <LoginPage /> },
    ],
  },
];
