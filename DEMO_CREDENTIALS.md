# 🔑 SAPPHIRE LIVE - DEMO CREDENTIALS

## 📝 **Demo Accounts**

The platform comes with 3 pre-configured demo accounts. They are created automatically on server startup and use a fallback authentication system if Supabase Auth is not fully configured.

### 1️⃣ **Regular User Account**
```
Email: user@sapphirelive.com
Password: demo123456
Role: User
```

**What you can test:**
- ✅ Browse and discover users
- ✅ Recharge Sapphires (demo payment)
- ✅ Send gifts to influencers
- ✅ Play games (Lucky Spin, Color Prediction, etc.)
- ✅ Make video calls
- ✅ Join party rooms
- ✅ Follow other users
- ✅ View activity feed
- ✅ Send messages
- ✅ Edit profile

**Initial Balance:** 500 Sapphires 💎

---

### 2️⃣ **Influencer Account**
```
Email: influencer@sapphirelive.com
Password: demo123456
Role: Influencer
```

**What you can test:**
- ✅ View earnings dashboard
- ✅ Track gift revenue
- ✅ Create party rooms
- ✅ Host multi-user video rooms
- ✅ Receive gifts during calls/streams
- ✅ Request payouts
- ✅ View follower analytics
- ✅ See revenue statistics
- ✅ All regular user features

**Initial Balance:** 1,000 Sapphires 💎

---

### 3️⃣ **Admin Account**
```
Email: admin@sapphirelive.com
Password: demo123456
Role: Admin
```

**What you can test:**
- ✅ View complete platform analytics
- ✅ See **hidden revenue metrics**
- ✅ Track gift revenue (30-70% margins)
- ✅ Track gaming revenue (40-80% margins + TDS)
- ✅ Track party room revenue (30% margins)
- ✅ View revenue charts and graphs
- ✅ Approve influencer payouts
- ✅ Monitor active calls
- ✅ View user growth analytics
- ✅ Access all admin-only endpoints
- ✅ All influencer & user features

**Initial Balance:** 10,000 Sapphires 💎

---

## 🚀 **How to Login**

### Method 1: Using the UI
1. Navigate to the Sapphire Live app
2. Click "Sign In" or go to login page
3. Enter one of the demo credentials above
4. Click "Sign In"
5. You'll be logged in and redirected to the dashboard

### Method 2: Using API Directly
```bash
curl -X POST https://YOUR_PROJECT_ID.supabase.co/functions/v1/make-server-144dce42/auth/signin \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_ANON_KEY" \
  -d '{
    "email": "user@sapphirelive.com",
    "password": "demo123456"
  }'
```

Response:
```json
{
  "success": true,
  "session": {
    "access_token": "eyJhbGc...",
    "refresh_token": "...",
    "expires_in": 3600
  },
  "user": {
    "id": "uuid",
    "email": "user@sapphirelive.com",
    "name": "Demo User",
    "role": "user"
  }
}
```

---

## 🎯 **Testing Scenarios**

### Scenario 1: User Flow
1. Login as **user@sapphirelive.com**
2. Browse users in discovery page
3. Recharge Sapphires (use demo payment)
4. Send a gift to an influencer
5. Play a game (bet some Sapphires)
6. Join a party room
7. Follow some users
8. View activity feed

### Scenario 2: Influencer Flow
1. Login as **influencer@sapphirelive.com**
2. View earnings dashboard
3. Create a party room
4. Set entry cost (e.g., 100 💎)
5. Wait for users to join (or test with another account)
6. View revenue from entry fees (70% goes to you, 30% hidden to system)
7. Request a payout
8. Check follower stats

### Scenario 3: Admin Flow
1. Login as **admin@sapphirelive.com**
2. Go to Analytics Dashboard
3. View **hidden revenue metrics**:
   - Gift revenue breakdown (30-70% system margins)
   - Gaming revenue (40-80% + 30% TDS)
   - Party room revenue (30% entry fees)
4. See revenue charts:
   - Pie chart by source
   - Area chart for trends
   - Bar chart for user growth
5. Approve pending payouts
6. Monitor active calls

### Scenario 4: Testing Revenue Systems
1. **Gift Revenue Test:**
   - Login as user
   - Send a 5000 💎 gift (Diamond)
   - System keeps 70% (3,500 💎)
   - Influencer gets 30% (1,500 💎)
   - Login as admin to see hidden revenue

2. **Gaming Revenue Test:**
   - Login as user
   - Bet 1000 💎 on Lucky Spin
   - If you lose: System keeps 40-50%
   - If you win: System takes 30% TDS from winnings
   - Login as admin to see profits

3. **Party Room Revenue Test:**
   - Login as influencer
   - Create room with 200 💎 entry
   - User joins (pays 200 💎)
   - Host gets 140 💎 (70%)
   - System gets 60 💎 (30% - HIDDEN)
   - Login as admin to see revenue

---

## 🔐 **Creating Custom Test Accounts**

You can create additional test accounts via the signup endpoint:

### API Request:
```bash
curl -X POST https://YOUR_PROJECT_ID.supabase.co/functions/v1/make-server-144dce42/auth/signup \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_ANON_KEY" \
  -d '{
    "email": "test@example.com",
    "password": "securepassword123",
    "name": "Test User",
    "role": "user"
  }'
```

### Available Roles:
- `user` - Regular user
- `influencer` - Influencer/content creator
- `admin` - Platform administrator

---

## 💡 **Quick Tips**

### For Testing Payments:
- The payment system is in **DEMO MODE**
- No real charges will occur
- Sapphires are credited immediately after "payment"
- You can test Stripe or PayPal flow
- In production, add real API keys

### For Testing WebRTC:
- WebRTC calls work in demo mode
- Uses Google's free STUN servers
- For production, add TURN server
- Test with 2 different browsers/devices
- Allow camera/microphone permissions

### For Testing Party Rooms:
- Create room as influencer
- Join with different account
- Test entry cost deduction
- Send gifts during party
- Check multi-user video grid

### For Testing Revenue:
- All revenue calculations are server-side
- Regular users can't see profit margins
- Only admins see hidden revenue
- Check admin dashboard for full breakdown
- All percentages are configurable in code

---

## 🐛 **Troubleshooting**

### Can't Login?
1. Make sure backend server is running
2. Check Supabase credentials in `/utils/supabase/info.tsx`
3. Try creating a new account via signup
4. Check browser console for errors

### Demo Accounts Not Working?
1. Demo accounts are created on first server start
2. If they don't exist, create manually via signup endpoint
3. Use the exact credentials listed above
4. Check server logs for initialization errors

### No Sapphires Balance?
1. Demo accounts should start with balance
2. If zero, use recharge feature (demo mode)
3. Or manually add via admin panel
4. Check `/sapphires/add` endpoint

### WebRTC Not Connecting?
1. Allow camera/microphone permissions
2. Check if STUN servers are accessible
3. Test with 2 different devices
4. Check browser console for ICE errors
5. In production, add TURN server

---

## 📞 **Support**

If you encounter any issues with demo credentials:

1. Check the initialization logs in server console
2. Try creating accounts manually via signup
3. Verify Supabase configuration
4. Check database for user records
5. Review error logs

---

## 🎊 **Demo Account Summary**

| Account Type | Email | Password | Role | Initial Balance |
|-------------|-------|----------|------|----------------|
| Regular User | user@sapphirelive.com | demo123456 | user | 500 💎 |
| Influencer | influencer@sapphirelive.com | demo123456 | influencer | 1,000 💎 |
| Admin | admin@sapphirelive.com | demo123456 | admin | 10,000 💎 |

**All passwords:** `demo123456`

---

**Note:** In production, change all demo passwords and disable auto-creation of demo accounts for security.

---

Built with ❤️ for Sapphire Live  
**© 2024 Sapphire Live - Demo Credentials Guide**