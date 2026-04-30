import { createBrowserRouter } from 'react-router-dom';
import { publicRoutes } from './public-routes';
import { privateRoutes } from './private-routes';
import { NotFoundPage } from '@/pages';

export const router = createBrowserRouter([
  ...publicRoutes,
  ...privateRoutes,
  {
    path: '*',
    element: <NotFoundPage />,
  },
]);
