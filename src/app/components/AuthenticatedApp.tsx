import React, { useState, useEffect } from 'react';
import { UserApp } from './UserApp';
import { AgentApp } from './AgentApp';
import { AdminPanel } from './AdminPanel';
import { FloatingChatbot } from './AIChatbot';

interface AuthenticatedAppProps {
  user: any;
  onLogout: () => void;
}

const AuthenticatedApp: React.FC<AuthenticatedAppProps> = ({ user, onLogout }) => {
  const [currentUser, setCurrentUser] = useState<any>(user);
  const [accessToken, setAccessToken] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [isSessionReady, setIsSessionReady] = useState(false);

  useEffect(() => {
    // Load access token from session
    const loadSession = () => {
      // Silent - reduced logging
      // console.log('🔄 AuthenticatedApp: Loading session for user:', user);
      
      try {
        const sessionData = localStorage.getItem('sapphire_session');
        if (sessionData) {
          const session = JSON.parse(sessionData);
          // console.log('🔑 Access token loaded:', session.access_token?.substring(0, 20) + '...');
          setAccessToken(session.access_token);
          setIsSessionReady(true);
        } else {
          // console.log('⚠️ No session data found, but user is already authenticated');
          setIsSessionReady(true);
        }
        
        // Set the user from props
        // console.log('✅ Setting currentUser from props:', user);
        setCurrentUser(user);
      } catch (error) {
        console.error('❌ Failed to load session:', error);
        // Still set the user even if session load fails
        setCurrentUser(user);
      } finally {
        setLoading(false);
      }
    };

    loadSession();
  }, [user]);

  const handleLogout = () => {
    localStorage.removeItem('sapphire_session');
    localStorage.removeItem('sapphire_user');
    setCurrentUser(null);
    setAccessToken('');
    onLogout();
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-600 via-pink-600 to-purple-700">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-white border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-white text-lg">Loading...</p>
        </div>
      </div>
    );
  }

  if (!currentUser) {
    return null;
  }

  return (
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
  );
};

export default AuthenticatedApp;