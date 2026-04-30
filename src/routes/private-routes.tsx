import { Navigate } from 'react-router-dom';
import { AuthGuard } from '@/features/auth';
import { AdminLayout } from '@/layouts/AdminLayout';
import { DashboardPage } from '@/pages';
import { ROUTES } from '@/config/routes';

export const privateRoutes = [
  {
    element: <AuthGuard />,
    children: [
      {
        path: '/',
        element: <AdminLayout />,
        children: [
          { path: ROUTES.PRIVATE.DASHBOARD, element: <DashboardPage /> },
          { path: '*', element: <Navigate to={ROUTES.PRIVATE.DASHBOARD} /> },
        ],
      },
    ],
  },
];
