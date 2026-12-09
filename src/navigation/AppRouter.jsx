import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { SplashPage } from '../pages/SplashPage';
import { GetStartedPage } from '../pages/GetStartedPage';
import { LoginPage } from '../pages/LoginPage';
import { RegisterPage } from '../pages/RegisterPage';
import { ForgotPasswordPage } from '../pages/ForgotPasswordPage';
import { MainLayout } from '../layouts/MainLayout';
import { HomePage } from '../pages/HomePage';
import { StrategyPage } from '../pages/StrategyPage';
import { InvestorPage } from '../pages/InvestorPage';
import { UpdatesPage } from '../pages/UpdatesPage';
import { ContactPage } from '../pages/ContactPage';
import { ProfilePage } from '../pages/ProfilePage';
import { useAuth } from '../context/AuthContext';

function ProtectedAppRoute({ children }) {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) {
    return <Navigate to="/get-started" replace />;
  }
  return children;
}

export function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<SplashPage />} />
      <Route path="/get-started" element={<GetStartedPage />} />
      <Route path="/auth/login" element={<LoginPage />} />
      <Route path="/auth/register" element={<RegisterPage />} />
      <Route path="/auth/forgot-password" element={<ForgotPasswordPage />} />

      <Route
        path="/app"
        element={
          <ProtectedAppRoute>
            <MainLayout />
          </ProtectedAppRoute>
        }
      >
        <Route index element={<Navigate to="/app/home" replace />} />
        <Route path="home" element={<HomePage />} />
        <Route path="strategy" element={<StrategyPage />} />
        <Route path="investor" element={<InvestorPage />} />
        <Route path="updates" element={<UpdatesPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="profile" element={<ProfilePage />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
