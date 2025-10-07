import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';

// Lazy load components for better performance
const Login = lazy(() => import('./pages/auth/Login'));
const Register = lazy(() => import('./pages/auth/Register'));
const Index = lazy(() => import('./pages/Index'));
const Dashboard = lazy(() => import('./pages/Dashboard'));

import { Toaster } from '@/components/ui/sonner';
import { AuthProvider } from '@/contexts/auth'; 
import { ThemeProvider } from '@/contexts/ThemeContext';
import { ErrorBoundary } from '@/components/ErrorBoundary';

// Performance loading component
const LoadingScreen = () => (
  <div className="flex items-center justify-center min-h-screen">
    <div className="loading-skeleton w-8 h-8 rounded-full animate-spin border-2 border-primary border-t-transparent"></div>
  </div>
);

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <ErrorBoundary>
          <BrowserRouter>
            <div className="app-container instant-response gpu-accelerated mobile-full-height">
              <Suspense fallback={<LoadingScreen />}>
                <Routes>
                  <Route path="/" element={<Index />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/register" element={<Register />} />
                  <Route path="/dashboard" element={<Dashboard />} />
                  <Route path="*" element={<Index />} />
                </Routes>
              </Suspense>
              <Toaster richColors />
            </div>
          </BrowserRouter>
        </ErrorBoundary>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;