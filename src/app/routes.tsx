import { createBrowserRouter } from 'react-router';
import { Root } from './components/Root';
import { Dashboard } from './pages/Dashboard';
import { Activities } from './pages/Activities';
import { Challenges } from './pages/Challenges';
import { Leaderboard } from './pages/Leaderboard';
import { Profile } from './pages/Profile';
import { Landing } from './pages/Landing';
import { Auth } from './pages/Auth';
import { AdminDashboard } from './pages/admin/AdminDashboard';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Landing />,
  },
  {
    path: '/login',
    element: <Auth />,
  },
  {
    path: '/signup',
    element: <Auth />,
  },
  {
    path: '/admin',
    element: <AdminDashboard />,
  },
  {
    path: '/app',
    Component: Root,
    children: [
      { index: true, Component: Dashboard },
      { path: 'activities', Component: Activities },
      { path: 'challenges', Component: Challenges },
      { path: 'leaderboard', Component: Leaderboard },
      { path: 'profile', Component: Profile },
    ],
  },
]);