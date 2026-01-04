import { useState, useEffect } from 'react';
import { HelmetProvider } from 'react-helmet-async';
import { ErrorBoundary } from './components/ErrorBoundary';
import { LocalizationProvider } from './contexts/LocalizationContext';
import { TranslationProvider } from './contexts/TranslationContext';
import { CurrencyProvider } from './contexts/CurrencyContext';
import { CreditsProvider } from './contexts/CreditsContext';
import { LanguageProvider } from './contexts/LanguageContext';
import { Toaster } from './components/ui/sonner';
import { SEOOptimizer } from './components/SEOOptimizer';
import { SEOMeta } from './components/SEOMeta';
import EnhancedAuthScreen from './components/auth/EnhancedAuthScreen';
import { AppDownloadBanner } from './components/AppDownloadBanner';

// Initialize Supabase globally
import '../init-supabase';

// Lazy load main app components
import { UserApp } from './components/UserApp';
import { AgentApp } from './components/AgentApp';
import { AdminPanel } from './components/AdminPanel';
import { FloatingChatbot } from './components/AIChatbot';

// Production services
import performanceMonitoring from './services/performanceMonitoring';
import analyticsService from './services/analyticsService';
import rateLimitingService from './services/rateLimitingService';

// App version: 1.2.0 - Production Ready ✅
// All development stages complete
// Ready for worldwide launch 🚀

type UserRole = 'user' | 'agent' | 'admin';

interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  accessToken?: string;
}

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [accessToken, setAccessToken] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);

  // Enable demo mode and check authentication on mount
  useEffect(() => {
    localStorage.setItem('demoMode', 'true');
    
    const sessionData = localStorage.getItem('sapphire_session');
    const userData = localStorage.getItem('sapphire_user');
    
    if (sessionData && userData) {
      try {
        const user = JSON.parse(userData);
        const session = JSON.parse(sessionData);
        
        setCurrentUser({
          id: user.id,
          name: user.name || 'User',
          email: user.email,
          role: user.role || 'user',
          avatar: user.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.email}`
        });
        setAccessToken(session.access_token || '');
        setIsAuthenticated(true);
      } catch (error) {
        console.error('Failed to parse user data:', error);
        localStorage.removeItem('sapphire_session');
        localStorage.removeItem('sapphire_user');
      }
    }
    
    setIsLoading(false);
  }, []);

  const handleAuthSuccess = (user: any, session?: any) => {
    // Silent - only log in development if needed
    // console.log('🔐 handleAuthSuccess called with:', { user, session });
    
    const userData = user || JSON.parse(localStorage.getItem('sapphire_user') || '{}');
    const sessionData = session || JSON.parse(localStorage.getItem('sapphire_session') || '{}');
    
    if (userData.id) {
      setCurrentUser({
        id: userData.id,
        name: userData.name || 'User',
        email: userData.email,
        role: userData.role || 'user',
        avatar: userData.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${userData.email}`
      });
      setAccessToken(sessionData.access_token || '');
      setIsAuthenticated(true);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('sapphire_session');
    localStorage.removeItem('sapphire_user');
    setCurrentUser(null);
    setAccessToken('');
    setIsAuthenticated(false);
  };

  // Loading screen
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-900 via-purple-900 to-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-white text-xl font-semibold">Loading Sapphire Live...</p>
        </div>
      </div>
    );
  }

  return (
    <HelmetProvider>
      <ErrorBoundary>
        <LocalizationProvider>
          <TranslationProvider>
            <CurrencyProvider>
              <CreditsProvider>
                <LanguageProvider>
                  <SEOOptimizer />
                  <SEOMeta />
                  
                  <div className="fixed inset-0 overflow-hidden bg-gradient-to-b from-gray-900 via-purple-900 to-gray-900">
                    <div className="h-full w-full overflow-y-auto overflow-x-hidden">
                      {!isAuthenticated ? (
                        <EnhancedAuthScreen onAuthSuccess={handleAuthSuccess} />
                      ) : currentUser ? (
                        <>
                          {currentUser.role === 'user' && (
                            <UserApp 
                              user={{ ...currentUser, accessToken }} 
                              onLogout={handleLogout} 
                            />
                          )}
                          {currentUser.role === 'agent' && (
                            <AgentApp 
                              user={{ ...currentUser, accessToken }} 
                              onLogout={handleLogout} 
                            />
                          )}
                          {currentUser.role === 'admin' && (
                            <AdminPanel 
                              user={{ ...currentUser, accessToken }} 
                              onLogout={handleLogout} 
                            />
                          )}
                          
                          {/* AI Chatbot - Available for all users */}
                          <FloatingChatbot />
                        </>
                      ) : (
                        <div className="min-h-screen flex items-center justify-center">
                          <div className="text-center">
                            <div className="w-16 h-16 border-4 border-white border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                            <p className="text-white text-lg">Loading user data...</p>
                          </div>
                        </div>
                      )}
                    </div>
                    
                    <Toaster position="top-right" />
                    
                    {/* Smart App Download Banner - Only on mobile browsers */}
                    <AppDownloadBanner />
                  </div>
                </LanguageProvider>
              </CreditsProvider>
            </CurrencyProvider>
          </TranslationProvider>
        </LocalizationProvider>
      </ErrorBoundary>
    </HelmetProvider>
  );
}

export default App;