import { lazy, Suspense } from 'react';
import type { RouteObject } from 'react-router-dom';

const Example = lazy(() => import('./pages/Example'));

const routes: RouteObject[] = [
  {
    path: '/',
    element: (
      <Suspense fallback={<div>Loading...</div>}>
        <Example />
      </Suspense>
    ),
  },
];

export default routes;
