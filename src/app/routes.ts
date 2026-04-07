import { createBrowserRouter } from 'react-router';
import Root from './Root';
import { AuthLogin } from './pages/AuthLogin';
import { VerifyEmail } from './pages/VerifyEmail';
import { AuthCallback } from './pages/AuthCallback';
import { Splash } from './pages/Splash';
import { Home } from './pages/Home';
import { Schedule } from './pages/Schedule';
import { AddSchedule } from './pages/AddSchedule';
import { Settings } from './pages/Settings';
import { Analytics } from './pages/Analytics';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: AuthLogin,
  },
  {
    path: '/verify-email',
    Component: VerifyEmail,
  },
  {
    path: '/auth/callback',
    Component: AuthCallback,
  },
  {
    path: '/splash',
    Component: Splash,
  },
  {
    path: '/home',
    Component: Root,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: 'schedule',
        Component: Schedule,
      },
      {
        path: 'add',
        Component: AddSchedule,
      },
      {
        path: 'analytics',
        Component: Analytics,
      },
      {
        path: 'settings',
        Component: Settings,
      },
    ],
  },
]);