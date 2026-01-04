import { ResponsiveAdminPanel } from './ResponsiveAdminPanel';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'agent' | 'admin';
  avatar?: string;
}

interface AdminPanelProps {
  user: User;
  onLogout: () => void;
}

export function AdminPanel({ user, onLogout }: AdminPanelProps) {
  return <ResponsiveAdminPanel user={user} onLogout={onLogout} />;
}