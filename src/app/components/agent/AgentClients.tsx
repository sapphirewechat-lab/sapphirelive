import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Badge } from '../ui/badge';
import { Video, Star, Search, Clock, Phone, Users, TrendingUp } from 'lucide-react';
import { toast } from 'sonner';
import { 
  ResponsiveAdminWrapper,
  ResponsiveGrid,
  ResponsiveStatCard,
  ResponsiveCard 
} from '../responsive/ResponsiveAdminWrapper';
import { ResponsiveHeading, ResponsiveBodyText } from '../typography/ResponsiveText';

interface Client {
  id: string;
  name: string;
  avatar: string;
  totalCalls: number;
  totalMinutes: number;
  lastCall: string;
  rating: number;
  isFavorite: boolean;
  status: 'active' | 'inactive';
}

interface AgentClientsProps {
  onStartCall: (clientId: string) => void;
}

export function AgentClients({ onStartCall }: AgentClientsProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const clients: Client[] = [
    {
      id: '1',
      name: 'John Doe',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John',
      totalCalls: 45,
      totalMinutes: 1350,
      lastCall: '2 hours ago',
      rating: 5,
      isFavorite: true,
      status: 'active'
    },
    {
      id: '2',
      name: 'Jane Smith',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jane',
      totalCalls: 32,
      totalMinutes: 960,
      lastCall: '1 day ago',
      rating: 5,
      isFavorite: true,
      status: 'active'
    },
    {
      id: '3',
      name: 'Robert Johnson',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Robert',
      totalCalls: 28,
      totalMinutes: 840,
      lastCall: '3 days ago',
      rating: 4,
      isFavorite: false,
      status: 'active'
    },
    {
      id: '4',
      name: 'Emily Davis',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emily',
      totalCalls: 18,
      totalMinutes: 540,
      lastCall: '5 days ago',
      rating: 5,
      isFavorite: false,
      status: 'inactive'
    },
    {
      id: '5',
      name: 'Michael Brown',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael',
      totalCalls: 12,
      totalMinutes: 360,
      lastCall: '1 week ago',
      rating: 4,
      isFavorite: false,
      status: 'inactive'
    }
  ];

  const filteredClients = clients.filter(client =>
    client.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const stats = {
    totalClients: clients.length,
    activeClients: clients.filter(c => c.status === 'active').length,
    favoriteClients: clients.filter(c => c.isFavorite).length,
    totalMinutesThisMonth: 8500
  };

  return (
    <ResponsiveAdminWrapper
      title="My Clients"
      subtitle="Manage your client relationships"
    >
      {/* Stats Cards */}
      <ResponsiveGrid cols={4} gap="md" className="mb-6">
        <ResponsiveStatCard
          label="Total Clients"
          value={stats.totalClients}
          icon={<Users className="w-6 h-6 text-blue-600" />}
          gradient
        />
        <ResponsiveStatCard
          label="Active Clients"
          value={stats.activeClients}
          icon={<TrendingUp className="w-6 h-6 text-green-600" />}
          gradient
        />
        <ResponsiveStatCard
          label="Favourites"
          value={stats.favoriteClients}
          icon={<Star className="w-6 h-6 text-yellow-600" />}
          gradient
        />
        <ResponsiveStatCard
          label="Minutes"
          value={`${(stats.totalMinutesThisMonth / 60).toFixed(1)}h`}
          icon={<Clock className="w-6 h-6 text-purple-600" />}
          gradient
        />
      </ResponsiveGrid>

      {/* Search */}
      <ResponsiveCard className="mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Search clients by name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
      </ResponsiveCard>

      {/* Clients Grid */}
      <ResponsiveCard title="Your Clients">
        <ResponsiveGrid cols={4} gap="md">
          {filteredClients.map((client) => (
            <Card key={client.id} className="hover:shadow-lg transition-shadow">
              <div className="p-3">
                <div className="flex flex-col items-center text-center">
                  <Avatar className="w-16 h-16 mb-2">
                    <AvatarImage src={client.avatar} alt={client.name} />
                    <AvatarFallback>{client.name[0]}</AvatarFallback>
                  </Avatar>
                  <ResponsiveHeading level={5} gradient={false} color="text-white" className="mb-1" truncate>
                    {client.name}
                  </ResponsiveHeading>
                  {client.isFavorite && (
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400 mb-2" />
                  )}
                  <Badge variant={client.status === 'active' ? 'default' : 'secondary'} className="mb-2">
                    {client.status}
                  </Badge>
                </div>
              </div>
              <CardContent className="p-3 pt-0 space-y-2">
                <ResponsiveBodyText variant="small" align="center" muted>
                  {client.totalCalls} calls • {client.totalMinutes}m
                </ResponsiveBodyText>

                <div className="flex items-center justify-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3 h-3 ${
                        i < client.rating
                          ? 'fill-yellow-400 text-yellow-400'
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>

                <Button
                  size="sm"
                  className="w-full"
                  onClick={() => {
                    onStartCall(client.id);
                    toast.success(`Calling ${client.name}...`);
                  }}
                >
                  <Phone className="w-4 h-4 mr-2" />
                  Call
                </Button>
              </CardContent>
            </Card>
          ))}
        </ResponsiveGrid>

        {filteredClients.length === 0 && (
          <div className="text-center py-12">
            <ResponsiveBodyText muted>
              No clients found matching your search
            </ResponsiveBodyText>
          </div>
        )}
      </ResponsiveCard>
    </ResponsiveAdminWrapper>
  );
}