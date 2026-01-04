import { ResponsiveUserApp } from './ResponsiveUserApp';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'agent' | 'admin';
  avatar?: string;
  accessToken?: string;
}

interface UserAppProps {
  user: User;
  onLogout: () => void;
}

export function UserApp({ user, onLogout }: UserAppProps) {
  return <ResponsiveUserApp user={user} onLogout={onLogout} />;
}