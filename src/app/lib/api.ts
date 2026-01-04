import { projectId, publicAnonKey } from '../../lib/supabase';
import { SocialProfile } from '../services/socialAuth';

const API_BASE_URL = `https://${projectId}.supabase.co/functions/v1/make-server-144dce42`;

interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
}

// Helper function to make API requests
async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> {
  try {
    const token = localStorage.getItem('accessToken');
    
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': token ? `Bearer ${token}` : `Bearer ${publicAnonKey}`,
        ...options.headers,
      },
    });

    const data = await response.json();

    if (!response.ok) {
      return {
        success: false,
        error: data.error || 'Request failed',
      };
    }

    return {
      success: true,
      data,
    };
  } catch (error) {
    console.error('API request error:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}

// ==================== AUTH API ====================

export const authApi = {
  signup: async (email: string, password: string, name: string, role: 'user' | 'agent' | 'admin') => {
    return apiRequest('/auth/signup', {
      method: 'POST',
      body: JSON.stringify({ email, password, name, role }),
    });
  },

  signin: async (email: string, password: string) => {
    const response = await apiRequest('/auth/signin', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });

    if (response.success && response.data?.session) {
      localStorage.setItem('accessToken', response.data.session.access_token);
      localStorage.setItem('userId', response.data.user.id);
    }

    return response;
  },

  signout: () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('userId');
  },

  getCurrentUser: async () => {
    return apiRequest('/auth/user');
  },

  socialLogin: async (profile: SocialProfile) => {
    const response = await apiRequest('/auth/social-login', {
      method: 'POST',
      body: JSON.stringify({ profile }),
    });

    if (response.success && response.data?.session) {
      localStorage.setItem('accessToken', response.data.session.access_token);
      localStorage.setItem('userId', response.data.user.id);
    }

    return response;
  },
};

// ==================== USER API ====================

export const userApi = {
  getUser: async (userId: string) => {
    return apiRequest(`/users/${userId}`);
  },

  updateUser: async (userId: string, updates: any) => {
    return apiRequest(`/users/${userId}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  },

  getAllUsers: async () => {
    return apiRequest('/users');
  },
};

// ==================== SUBSCRIPTION API ====================

export const subscriptionApi = {
  getSubscription: async (userId: string) => {
    return apiRequest(`/subscriptions/${userId}`);
  },

  updateSubscription: async (userId: string, plan: string, credits: number) => {
    return apiRequest(`/subscriptions/${userId}`, {
      method: 'POST',
      body: JSON.stringify({ plan, credits }),
    });
  },
};

// ==================== CALL API ====================

export const callApi = {
  startCall: async (agentId: string) => {
    return apiRequest('/calls/start', {
      method: 'POST',
      body: JSON.stringify({ agentId }),
    });
  },

  endCall: async (callId: string) => {
    return apiRequest('/calls/end', {
      method: 'POST',
      body: JSON.stringify({ callId }),
    });
  },

  getCallHistory: async (userId: string) => {
    return apiRequest(`/calls/${userId}`);
  },

  getActiveCalls: async () => {
    return apiRequest('/calls/active/all');
  },
};

// ==================== TRANSACTION API ====================

export const transactionApi = {
  createTransaction: async (userId: string, type: string, amount: number, details: any) => {
    return apiRequest('/transactions', {
      method: 'POST',
      body: JSON.stringify({ userId, type, amount, details }),
    });
  },

  getUserTransactions: async (userId: string) => {
    return apiRequest(`/transactions/${userId}`);
  },

  getAllTransactions: async () => {
    return apiRequest('/transactions');
  },
};

// ==================== PAYOUT API ====================

export const payoutApi = {
  requestPayout: async (amount: number) => {
    return apiRequest('/payouts/request', {
      method: 'POST',
      body: JSON.stringify({ amount }),
    });
  },

  getAgentPayouts: async (agentId: string) => {
    return apiRequest(`/payouts/${agentId}`);
  },

  getAllPayouts: async () => {
    return apiRequest('/payouts');
  },

  approvePayout: async (payoutId: string) => {
    return apiRequest(`/payouts/${payoutId}/approve`, {
      method: 'POST',
    });
  },
};

// ==================== ANALYTICS API ====================

export const analyticsApi = {
  getStats: async () => {
    return apiRequest('/analytics/stats');
  },
};