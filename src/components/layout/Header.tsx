import React, { useState } from 'react';
import { Button, DropdownMenu, DropdownMenuItem, DropdownMenuSeparator, ConfirmModal } from '@/components/ui';
import { Menu, Bell, User, Settings, Sun, Moon, LogOut, UserCircle, Cog, X } from 'lucide-react';

import { useThemeContext } from '@/contexts/ThemeContext';
import { useAppStore } from '@/store/useAppStore';
import { useNavigate } from 'react-router-dom';

interface HeaderProps {
  onToggleSidebar?: () => void;
  isSidebarCollapsed?: boolean;
  onToggleMobileMenu?: () => void;
  isMobileMenuOpen?: boolean;
}

const Header: React.FC<HeaderProps> = ({ onToggleSidebar, onToggleMobileMenu, isMobileMenuOpen = false }) => {
  const { toggleTheme, isDark } = useThemeContext();
  const { currentUser, logout } = useAppStore();
  const navigate = useNavigate();
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };
  
  return (
    <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-4 lg:px-6 py-3 flex items-center justify-between transition-colors">
      {/* Left side */}
      <div className="flex items-center gap-4">
        {/* Mobile Menu Button */}
        <Button
          variant="ghost"
          size="sm"
          className="lg:hidden"
          onClick={onToggleMobileMenu}
        >
          {isMobileMenuOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </Button>
        
        {/* Desktop Sidebar Toggle */}
        <Button
          variant="ghost"
          size="sm"
          className="hidden lg:flex"
          onClick={onToggleSidebar}
        >
          <Menu className="h-5 w-5" />
        </Button>
        
        {/* Center - Title (hidden on small screens) */}
        <div className="hidden sm:block">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            Sistema de Castração
          </h2>
        </div>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-2 lg:gap-4">
        {/* Theme toggle */}
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={toggleTheme}
          className="hover:bg-gray-100 dark:hover:bg-gray-700"
          title={isDark ? 'Mudar para tema claro' : 'Mudar para tema escuro'}
        >
          {isDark ? (
            <Sun className="h-4 w-4 text-yellow-500" />
          ) : (
            <Moon className="h-4 w-4 text-gray-600" />
          )}
        </Button>
        
        {/* Notifications */}
        <Button variant="ghost" size="sm" className="relative hover:bg-gray-100 dark:hover:bg-gray-700">
          <Bell className="h-4 w-4 text-gray-600 dark:text-gray-300" />
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
            3
          </span>
        </Button>
        
        {/* Settings */}
        <Button variant="ghost" size="sm" className="hover:bg-gray-100 dark:hover:bg-gray-700">
          <Settings className="h-4 w-4 text-gray-600 dark:text-gray-300" />
        </Button>
        
        {/* User menu */}
        <DropdownMenu
          trigger={
            <Button variant="ghost" size="sm" className="flex items-center gap-2 hover:bg-gray-100 dark:hover:bg-gray-700">
              <User className="h-4 w-4 text-gray-600 dark:text-gray-300" />
              {currentUser && (
                <span className="hidden md:inline text-sm text-gray-700 dark:text-gray-200">
                  {currentUser.nome}
                </span>
              )}
            </Button>
          }
        >
          <DropdownMenuItem onClick={() => navigate('/profile')}>
            <UserCircle className="w-4 h-4 mr-2" />
            Perfil
          </DropdownMenuItem>
          
          <DropdownMenuItem onClick={() => navigate('/configuracoes')}>
            <Cog className="w-4 h-4 mr-2" />
            Configurações
          </DropdownMenuItem>
          
          <DropdownMenuSeparator />
          
          <DropdownMenuItem 
            onClick={() => setShowLogoutModal(true)}
            className="text-red-600 dark:text-red-400"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Sair
          </DropdownMenuItem>
        </DropdownMenu>
      </div>
      
      <ConfirmModal
        isOpen={showLogoutModal}
        onClose={() => setShowLogoutModal(false)}
        onConfirm={handleLogout}
        title="Confirmar Logout"
        message="Tem certeza que deseja sair do sistema?"
        confirmText="Sair"
        cancelText="Cancelar"
        variant="warning"
      />
    </header>
  );
};

export { Header };