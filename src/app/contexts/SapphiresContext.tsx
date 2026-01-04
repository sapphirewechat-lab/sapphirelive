import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { projectId, publicAnonKey } from '../../lib/supabase';

interface SapphiresContextType {
  balance: number;
  loading: boolean;
  refreshBalance: () => Promise<void>;
  addSapphires: (amount: number, paymentMethod: string, paymentId: string) => Promise<boolean>;
  deductSapphires: (amount: number) => void;
}

const SapphiresContext = createContext<SapphiresContextType | undefined>(undefined);

export const useSapphires = () => {
  const context = useContext(SapphiresContext);
  if (!context) {
    throw new Error('useSapphires must be used within a SapphiresProvider');
  }
  return context;
};

interface SapphiresProviderProps {
  children: ReactNode;
  userId?: string;
}

export const SapphiresProvider: React.FC<SapphiresProviderProps> = ({ children, userId }) => {
  const [balance, setBalance] = useState(0);
  const [loading, setLoading] = useState(true);

  const refreshBalance = async () => {
    if (!userId) {
      setBalance(0);
      setLoading(false);
      return;
    }

    try {
      // Mock balance for frontend-only demo
      // In production, this would be replaced with actual Supabase call
      const mockBalance = parseInt(localStorage.getItem(`sapphires_${userId}`) || '1000');
      setBalance(mockBalance);
      setLoading(false);
      
      /* Production code (currently disabled for frontend-only demo):
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-144dce42/sapphires/${userId}`,
        {
          headers: {
            'Authorization': `Bearer ${publicAnonKey}`
          }
        }
      );

      const data = await response.json();
      if (data.success) {
        setBalance(data.balance || 0);
      }
      */
    } catch (error) {
      // Silently handle error and use mock data
      const mockBalance = parseInt(localStorage.getItem(`sapphires_${userId}`) || '1000');
      setBalance(mockBalance);
    } finally {
      setLoading(false);
    }
  };

  const addSapphires = async (amount: number, paymentMethod: string, paymentId: string): Promise<boolean> => {
    if (!userId) return false;

    try {
      // Mock implementation for frontend-only demo
      const currentBalance = parseInt(localStorage.getItem(`sapphires_${userId}`) || '1000');
      const newBalance = currentBalance + amount;
      localStorage.setItem(`sapphires_${userId}`, newBalance.toString());
      setBalance(newBalance);
      return true;
      
      /* Production code (currently disabled for frontend-only demo):
      const session = JSON.parse(localStorage.getItem('sapphire_session') || '{}');
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-144dce42/sapphires/add`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${session.access_token || publicAnonKey}`
          },
          body: JSON.stringify({ userId, amount, paymentMethod, paymentId })
        }
      );

      const data = await response.json();
      if (data.success) {
        setBalance(data.balance);
        return true;
      }
      return false;
      */
    } catch (error) {
      console.error('Error adding sapphires:', error);
      return false;
    }
  };

  const deductSapphires = (amount: number) => {
    if (!userId) return;
    
    const newBalance = Math.max(0, balance - amount);
    setBalance(newBalance);
    localStorage.setItem(`sapphires_${userId}`, newBalance.toString());
  };

  useEffect(() => {
    refreshBalance();
    // Refresh balance every 30 seconds
    const interval = setInterval(refreshBalance, 30000);
    return () => clearInterval(interval);
  }, [userId]);

  return (
    <SapphiresContext.Provider
      value={{
        balance,
        loading,
        refreshBalance,
        addSapphires,
        deductSapphires
      }}
    >
      {children}
    </SapphiresContext.Provider>
  );
};