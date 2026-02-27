import React, { useState } from 'react';
import { createRouter, createRoute, createRootRoute, RouterProvider } from '@tanstack/react-router';
import Layout from './components/Layout';
import DashboardPage from './pages/DashboardPage';
import VehiclesPage from './pages/VehiclesPage';
import EntryPage from './pages/EntryPage';
import MarketPage from './pages/MarketPage';
import SplashScreen from './components/SplashScreen';

// Root route with Layout
const rootRoute = createRootRoute({
  component: Layout,
});

// Child routes
const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: DashboardPage,
});

const vehiclesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/vehicles',
  component: VehiclesPage,
});

const entryRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/entry',
  component: EntryPage,
});

const marketRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/market',
  component: MarketPage,
});

const routeTree = rootRoute.addChildren([dashboardRoute, vehiclesRoute, entryRoute, marketRoute]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

const App: React.FC = () => {
  const [showSplash, setShowSplash] = useState<boolean>(() => {
    // Only show splash once per session
    if (typeof sessionStorage !== 'undefined') {
      return !sessionStorage.getItem('splashShown');
    }
    return true;
  });

  const handleSplashDismiss = () => {
    sessionStorage.setItem('splashShown', '1');
    setShowSplash(false);
  };

  return (
    <>
      <RouterProvider router={router} />
      {showSplash && <SplashScreen onDismiss={handleSplashDismiss} />}
    </>
  );
};

export default App;
