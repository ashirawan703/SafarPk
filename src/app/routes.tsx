import { createBrowserRouter } from 'react-router';
import { MobileTabBar } from './components/Navbar';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import SignUpPage from './pages/SignUpPage';
import PassengerDashboard from './pages/PassengerDashboard';
import RouteFinder from './pages/RouteFinder';
import LiveTracking from './pages/LiveTracking';
import DriverPanel from './pages/DriverPanel';
import AdminDashboard from './pages/AdminDashboard';
import NotificationsPage from './pages/NotificationsPage';
import ForgotPassword from './pages/ForgotPassword';

function WithTabBar({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <MobileTabBar />
    </>
  );
}

export const router = createBrowserRouter([
  { path: '/', element: <LandingPage /> },
  { path: '/login', element: <LoginPage /> },
  { path: '/signup', element: <SignUpPage /> },
  { path: '/forgot-password', element: <ForgotPassword /> },
  { path: '/dashboard', element: <WithTabBar><PassengerDashboard /></WithTabBar> },
  { path: '/routes', element: <WithTabBar><RouteFinder /></WithTabBar> },
  { path: '/tracking', element: <WithTabBar><LiveTracking /></WithTabBar> },
  { path: '/driver', element: <DriverPanel /> },
  { path: '/admin', element: <AdminDashboard /> },
  { path: '/notifications', element: <WithTabBar><NotificationsPage /></WithTabBar> },
]);