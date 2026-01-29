import { lazy } from 'react';
import type { RouteObject } from 'react-router-dom';

const Example = lazy(() => import('./pages/Example'));

const routes: RouteObject[] = [
  {
    path: '/',
    element: <Example />,
  },
];

export default routes;
