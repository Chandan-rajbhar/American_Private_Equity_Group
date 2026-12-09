import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { AppProvider } from './context/AppContext';
import { MobileShell } from './components/MobileShell';
import { AppRouter } from './navigation/AppRouter';

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppProvider>
          <MobileShell>
            <AppRouter />
          </MobileShell>
        </AppProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
