# Sapphire Chat - Backend Integration Guide

## Overview

Sapphire Chat now includes full Supabase backend integration with:
- ✅ Real authentication with role-based access (user/agent/admin)
- ✅ Persistent data storage using Supabase KV store
- ✅ Secure API endpoints with JWT token authentication
- ✅ User management, subscriptions, calls, transactions, and payouts
- ✅ Admin analytics and monitoring

## Architecture

```
Frontend (React) → API Client → Supabase Edge Functions → Database (KV Store)
```

## Quick Start

### 1. Demo Login (Easiest Way)

Click any of the "Quick Demo Login" buttons on the login screen:
- **User Demo** - Access user features (subscriptions, calls, gifts)
- **Agent Demo** - Access agent features (earnings, targets, payouts)
- **Admin Demo** - Access admin panel (full platform control)

The system will automatically create demo accounts on first use.

### 2. Manual Sign Up

1. Choose your role (User/Agent/Admin)
2. Fill in email, password, and name
3. Click "Sign Up"
4. You'll be automatically logged in

### 3. Manual Sign In

Use existing credentials to sign in to your account.

## Backend API Endpoints

All endpoints are prefixed with: `/make-server-144dce42`

### Authentication Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/auth/signup` | Create new account | No |
| POST | `/auth/signin` | Sign in to account | No |
| GET | `/auth/user` | Get current user data | Yes |

### User Management

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/users/:userId` | Get user profile | No |
| PUT | `/users/:userId` | Update user profile | Yes |
| GET | `/users` | Get all users (admin only) | Yes (Admin) |

### Subscriptions

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/subscriptions/:userId` | Get subscription info | No |
| POST | `/subscriptions/:userId` | Update subscription | Yes |

### Calls

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/calls/start` | Start a video call | Yes |
| POST | `/calls/end` | End a video call | Yes |
| GET | `/calls/:userId` | Get call history | No |
| GET | `/calls/active/all` | Get all active calls (admin) | Yes (Admin) |

### Transactions

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/transactions` | Create transaction | Yes |
| GET | `/transactions/:userId` | Get user transactions | No |
| GET | `/transactions` | Get all transactions (admin) | Yes (Admin) |

### Payouts (Agent Features)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/payouts/request` | Request payout | Yes (Agent) |
| GET | `/payouts/:agentId` | Get agent payouts | No |
| GET | `/payouts` | Get all payouts (admin) | Yes (Admin) |
| POST | `/payouts/:payoutId/approve` | Approve payout | Yes (Admin) |

### Analytics (Admin Features)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/analytics/stats` | Get platform statistics | Yes (Admin) |

## Data Storage

All data is stored in the Supabase KV store with these key prefixes:

- `user:{userId}` - User profiles and settings
- `call:{timestamp}-{userId}` - Call records
- `active_call:{userId}` - Active call tracking
- `tx:{timestamp}-{userId}` - Transactions
- `payout:{timestamp}-{agentId}` - Payout requests

## Security Features

### Authentication
- JWT token-based authentication via Supabase Auth
- Automatic email confirmation (for demo purposes)
- Token stored in localStorage
- Token verified on all protected routes

### Authorization
- Role-based access control (user/agent/admin)
- Admin-only endpoints protected
- User data isolation

### API Security
- CORS enabled for web access
- Authorization header required for protected routes
- Comprehensive error logging

## Frontend API Client

The frontend includes a typed API client at `/src/app/lib/api.ts`:

```typescript
import { authApi, userApi, callApi, payoutApi } from '../lib/api';

// Example: Sign in
const response = await authApi.signin('user@example.com', 'password');

// Example: Get user data
const user = await userApi.getUser(userId);

// Example: Start a call
const call = await callApi.startCall(agentId);
```

## Features by Role

### User Features
- ✅ Sign up and authenticate
- ✅ Purchase subscriptions (Basic/Premium/VIP)
- ✅ Buy calling credits
- ✅ Start/end video calls
- ✅ Send virtual gifts to agents
- ✅ View call history
- ✅ Support chat

### Agent Features
- ✅ Sign up as agent
- ✅ Receive and manage calls
- ✅ Track earnings and targets
- ✅ Request payouts
- ✅ View leaderboard ranking
- ✅ Support chat

### Admin Features
- ✅ Full user and agent management
- ✅ Real-time analytics dashboard
- ✅ Monitor active calls
- ✅ Transaction history and billing
- ✅ Approve agent payouts
- ✅ Security and activity logs
- ✅ Platform statistics

## Database Schema (KV Store)

### User Object
```json
{
  "id": "uuid",
  "email": "user@example.com",
  "name": "John Doe",
  "role": "user|agent|admin",
  "created_at": "ISO date",
  "subscription": "Basic|Premium|VIP",
  "credits": 100,
  "subscription_expiry": "ISO date"
}
```

### Call Object
```json
{
  "id": "call:timestamp-userId",
  "userId": "uuid",
  "agentId": "uuid",
  "startTime": "ISO date",
  "endTime": "ISO date",
  "duration": 45,
  "status": "active|completed"
}
```

### Transaction Object
```json
{
  "id": "tx:timestamp-userId",
  "userId": "uuid",
  "type": "subscription|credits|gift",
  "amount": 19.99,
  "status": "completed|pending",
  "timestamp": "ISO date"
}
```

### Payout Object
```json
{
  "id": "payout:timestamp-agentId",
  "agentId": "uuid",
  "amount": 1250.00,
  "status": "pending|approved|completed",
  "requestedAt": "ISO date",
  "approvedAt": "ISO date",
  "approvedBy": "admin-uuid"
}
```

## Testing the Backend

1. **Health Check**
   ```bash
   curl https://{projectId}.supabase.co/functions/v1/make-server-144dce42/health
   ```

2. **Create Demo User**
   - Click "User Demo" button
   - Or use the sign-up form

3. **Test Authentication**
   - Sign in with created credentials
   - Check browser localStorage for `accessToken`

4. **Test API Calls**
   - All authenticated requests include the token
   - Check browser console for API responses

## Important Notes

### Security
- Email confirmation is auto-enabled for demo purposes
- In production, configure email server in Supabase
- Never expose `SUPABASE_SERVICE_ROLE_KEY` to frontend
- All admin operations require admin role verification

### Limitations
- This is a KV store implementation (key-value pairs)
- For production, consider migrating to Supabase Postgres with proper tables
- No SQL migrations - data stored as JSON objects
- Search and complex queries are limited

### Next Steps for Production
1. Configure Supabase email server
2. Add 2FA support
3. Implement proper SQL database schema
4. Add rate limiting
5. Set up monitoring and alerts
6. Configure backup and recovery
7. Add payment gateway integration (Stripe/PayPal)
8. Implement real WebRTC video calling
9. Add real-time notifications with Supabase Realtime

## Support

For issues or questions:
1. Check browser console for errors
2. Check backend logs in Supabase dashboard
3. Verify API endpoints are accessible
4. Ensure Supabase project is active

## Demo Credentials

The system creates these demo accounts automatically:
- **User**: user@sapphirechat.com / password123
- **Agent**: agent@sapphirechat.com / password123
- **Admin**: admin@sapphirechat.com / password123

All accounts are role-appropriate and fully functional!
