import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAppStore } from './store/useAppStore';
import { authService } from './services/supabase';

// Pages
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Signup from './pages/Signup';
import NotFound from './pages/NotFound';

// Components
import Header from './components/Header';
import Sidebar from './components/Sidebar';

const App: React.FC = () => {
  const { user, setUser, setIsAuthenticated, setIsLoading } = useAppStore();

  useEffect(() => {
    const checkAuth = async () => {
      setIsLoading(true);
      try {
        const { user: authUser } = await authService.getCurrentUser();
        if (authUser) {
          setUser({
            id: authUser.id,
            email: authUser.email || '',
            username: authUser.user_metadata?.username || 'User',
            avatar_url: authUser.user_metadata?.avatar_url,
            credits: 1000, // Default welcome credits
            created_at: authUser.created_at || new Date().toISOString(),
            updated_at: new Date().toISOString(),
          });
          setIsAuthenticated(true);
        }
      } catch (error) {
        console.error('Auth check failed:', error);
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, [setUser, setIsAuthenticated, setIsLoading]);

  return (
    <Router>
      <Routes>
        {/* Auth Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Protected Routes */}
        {user ? (
          <Route
            path="/*"
            element={
              <div className="flex h-screen bg-dark-950">
                <Sidebar />
                <div className="flex-1 flex flex-col overflow-hidden">
                  <Header />
                  <main className="flex-1 overflow-auto">
                    <Routes>
                      <Route path="/" element={<Dashboard />} />
                      <Route path="*" element={<NotFound />} />
                    </Routes>
                  </main>
                </div>
              </div>
            }
          />
        ) : (
          <Route path="*" element={<Navigate to="/login" replace />} />
        )}
      </Routes>
    </Router>
  );
};

export default App;
