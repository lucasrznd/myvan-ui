import { lazy, Suspense } from 'react';
import { Outlet, type RouteObject } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';

const Example = lazy(() => import('./pages/Example'));
const Vehicles = lazy(() => import('./pages/Vehicles'));

const routes: RouteObject[] = [
  {
    element: (
      <MainLayout>
        <Outlet />
      </MainLayout>
    ),
    children: [
      {
        path: '/',
        element: (
          <Suspense fallback={<div>Loading...</div>}>
            <Example />
          </Suspense>
        ),
      },
      {
        path: '/vehicles',
        element: (
          <Suspense fallback={<div>Loading...</div>}>
            <Vehicles />
          </Suspense>
        ),
      },
    ],
  },
];

export default routes;
