import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { Toaster } from 'react-hot-toast';

import { useAuthStore } from './store/authStore';
import { useCartStore } from './store/cartStore';

import MainLayout from './layouts/MainLayout';
import AuthLayout from './layouts/AuthLayout';
import ProtectedRoute from './components/common/ProtectedRoute';
import OwnerRoute from './components/common/OwnerRoute';

import HomePage from './pages/HomePage';
import MenuPage from './pages/MenuPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import DashboardPage from './pages/DashboardPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import OwnerDashboardPage from './pages/OwnerDashboardPage';
import NotFoundPage from './pages/NotFoundPage';
import ErrorBoundary from './components/common/ErrorBoundary';

const theme = createTheme({
  palette: {
    primary: { main: '#E8547A', light: '#FFF0F4', dark: '#C43360' },
    secondary: { main: '#4A2C2A' },
    background: { default: '#FFFFFF', paper: '#FAF8F6' },
    text: { primary: '#1A1A1A', secondary: '#8A8A8A' },
  },
  typography: {
    fontFamily: "'DM Sans', sans-serif",
    h1: { fontFamily: "'Cormorant Garamond', serif" },
    h2: { fontFamily: "'Cormorant Garamond', serif" },
    h3: { fontFamily: "'Cormorant Garamond', serif" },
    h4: { fontFamily: "'Cormorant Garamond', serif" },
    h5: { fontFamily: "'Cormorant Garamond', serif" },
    h6: { fontFamily: "'Cormorant Garamond', serif" },
  },
  shape: { borderRadius: 12 },
  components: {
    MuiButton: {
      styleOverrides: {
        root: { textTransform: 'none', fontWeight: 600, borderRadius: '50px', padding: '10px 24px' },
        containedPrimary: {
          background: 'linear-gradient(135deg, #E8547A 0%, #C43360 100%)',
          boxShadow: '0 4px 15px rgba(232,84,122,0.3)',
          '&:hover': { boxShadow: '0 6px 20px rgba(232,84,122,0.4)', transform: 'translateY(-1px)' },
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: '12px',
            '&:hover fieldset': { borderColor: '#E8547A' },
            '&.Mui-focused fieldset': { borderColor: '#E8547A' },
          },
          '& .MuiInputLabel-root.Mui-focused': { color: '#E8547A' },
        },
      },
    },
    MuiSelect: {
      styleOverrides: {
        root: { '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: '#E8547A' } },
      },
    },
    MuiCard: {
      styleOverrides: { root: { borderRadius: '16px', boxShadow: '0 2px 20px rgba(0,0,0,0.06)' } },
    },
    MuiChip: {
      styleOverrides: { root: { fontFamily: "'DM Sans', sans-serif" } },
    },
  },
});

export default function App() {
  const { initAuth, isAuthenticated } = useAuthStore();
  const { fetchCart } = useCartStore();

  useEffect(() => { initAuth(); }, [initAuth]);
  useEffect(() => { if (isAuthenticated) fetchCart(); }, [isAuthenticated, fetchCart]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Toaster
        position="top-right"
        toastOptions={{
          style: { borderRadius: '12px', fontFamily: "'DM Sans', sans-serif", fontSize: '14px' },
          success: { iconTheme: { primary: '#E8547A', secondary: '#fff' } },
        }}
      />
      <BrowserRouter>
        <ErrorBoundary>
        <Routes>
          {/* Auth pages — no navbar/footer */}
          <Route element={<AuthLayout />}>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          </Route>

          {/* Owner portal — standalone full-screen layout */}
          <Route path="/owner" element={<OwnerRoute><OwnerDashboardPage /></OwnerRoute>} />

          {/* Customer storefront — navbar + footer */}
          <Route element={<MainLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/menu" element={<MenuPage />} />
            <Route path="/products/:id" element={<ProductDetailPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/checkout" element={<ProtectedRoute><CheckoutPage /></ProtectedRoute>} />
            <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
          </Route>

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
        </ErrorBoundary>
      </BrowserRouter>
    </ThemeProvider>
  );
}
