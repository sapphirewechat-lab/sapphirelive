import { ResponsiveAgentApp } from './ResponsiveAgentApp';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'agent' | 'admin';
  avatar?: string;
}

interface AgentAppProps {
  user: User;
  onLogout: () => void;
}

export function AgentApp({ user, onLogout }: AgentAppProps) {
  return <ResponsiveAgentApp user={user} onLogout={onLogout} />;
}