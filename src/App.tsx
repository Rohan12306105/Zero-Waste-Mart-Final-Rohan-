import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import Index from './pages/Index';
import Team from './pages/Team';
import AuthCallback from './pages/auth/AuthCallback';
import Dashboard from './pages/Dashboard';
import NotFound from './pages/NotFound';
import Profile from './pages/Profile';
import Settings from './pages/settings/Settings';
import AdminPanel from './pages/AdminPanel';
import AuthLayout from './components/layouts/AuthLayout';
import DashboardLayout from './components/layouts/DashboardLayout';
import Marketplace from './pages/marketplace/Marketplace';
import PrivateRoute from './components/auth/PrivateRoute';
import SellerRoute from './components/auth/SellerRoute';
import AdminRoute from './components/auth/AdminRoute';
import SellerDashboard from './pages/seller/Dashboard';
import SellerProfile from './pages/seller/Profile';
import SellerProducts from './pages/seller/Products';
import SellerOrders from './pages/seller/Orders';
import SellerAnalytics from './pages/seller/Analytics';
import AddItem from './pages/items/AddItem';
import Cart from './pages/cart/Cart';
import MyOrders from './pages/orders/MyOrders';
import AdvancedFeatures from './pages/services/AdvancedFeatures';
import { Toaster } from '@/components/ui/sonner';
import { AuthProvider, useAuth } from '@/contexts/auth'; 
import { ZeroBotProvider } from '@/contexts/ZeroBotContext';
import { ThemeProvider } from '@/contexts/ThemeContext';
import { PerformanceProvider } from '@/components/performance/PerformanceProvider';
import { LazyZeroBot } from '@/components/LazyZeroBot';
import { ErrorBoundary } from '@/components/ErrorBoundary';

function AppRoutes() {
  const { currentUser } = useAuth();

  return (
    <ErrorBoundary>
      <div className="app-container instant-response gpu-accelerated mobile-full-height">
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/team" element={<Team />} />
          <Route element={<AuthLayout />}>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Route>
          <Route path="/auth/callback" element={<AuthCallback />} />
          <Route path="/Team" element={<Team.tsx />} /> {/* 👈 ADD THIS LINE */}

          <Route element={<PrivateRoute />}>
            <Route element={<DashboardLayout />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/marketplace" element={<Marketplace />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/orders" element={<MyOrders />} />
              <Route path="/advanced-features" element={<AdvancedFeatures />} />

              <Route element={<SellerRoute />}>
                <Route path="/seller/dashboard" element={<SellerDashboard />} />
                <Route path="/seller/profile" element={<SellerProfile />} />
                <Route path="/seller/products" element={<SellerProducts />} />
                <Route path="/seller/orders" element={<SellerOrders />} />
                <Route path="/seller/analytics" element={<SellerAnalytics />} />
                <Route path="/items/add" element={<AddItem />} />
              </Route>

              <Route element={<AdminRoute />}>
                <Route path="/admin/panel" element={<AdminPanel />} />
              </Route>
            </Route>
          </Route>

          <Route path="*" element={<NotFound />} />
        </Routes>
        
        {/* Optimized ZeroBot - Lazy loaded for better performance */}
        <LazyZeroBot currentUser={currentUser} />
        <Toaster richColors />
      </div>
    </ErrorBoundary>
  );
}

function App() {
  return (
    <ThemeProvider>
      <PerformanceProvider>
        <AuthProvider>
          <ZeroBotProvider>
            <BrowserRouter>
              <AppRoutes />
            </BrowserRouter>
          </ZeroBotProvider>
        </AuthProvider>
      </PerformanceProvider>
    </ThemeProvider>
  );
}

export default App;
