import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Header } from './Header';
import { Sidebar } from './Sidebar';
import { ThemeProvider } from '@/contexts/ThemeContext';
import { cn } from '@/lib/utils';

const Layout: React.FC = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <ThemeProvider>
      <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
        <Sidebar 
          isCollapsed={sidebarCollapsed} 
          onToggle={toggleSidebar}
          isMobileOpen={mobileMenuOpen}
          onMobileClose={closeMobileMenu}
        />
        <div className="flex-1 flex flex-col overflow-hidden">
          <Header 
            onToggleSidebar={toggleSidebar}
            onToggleMobileMenu={toggleMobileMenu}
            isMobileMenuOpen={mobileMenuOpen}
          />
          <main className={cn(
            'flex-1 overflow-auto p-4 lg:p-6 transition-all duration-300',
            sidebarCollapsed ? 'ml-0' : 'ml-0'
          )}>
            <Outlet />
          </main>
        </div>
      </div>
    </ThemeProvider>
  );
};

export { Layout };