import React from 'react';
import { Outlet } from '@tanstack/react-router';
import Header from './Header';
import BottomNav from './BottomNav';
import PermissionManager from './PermissionManager';

const Layout: React.FC = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col max-w-[430px] mx-auto relative">
      <Header />
      <PermissionManager />
      <main className="flex-1 overflow-y-auto pb-[80px]">
        <Outlet />
      </main>
      <BottomNav />
    </div>
  );
};

export default Layout;
