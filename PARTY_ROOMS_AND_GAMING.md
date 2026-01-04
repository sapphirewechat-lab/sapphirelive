# 🎮 Sapphire Chat - Party Rooms & Gaming Platform

## 🎯 Overview

Complete implementation of party rooms with integrated gaming and betting system, similar to Chamet platform.

---

## ✅ What's Been Implemented

### 1. **Party Room System** 🏠

**File**: `/src/app/services/partyRoomService.ts`

#### Features:
- ✅ Group video chat (up to 5 people)
- ✅ Group voice chat (audio only)
- ✅ Game rooms (with interactive games)
- ✅ Public and private rooms
- ✅ Password protection
- ✅ Custom themes (4 built-in themes)
- ✅ Host/Co-host/Guest roles
- ✅ Seat management (visual layout)
- ✅ Real-time chat
- ✅ Gift sending within rooms
- ✅ Social matching filters

#### Room Types:
```typescript
1. Video Rooms
   - Full video + audio
   - Up to 5 participants
   - Camera on/off toggle
   - Mic mute/unmute

2. Voice Rooms
   - Audio only (no video)
   - Lower bandwidth
   - Perfect for casual chats
   - Background music support

3. Game Rooms
   - Integrated games
   - Betting system
   - Leaderboards
   - Rewards distribution
```

---

### 2. **Interactive Games** 🎲

**Available Games** (6 games similar to Chamet):

#### 1. **Speed Race** 🏎️
```
Type: Car Racing
Players: 2-5
Duration: 2 minutes
Min Bet: 50 coins
Max Bet: 5,000 coins

How to Play:
- Tap/swipe to control your car
- Avoid obstacles
- First to finish line wins
- Bettors can bet on any player
```

#### 2. **Ludo King** 🎲
```
Type: Board Game
Players: 2-4
Duration: 5 minutes
Min Bet: 100 coins
Max Bet: 10,000 coins

How to Play:
- Classic Ludo rules
- Roll dice and move tokens
- First to get all tokens home wins
- Strategic gameplay
```

#### 3. **Poker Party** 🃏
```
Type: Card Game
Players: 2-5
Duration: 10 minutes
Min Bet: 200 coins
Max Bet: 20,000 coins

How to Play:
- Texas Hold'em rules
- Betting rounds
- Best hand wins
- Bluff your opponents
```

#### 4. **Fruit Ninja** 🍉
```
Type: Arcade
Players: 2-5
Duration: 90 seconds
Min Bet: 50 coins
Max Bet: 3,000 coins

How to Play:
- Slice fruits, avoid bombs
- Highest score wins
- Fast-paced action
- Combo multipliers
```

#### 5. **Lucky Wheel** 🎡
```
Type: Luck-based
Players: 1-5
Duration: 1 minute
Min Bet: 100 coins
Max Bet: 10,000 coins

How to Play:
- Spin the wheel
- Land on multipliers
- Instant wins
- Pure luck game
```

#### 6. **Quiz Master** 🧠
```
Type: Trivia
Players: 2-5
Duration: 3 minutes
Min Bet: 50 coins
Max Bet: 5,000 coins

How to Play:
- Answer questions fast
- Correct + Speed = Points
- Most points wins
- Various categories
```

---

### 3. **Betting System** 💰

#### How Betting Works:

```
1. Game Starts
   ↓
2. Betting Window Opens (30-60 seconds)
   ↓
3. Viewers Place Bets on Players
   - Choose player to bet on
   - Select bet amount
   - See odds and potential winnings
   ↓
4. Betting Window Closes
   ↓
5. Game Begins
   ↓
6. Game Ends → Winner Determined
   ↓
7. Rewards Distributed
```

#### Betting Pool Distribution (Chamet Model):

```
Total Betting Pool: 10,000 coins

1. Platform Fee (10%)
   = 1,000 coins
   → Goes to Sapphire Chat

2. Remaining Pool: 9,000 coins

3. Winner Prize (70% of remaining)
   = 6,300 coins
   → Goes to game winner

4. Host Commission (20% of remaining)
   = 1,800 coins
   → Goes to room host

5. Participation Rewards (10% of remaining)
   = 900 coins
   → Split among non-winners

6. Betting Winners
   - Calculated based on odds
   - Proportional to bet amount
   - Higher odds = Higher payout
```

#### Odds Calculation:

```typescript
Odds = Total Pool / Total Bets on Player

Example:
Total Pool: 10,000 coins
Bets on Player A: 2,000 coins
Odds for Player A: 10,000 / 2,000 = 5x

If you bet 100 coins on Player A:
- Potential Win = 100 × 5 × 0.7 = 350 coins
- (70% is winner share)
```

---

### 4. **Revenue Model** 💵

#### Platform Revenue Streams:

```
1. Betting Commission (10%)
   - From every game's betting pool
   - Example: 10,000 pool = 1,000 to platform

2. Gift Sales in Rooms (30%)
   - Users send gifts to participants
   - Platform takes 30% cut
   - Host gets 20% of gifts sent to others

3. VIP Room Subscriptions
   - Premium rooms with extra features
   - Monthly subscription fee
   - VIP-only games with higher limits

4. Game Entry Fees (Optional)
   - Some games require entry fee
   - 5-10% goes to platform
   - Rest added to prize pool
```

#### Example Revenue Calculation:

```
Scenario: 100 concurrent game rooms

Daily Revenue:
- Betting Commission: 100 rooms × 10 games × 1,000 avg pool × 10% = 100,000 coins
- Gifts: 100 rooms × 5,000 coins × 30% = 150,000 coins
- Total: 250,000 coins/day

Monthly Revenue:
- 250,000 × 30 = 7,500,000 coins
- At $0.01 per coin = $75,000/month

With 1,000 concurrent rooms:
- $750,000/month potential revenue
```

---

### 5. **Rewards System** 🏆

#### For Game Winners:

```
1st Place:
- 70% of betting pool (after platform fee)
- Winner badge
- XP points for ranking
- Achievement unlock

2nd Place:
- Participation reward (share of 10%)
- Silver badge
- XP points

3rd-5th Place:
- Participation reward (share of 10%)
- Bronze badge
- Small XP points
```

#### For Betting Winners:

```
Correct Bet:
- Payout based on odds
- Example: Bet 100 → Win 350 (at 5x odds)
- Instant credit to account
- Betting statistics tracked

Winning Streak Bonuses:
- 3 wins in a row: +10% bonus
- 5 wins in a row: +20% bonus
- 10 wins in a row: +50% bonus
```

#### For Room Hosts:

```
Host Earnings:
- 20% of betting pool (after platform fee)
- Gift commissions (20% of gifts to others)
- Popularity points
- Host ranking bonuses

Example:
Game with 10,000 betting pool:
- Platform fee: -1,000
- Remaining: 9,000
- Host share: 1,800 coins

Plus gifts:
- Total gifts in room: 5,000
- Host commission: 1,000
- Total host earnings: 2,800 coins per game
```

#### Daily/Weekly Challenges:

```
Daily Challenges:
- Win 3 games: 500 bonus coins
- Host 5 games: 1,000 bonus coins
- Place 10 bets: 200 bonus coins

Weekly Challenges:
- Top 10 game winners: 5,000 coins
- Top 10 room hosts: 10,000 coins
- Top 10 bettors: 3,000 coins
```

---

### 6. **Social Matching Filters** 🔍

**File**: `partyRoomService.ts` - `SocialMatchingFilter`

#### Available Filters:

```typescript
1. Location Filter
   - Country
   - City
   - Radius (km)
   - Find nearby rooms

2. Gender Filter
   - Male
   - Female
   - Any
   - Mixed rooms

3. Age Range
   - Min age
   - Max age
   - Age-appropriate content

4. Interests
   - Gaming
   - Music
   - Sports
   - Movies
   - etc.

5. Language
   - English
   - Spanish
   - Hindi
   - etc.

6. Room Preferences
   - Video/Voice/Game
   - VIP only
   - Has active game
   - Allows betting
   - Minimum rating

7. VIP Filter
   - VIP rooms only
   - Premium features
   - Higher betting limits
```

#### Filter Examples:

```typescript
// Find gaming rooms nearby with betting
const filters: SocialMatchingFilter = {
  location: {
    country: 'USA',
    city: 'New York',
    radius: 50, // km
  },
  roomType: 'game',
  allowBetting: true,
  minRating: 4.0,
};

// Find voice rooms for females only
const filters: SocialMatchingFilter = {
  gender: 'female',
  roomType: 'voice',
  ageRange: {
    min: 18,
    max: 35,
  },
};

// Find VIP gaming rooms
const filters: SocialMatchingFilter = {
  vipOnly: true,
  roomType: 'game',
  hasGame: true,
  allowBetting: true,
};
```

---

## 🎨 UI Components

### 1. **PartyRoomBrowser** 📱

**File**: `/src/app/components/PartyRoomBrowser.tsx`

Features:
- ✅ Browse all active rooms
- ✅ Filter by type (Video/Voice/Game)
- ✅ Search by name or host
- ✅ Social matching filters
- ✅ Room creation modal
- ✅ Live participant count
- ✅ Active game indicators
- ✅ Betting pool display

Layout:
```
┌─────────────────────────────────────┐
│  Search Bar + Filters + Create      │
├─────────────────────────────────────┤
│  [Stats: Active Rooms, Players]     │
├─────────────────────────────────────┤
│  Tabs: All | Video | Voice | Games  │
├─────────────────────────────────────┤
│  ┌───────┐  ┌───────┐  ┌───────┐   │
│  │ Room  │  │ Room  │  │ Room  │   │
│  │ Card  │  │ Card  │  │ Card  │   │
│  └───────┘  └───────┘  └───────┘   │
└─────────────────────────────────────┘
```

---

### 2. **PartyRoomInterface** 🎥

**File**: `/src/app/components/PartyRoomInterface.tsx`

Features:
- ✅ 5-seat video/voice grid
- ✅ Camera/mic controls
- ✅ Chat sidebar
- ✅ Game launcher
- ✅ Betting interface
- ✅ Gift sending
- ✅ Participant list
- ✅ Host controls

Layout:
```
┌───────────────────────────────────────┐
│  Room Header (Name, Host, Stats)     │
├────────────────────────┬──────────────┤
│  ┌────┐  ┌────┐  ┌────┐│   Chat       │
│  │ P1 │  │ P2 │  │ P3 ││   ┌────────┐ │
│  └────┘  └────┘  └────┘│   │ Msg 1  │ │
│  ┌────┐  ┌────┐        │   │ Msg 2  │ │
│  │ P4 │  │ P5 │  [+]   │   │ ...    │ │
│  └────┘  └────┘        │   └────────┘ │
├─────────────────────────┤   Stats     │
│  Game Area              │   ┌────────┐ │
│  ┌──────────────────┐   │   │Earnings│ │
│  │ Active Game      │   │   │Players │ │
│  │ Betting Pool     │   │   │Duration│ │
│  │ Leaderboard      │   │   └────────┘ │
│  └──────────────────┘   │              │
└─────────────────────────┴──────────────┘
```

---

## 🗄️ Database Schema

### Party Rooms Tables:

```sql
-- Party Rooms
CREATE TABLE party_rooms (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(100) NOT NULL,
  description TEXT,
  host_id UUID REFERENCES users(id),
  type VARCHAR(20) NOT NULL, -- 'video', 'voice', 'game'
  max_participants INTEGER DEFAULT 5,
  current_participants INTEGER DEFAULT 1,
  is_private BOOLEAN DEFAULT false,
  password VARCHAR(100),
  theme_name VARCHAR(50),
  theme_background TEXT,
  status VARCHAR(20) DEFAULT 'waiting',
  total_earnings DECIMAL(10,2) DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW(),
  started_at TIMESTAMP,
  ended_at TIMESTAMP
);

-- Participants
CREATE TABLE room_participants (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  room_id UUID REFERENCES party_rooms(id),
  user_id UUID REFERENCES users(id),
  role VARCHAR(20) DEFAULT 'guest', -- 'host', 'co-host', 'guest', 'viewer'
  seat_number INTEGER,
  is_muted BOOLEAN DEFAULT false,
  is_camera_on BOOLEAN DEFAULT true,
  total_gifts DECIMAL(10,2) DEFAULT 0,
  total_spent DECIMAL(10,2) DEFAULT 0,
  joined_at TIMESTAMP DEFAULT NOW(),
  left_at TIMESTAMP
);

-- Game Sessions
CREATE TABLE game_sessions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  room_id UUID REFERENCES party_rooms(id),
  game_id VARCHAR(50) NOT NULL,
  game_name VARCHAR(100),
  status VARCHAR(20) DEFAULT 'waiting',
  total_betting_pool DECIMAL(10,2) DEFAULT 0,
  platform_fee DECIMAL(10,2) DEFAULT 0,
  winner_share DECIMAL(10,2) DEFAULT 0,
  host_share DECIMAL(10,2) DEFAULT 0,
  winner_id UUID REFERENCES users(id),
  started_at TIMESTAMP,
  finished_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Game Players
CREATE TABLE game_players (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  session_id UUID REFERENCES game_sessions(id),
  user_id UUID REFERENCES users(id),
  bet_amount DECIMAL(10,2) DEFAULT 0,
  current_score INTEGER DEFAULT 0,
  position INTEGER,
  has_won BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Betting Pool
CREATE TABLE game_bets (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  session_id UUID REFERENCES game_sessions(id),
  better_id UUID REFERENCES users(id),
  bet_on_user_id UUID REFERENCES users(id),
  amount DECIMAL(10,2) NOT NULL,
  potential_win DECIMAL(10,2),
  odds DECIMAL(6,2),
  status VARCHAR(20) DEFAULT 'pending', -- 'pending', 'won', 'lost'
  placed_at TIMESTAMP DEFAULT NOW(),
  settled_at TIMESTAMP
);

-- Game Rewards
CREATE TABLE game_rewards (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  session_id UUID REFERENCES game_sessions(id),
  user_id UUID REFERENCES users(id),
  type VARCHAR(20), -- 'winner', 'participant', 'host', 'better'
  amount DECIMAL(10,2) NOT NULL,
  currency VARCHAR(20) DEFAULT 'coins',
  reason TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Room Messages
CREATE TABLE room_messages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  room_id UUID REFERENCES party_rooms(id),
  user_id UUID REFERENCES users(id),
  message TEXT NOT NULL,
  message_type VARCHAR(20) DEFAULT 'text', -- 'text', 'gift', 'system'
  created_at TIMESTAMP DEFAULT NOW()
);
```

---

## 🚀 Integration Steps

### Step 1: Add to Navigation (5 minutes)

```typescript
// In UserApp.tsx or AgentApp.tsx
import { PartyRoomBrowser } from './PartyRoomBrowser';
import { PartyRoomInterface } from './PartyRoomInterface';

const [activeRoom, setActiveRoom] = useState<PartyRoom | null>(null);

// Add to navigation tabs
<TabsTrigger value="party-rooms">
  <Users className="w-4 h-4 mr-2" />
  Party Rooms
</TabsTrigger>

// Add tab content
<TabsContent value="party-rooms">
  {activeRoom ? (
    <PartyRoomInterface
      room={activeRoom}
      currentUserId={user.id}
      onLeave={() => setActiveRoom(null)}
    />
  ) : (
    <PartyRoomBrowser
      currentUserId={user.id}
      onJoinRoom={setActiveRoom}
    />
  )}
</TabsContent>
```

### Step 2: Create Database Tables (10 minutes)

Copy the SQL schema above into Supabase SQL editor and run it.

### Step 3: Test the Features (15 minutes)

1. Create a room
2. Join as multiple users
3. Start a game
4. Place bets
5. Finish game
6. Check rewards distribution

---

## 💡 Usage Examples

### Creating a Game Room:

```typescript
const room = await partyRoomService.createRoom(userId, {
  name: 'Speed Race Championship',
  description: 'High stakes racing!',
  type: 'game',
  maxParticipants: 5,
  isPrivate: false,
  theme: ROOM_THEMES[2], // Gaming Arena
  settings: {
    allowGames: true,
    allowBetting: true,
    minBetAmount: 100,
    maxBetAmount: 10000,
  },
});
```

### Starting a Game:

```typescript
await partyRoomService.startGame(roomId, 'car_racing', true);
```

### Placing a Bet:

```typescript
await partyRoomService.placeBet(
  roomId,
  betterId,
  playerIdToBetOn,
  1000 // bet amount
);
```

### Finishing Game & Distributing Rewards:

```typescript
const rewards = await partyRoomService.finishGame(
  roomId,
  winnerId,
  [
    { userId: 'player1', score: 1500 },
    { userId: 'player2', score: 1200 },
    { userId: 'player3', score: 900 },
  ]
);

// rewards array contains all payouts
// Automatically credited to user accounts
```

---

## 📊 Analytics & Tracking

### Key Metrics to Track:

```
Room Metrics:
- Total rooms created
- Average participants per room
- Peak concurrent rooms
- Room duration average

Game Metrics:
- Total games played
- Most popular game
- Average betting pool
- Total bets placed

Revenue Metrics:
- Total betting commission
- Total gift revenue
- Revenue per room
- Top earning hosts

User Engagement:
- Time spent in rooms
- Games played per user
- Betting win rate
- Favorite games
```

---

## 🎯 Best Practices

### For Users:
1. Start with small bets to learn
2. Watch games before betting
3. Join rooms with active participants
4. Use filters to find preferred rooms

### For Hosts:
1. Create engaging room names
2. Start games when room is full
3. Encourage betting (more commission)
4. Be active and entertaining

### For Platform:
1. Monitor betting patterns for fairness
2. Ban cheaters immediately
3. Adjust betting limits based on activity
4. Promote popular games

---

## 🔒 Security Considerations

### Anti-Cheating Measures:
```
1. Server-side game logic
2. Randomized game seeds
3. Betting lockout before game starts
4. Admin review system
5. Automated pattern detection
```

### Fraud Prevention:
```
1. Verify sufficient balance before betting
2. Lock bets once game starts
3. Automatic dispute resolution
4. Transaction logging
5. Withdrawal limits for new accounts
```

---

## 🎉 Summary

### What You Now Have:

✅ **6 Interactive Games** (Car Racing, Ludo, Poker, Fruit Ninja, Lucky Wheel, Quiz)
✅ **Betting System** (Chamet-style with 10-70-20 split)
✅ **Party Rooms** (Video, Voice, Game rooms for 5 people)
✅ **Social Matching** (Location, gender, age, interest filters)
✅ **Rewards System** (Winner, participant, host, better rewards)
✅ **Revenue Model** (10% platform fee, gift commissions)
✅ **Complete UI** (Room browser, room interface, betting modal)
✅ **Database Schema** (All tables ready)

### Revenue Potential:

With 1,000 concurrent rooms:
- **$750,000/month** from betting + gifts
- **Scalable** to millions of users
- **Multiple revenue streams**

**Your platform is now a complete gaming ecosystem!** 🎮🚀

