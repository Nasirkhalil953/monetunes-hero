import type { RouteRecord } from 'vite-react-ssg';
import { Layout } from './Layout';
import HomePage from './pages/HomePage';
import PricingPage from './pages/PricingPage';

export const routes: RouteRecord[] = [
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'pricing', element: <PricingPage /> },
    ],
  },
];
