import { createContext, useContext, useState, ReactNode } from 'react';
import { CallConnectionDialog, CallStatus, CallType } from '../components/CallConnectionDialog';
import { toast } from 'sonner';

interface CallParticipant {
  id: string;
  name: string;
  avatar?: string;
}

interface CallContextType {
  initiateCall: (recipient: CallParticipant, callType: CallType) => void;
  receiveCall: (caller: CallParticipant, callType: CallType) => void;
  acceptCall: () => void;
  rejectCall: () => void;
  cancelCall: () => void;
  endCall: () => void;
  markAsBusy: () => void;
  markAsMissed: () => void;
  currentCall: {
    status: CallStatus;
    caller?: CallParticipant;
    recipient?: CallParticipant;
    callType?: CallType;
  } | null;
}

const CallContext = createContext<CallContextType | undefined>(undefined);

export function CallProvider({ children, isInfluencer = false }: { children: ReactNode; isInfluencer?: boolean }) {
  const [currentCall, setCurrentCall] = useState<{
    status: CallStatus;
    caller?: CallParticipant;
    recipient?: CallParticipant;
    callType?: CallType;
  } | null>(null);

  const initiateCall = (recipient: CallParticipant, callType: CallType = 'video') => {
    // Simulate random busy/available status (70% available, 30% busy)
    const isBusy = Math.random() > 0.7;

    if (isBusy) {
      setCurrentCall({
        status: 'busy',
        recipient,
        callType
      });
      
      // Auto close busy dialog after 5 seconds
      setTimeout(() => {
        if (currentCall?.status === 'busy') {
          setCurrentCall(null);
        }
      }, 5000);
      return;
    }

    setCurrentCall({
      status: 'calling',
      recipient,
      callType
    });

    // Simulate call timeout after 30 seconds
    setTimeout(() => {
      if (currentCall?.status === 'calling') {
        setCurrentCall({
          status: 'missed',
          recipient,
          callType
        });
        
        // Auto close missed dialog after 3 seconds
        setTimeout(() => {
          setCurrentCall(null);
        }, 3000);
      }
    }, 30000);

    // For demo: Simulate incoming call on influencer side after 2 seconds
    if (!isInfluencer) {
      setTimeout(() => {
        // This would normally be triggered on the influencer's device via websocket
        console.log('Influencer would receive incoming call notification');
      }, 2000);
    }
  };

  const receiveCall = (caller: CallParticipant, callType: CallType = 'video') => {
    setCurrentCall({
      status: 'incoming',
      caller,
      callType
    });

    // Auto-reject after 30 seconds if not answered
    setTimeout(() => {
      if (currentCall?.status === 'incoming') {
        markAsMissed();
      }
    }, 30000);
  };

  const acceptCall = () => {
    if (!currentCall) return;

    toast.success('Call connected!', {
      description: 'Starting video call...',
      icon: '📞'
    });

    // Close dialog and actually start the call
    setCurrentCall(null);
    
    // TODO: Trigger actual call interface
    // This would be handled by the parent component (UserApp/AgentApp)
  };

  const rejectCall = () => {
    if (!currentCall) return;

    toast.info('Call rejected', {
      description: 'You can message them instead',
      icon: '📵'
    });

    setCurrentCall({
      ...currentCall,
      status: 'rejected'
    });

    // Auto close rejected dialog after 3 seconds
    setTimeout(() => {
      setCurrentCall(null);
    }, 3000);
  };

  const cancelCall = () => {
    if (!currentCall) return;

    toast.info('Call cancelled');
    setCurrentCall(null);
  };

  const endCall = () => {
    setCurrentCall(null);
  };

  const markAsBusy = () => {
    if (!currentCall) return;

    setCurrentCall({
      ...currentCall,
      status: 'busy'
    });

    // Auto close busy dialog after 5 seconds
    setTimeout(() => {
      setCurrentCall(null);
    }, 5000);
  };

  const markAsMissed = () => {
    if (!currentCall) return;

    setCurrentCall({
      ...currentCall,
      status: 'missed'
    });

    toast.info('Missed call', {
      description: `From ${currentCall.caller?.name || currentCall.recipient?.name}`,
      icon: '📞'
    });

    // Auto close missed dialog after 3 seconds
    setTimeout(() => {
      setCurrentCall(null);
    }, 3000);
  };

  const handleMessage = () => {
    const name = currentCall?.caller?.name || currentCall?.recipient?.name;
    toast.success(`Opening chat with ${name}...`, {
      icon: '💬'
    });
    setCurrentCall(null);
    // TODO: Navigate to messages
  };

  const handleCallback = () => {
    if (!currentCall) return;

    const recipient = currentCall.caller || currentCall.recipient;
    if (recipient) {
      toast.success('Callback requested', {
        description: `${recipient.name} will be notified`,
        icon: '🔔'
      });
    }
    setCurrentCall(null);
  };

  return (
    <CallContext.Provider
      value={{
        initiateCall,
        receiveCall,
        acceptCall,
        rejectCall,
        cancelCall,
        endCall,
        markAsBusy,
        markAsMissed,
        currentCall
      }}
    >
      {children}
      
      {/* Call Connection Dialog */}
      {currentCall && (
        <CallConnectionDialog
          status={currentCall.status}
          callType={currentCall.callType || 'video'}
          caller={currentCall.caller}
          recipient={currentCall.recipient}
          onAccept={acceptCall}
          onReject={rejectCall}
          onCancel={cancelCall}
          onMessage={handleMessage}
          onCallback={handleCallback}
          isInfluencer={isInfluencer}
        />
      )}
    </CallContext.Provider>
  );
}

export function useCall() {
  const context = useContext(CallContext);
  if (context === undefined) {
    throw new Error('useCall must be used within a CallProvider');
  }
  return context;
}
