import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from '@/components/layout';
import { Dashboard, Animals, Owners, Appointments, Consultations } from '@/pages';
import Users from '@/pages/Users';
import Analytics from '@/pages/Analytics';
import Configuracoes from '@/pages/Configuracoes';
import LandingPage from '@/pages/LandingPage';
import { useAppStore } from '@/store/useAppStore';

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated } = useAppStore();
  
  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }
  
  return <>{children}</>;
};

const AppRouter: React.FC = () => {
  const { isAuthenticated } = useAppStore();
  
  return (
    <BrowserRouter>
      <Routes>
        {/* Rota pública - Landing Page */}
        <Route 
          path="/" 
          element={
            isAuthenticated ? 
            <Navigate to="/dashboard" replace /> : 
            <LandingPage />
          } 
        />
        
        {/* Rotas protegidas */}
        <Route 
          path="/dashboard" 
          element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Dashboard />} />
        </Route>
        
        <Route 
          path="/animals" 
          element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Animals />} />
        </Route>
        
        <Route 
          path="/owners" 
          element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Owners />} />
        </Route>
        
        <Route 
          path="/appointments" 
          element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Appointments />} />
        </Route>
        
        <Route 
          path="/consultations" 
          element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Consultations />} />
        </Route>
        
        <Route 
          path="/users" 
          element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Users />} />
        </Route>
        
        <Route 
          path="/analytics" 
          element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Analytics />} />
        </Route>
        
        <Route 
          path="/configuracoes" 
          element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Configuracoes />} />
        </Route>
        
        {/* Rota catch-all */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRouter;