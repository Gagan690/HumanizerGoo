'use client';

import SideMenu from './SideMenu';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <div className="w-screen h-screen flex bg-white">
      {/* Side Menu */}
      <SideMenu />

      {/* Main Content Area */}
      <div className="flex-1 bg-white overflow-auto relative">
        {/* HumanizerGoo Heading - Parallel to the icon */}
        <div className="absolute top-6 left-2 flex items-center">
          <h1 className="text-2xl font-semibold text-black" style={{ fontFamily: "'Manrope', sans-serif" }}>
            HumanizerGoo
          </h1>
        </div>
        {children}
      </div>
    </div>
  );
}


