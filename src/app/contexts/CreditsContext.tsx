import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { toast } from 'sonner';

interface CreditsContextType {
  sapphires: number;
  deductSapphires: (amount: number) => boolean;
  addSapphires: (amount: number) => void;
  showLowSapphireAlert: boolean;
  setShowLowSapphireAlert: (show: boolean) => void;
  // Legacy support for backwards compatibility
  credits: number;
  deductCredits: (amount: number) => boolean;
  addCredits: (amount: number) => void;
  // Old diamond references for backward compatibility
  diamonds: number;
  deductDiamonds: (amount: number) => boolean;
  addDiamonds: (amount: number) => void;
}

const CreditsContext = createContext<CreditsContextType | undefined>(undefined);

export function CreditsProvider({ children }: { children: ReactNode }) {
  const [sapphires, setSapphires] = useState(450);
  const [showLowSapphireAlert, setShowLowSapphireAlert] = useState(false);
  const LOW_SAPPHIRE_THRESHOLD = 50;

  useEffect(() => {
    if (sapphires <= LOW_SAPPHIRE_THRESHOLD && sapphires > 0) {
      setShowLowSapphireAlert(true);
    } else {
      setShowLowSapphireAlert(false);
    }
  }, [sapphires]);

  const deductSapphires = (amount: number): boolean => {
    if (sapphires < amount) {
      toast.error('Insufficient sapphires! Please recharge to continue.');
      setShowLowSapphireAlert(true);
      return false;
    }
    setSapphires((prev) => prev - amount);
    return true;
  };

  const addSapphires = (amount: number) => {
    setSapphires((prev) => prev + amount);
    toast.success(`Added ${amount} sapphires to your account! 💎`);
  };

  return (
    <CreditsContext.Provider
      value={{
        sapphires,
        deductSapphires,
        addSapphires,
        showLowSapphireAlert,
        setShowLowSapphireAlert,
        // Legacy support
        credits: sapphires,
        deductCredits: deductSapphires,
        addCredits: addSapphires,
        // Old diamond references for backward compatibility
        diamonds: sapphires,
        deductDiamonds: deductSapphires,
        addDiamonds: addSapphires,
      }}
    >
      {children}
    </CreditsContext.Provider>
  );
}

export function useCredits() {
  const context = useContext(CreditsContext);
  if (!context) {
    throw new Error('useCredits must be used within a CreditsProvider');
  }
  return context;
}