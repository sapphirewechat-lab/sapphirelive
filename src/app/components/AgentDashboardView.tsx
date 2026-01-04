import { ExpandableDashboard } from './ExpandableDashboard';

interface AgentDashboardViewProps {
  agentId: string;
}

export function AgentDashboardView({ agentId }: AgentDashboardViewProps) {
  return (
    <div className="p-6">
      <ExpandableDashboard userRole="agent" userId={agentId} />
    </div>
  );
}
