import { UserDashboard } from './user/UserDashboard';

interface UserDashboardViewProps {
  userId: string;
  onNavigate?: (tab: string) => void;
}

export function UserDashboardView({ userId, onNavigate }: UserDashboardViewProps) {
  return <UserDashboard userId={userId} onNavigate={onNavigate} />;
}