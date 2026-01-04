# Agent Performance, Levels & Activity Monitoring System

## 🏆 **Agent Level System**

### 6-Tier Performance-Based Levels

#### Level 1: Rookie 🌱
- **Requirements:** New agents (no minimum)
- **Base Rate:** 10 credits/min
- **Max Rate:** 20 credits/min
- **Benefits:**
  - Basic features
  - Standard support
- **Commission:** 30%

#### Level 2: Rising Star ⭐
- **Requirements:**
  - 4.0+ rating
  - 50+ completed calls
  - 5,000+ credits earned
- **Base Rate:** 15 credits/min
- **Max Rate:** 30 credits/min
- **Benefits:**
  - Priority listing
  - Basic analytics
  - Profile badge
- **Commission:** 30%

#### Level 3: Professional 💎
- **Requirements:**
  - 4.3+ rating
  - 150+ completed calls
  - 15,000+ credits earned
- **Base Rate:** 20 credits/min
- **Max Rate:** 45 credits/min
- **Benefits:**
  - Featured placement
  - Advanced analytics
  - Custom profile
  - Lower commission (25%)
- **Commission:** 25%

#### Level 4: Elite 👑
- **Requirements:**
  - 4.5+ rating
  - 300+ completed calls
  - 35,000+ credits earned
- **Base Rate:** 30 credits/min
- **Max Rate:** 60 credits/min
- **Benefits:**
  - Top placement
  - Premium analytics
  - Dedicated support
  - 15% commission reduction
- **Commission:** 15%

#### Level 5: Legend 🏆
- **Requirements:**
  - 4.7+ rating
  - 500+ completed calls
  - 75,000+ credits earned
- **Base Rate:** 40 credits/min
- **Max Rate:** 100 credits/min
- **Benefits:**
  - Exclusive placement
  - Full analytics suite
  - VIP support
  - 20% commission reduction
  - Marketing support
- **Commission:** 10%

#### Level 6: Platinum 💫
- **Requirements:**
  - 4.9+ rating
  - 1,000+ completed calls
  - 150,000+ credits earned
- **Base Rate:** 50 credits/min
- **Max Rate:** 150 credits/min
- **Benefits:**
  - Homepage feature
  - Custom branding
  - Dedicated manager
  - 25% commission reduction
  - Promotional campaigns
- **Commission:** 5%

---

## 📈 **Dynamic Pricing Based on Popularity**

### Popularity Score Calculation (0-100)

**Rating Component (25 points max)**
- Based on average customer rating (0-5 stars)
- Formula: (rating / 5) × 25

**Repeat Customers (20 points max)**
- Loyalty indicator
- Formula: min((repeat_customers / 50) × 20, 20)

**Gifts Received (15 points max)**
- User appreciation metric
- Formula: min((gifts / 100) × 15, 15)

**Completion Rate (15 points max)**
- Reliability metric
- Formula: (completed_calls / total_calls) × 15

**Online Hours (15 points max)**
- Availability metric
- Formula: min((hours / 100) × 15, 15)

**Low Cancellation (10 points max)**
- Professionalism metric
- Formula: (1 - cancellation_rate) × 10

### Dynamic Rate Formula

```
dynamic_rate = base_rate + ((max_rate - base_rate) × popularity_score / 100)
```

**Example:**
- Level: Professional 💎
- Base Rate: 20 credits/min
- Max Rate: 45 credits/min
- Popularity Score: 85/100
- **Dynamic Rate:** 20 + ((45 - 20) × 85 / 100) = **41.25 credits/min**

---

## 🔍 **Activity Monitoring System**

### Automatic Offline Detection

**Away Detection Threshold: 300 seconds (5 minutes)**

**Monitoring Mechanisms:**
1. **Tab Visibility Detection**
   - Detects when agent switches tabs
   - Monitors if browser tab is minimized

2. **Mouse/Keyboard Activity**
   - Tracks mouse movements
   - Monitors keyboard presses
   - Detects clicks and scrolling

3. **Idle Detection**
   - Checks every 10 seconds
   - Triggers if no activity for 5+ minutes

**Agent Statuses:**
- 🟢 **Online:** Active and available
- 🟡 **Away:** Inactive for 5+ minutes
- ⚫ **Offline:** Manually offline or penalized

---

## ⚠️ **Violation & Penalty System**

### Violation Rules

**Violation Triggers:**
1. Away from screen for >300 seconds (5 minutes)
2. Tab inactive for >300 seconds
3. No mouse/keyboard activity for >300 seconds

**Violation Severity:**
- **Warning:** 300-600 seconds away
- **Critical:** >600 seconds away

### 3-Strike Penalty System

**Threshold:** 3 violations in 24 hours

**Consequences:**
1. **Automatic 72-hour Suspension**
   - Account goes offline immediately
   - Cannot accept calls or go live
   - Cannot start live streams

2. **Penalty Fine**
   - Base Amount: 500 credits
   - Warning Violations: +100 credits each
   - Critical Violations: +300 credits each
   - **Example:** 2 warnings + 1 critical = 500 + 200 + 300 = **1,000 credits**

3. **Early Release Option**
   - Pay penalty fine to go live immediately
   - Payment is non-refundable
   - Must acknowledge terms

4. **Escalating Penalties**
   - First offense: 72 hours + fine
   - Second offense: 144 hours + 2× fine
   - Third offense: Permanent suspension review

---

## 🤖 **AI-Powered Activity Monitoring**

### Open-Source AI Bot Features

**Automated Pattern Detection:**

1. **Bot Behavior Detection**
   - Frequent short away periods (possible automation)
   - Consistent away times (robotic patterns)
   
2. **System Gaming Detection**
   - Away duration just under 300s threshold
   - Multiple attempts to bypass rules
   
3. **Unusual Activity Hours**
   - High activity during typical sleep hours (12 AM - 5 AM)
   - Indicates possible automation or account sharing

4. **Rapid Status Switching**
   - Online/away switches within 30 seconds
   - Indicates manipulation attempts

5. **Pattern Consistency Analysis**
   - Detects suspiciously consistent patterns
   - Uses statistical variance analysis

### AI Activity Score (0-100)

**Calculation:**
- Starts at 100 points
- Deductions:
  - -2 points per away event
  - Additional deduction for long away durations
  - Bonus for high online presence

**Score Ranges:**
- 75-100: Good standing
- 60-74: Needs improvement
- 40-59: High risk
- 0-39: Critical risk

### Risk Levels

**Low Risk (75-100 score)**
- Standard monitoring
- No action needed

**Medium Risk (60-74 score)**
- Increased monitoring
- Warning notification sent

**High Risk (40-59 score)**
- Enhanced monitoring
- Reduced visibility in listings
- Warning with improvement deadline

**Critical Risk (0-39 score)**
- Immediate review
- Possible suspension
- Admin investigation required

### AI Recommendations

**Low Risk:**
- Continue standard monitoring
- Activity within normal parameters

**Medium Risk:**
- Reminder about activity guidelines
- Monitor with increased frequency

**High Risk:**
- Send warning notification
- Reduce agent visibility
- Schedule review call

**Critical Risk:**
- Suspend pending investigation
- Contact agent for explanation
- Review recent call history

---

## 📊 **Performance Metrics Tracked**

1. **Total Calls:** Lifetime call count
2. **Completed Calls:** Successfully finished calls
3. **Average Rating:** Customer satisfaction (0-5 stars)
4. **Total Earnings:** Lifetime credits earned
5. **Average Call Duration:** Minutes per call
6. **Repeat Customers:** Loyal user count
7. **Gifts Received:** Virtual gifts from users
8. **Response Time:** Average time to accept call
9. **Online Hours:** Total time available
10. **Cancellation Rate:** Percentage of cancelled calls
11. **Popularity Score:** Calculated score (0-100)

---

## 💳 **Penalty Payment System**

### Payment Options

1. **Agent Credits**
   - Deduct from earned credits
   - Instant processing
   - No additional fees

2. **Credit/Debit Card**
   - External payment
   - Standard processing fees
   - Converted to credits

### Payment Process

1. **Penalty Notice**
   - Agent receives immediate notification
   - Penalty amount displayed
   - Time remaining shown

2. **Review Violations**
   - See all violations leading to penalty
   - View timestamps and durations
   - Understand severity levels

3. **Acknowledge Terms**
   - Must accept non-refundable terms
   - Commit to following guidelines
   - Understand escalation policy

4. **Process Payment**
   - Select payment method
   - Confirm amount
   - Complete transaction

5. **Account Reactivation**
   - Immediate access restored
   - Monitoring continues
   - Clean slate for 24-hour period

---

## 🛡️ **Transparency & Fairness**

### Agent Rights

✅ **View All Violations**
- Timestamp of each violation
- Duration of inactivity
- Type of violation (tab inactive, idle, etc.)

✅ **Real-Time Status Display**
- Current status (online/away/offline)
- Violation count for the day
- Warnings remaining

✅ **AI Monitoring Report Access**
- View activity score
- See suspicious patterns detected
- Read AI recommendations

✅ **Appeal Process**
- Contact support for review
- Provide evidence if applicable
- Request manual review

### Automated vs Manual Review

**Automated (AI):**
- Continuous monitoring
- Pattern detection
- Risk scoring
- Instant penalties for clear violations

**Manual (Admin):**
- Critical risk cases
- Repeated violations
- Agent appeals
- Permanent suspension decisions

---

## 📱 **UI Components**

### Agent Dashboard Features

1. **Level Badge**
   - Compact badge in sidebar
   - Full details in dedicated tab
   - Progress to next level

2. **Activity Monitor Tab**
   - Real-time status indicator
   - Violation counter
   - Warnings remaining
   - Guidelines reference

3. **Performance Tab**
   - Current level display
   - Dynamic rate calculator
   - Popularity score
   - Next level requirements
   - Progress bars for each metric

4. **Penalty Modal**
   - Violation summary
   - Payment options
   - Terms acknowledgment
   - Support contact

---

## 🚀 **Benefits for Platform**

✅ **Quality Assurance**
- Ensures agents are actively available
- Maintains high service standards
- Reduces user frustration

✅ **Fair Competition**
- Rewards top performers
- Transparent ranking system
- Merit-based advantages

✅ **Automation Prevention**
- AI detects bot behavior
- Prevents system gaming
- Protects platform integrity

✅ **Revenue Optimization**
- Dynamic pricing maximizes earnings
- Popular agents earn more
- Platform commission scales with performance

✅ **User Satisfaction**
- Agents are actually available when marked online
- Higher quality interactions
- Better overall experience

---

## 🔧 **Technical Implementation**

**Frontend:**
- React Context for state management
- Browser APIs for activity detection
- Real-time status updates
- Toast notifications for violations

**Activity Detection:**
- `document.visibilitychange` - Tab switching
- `mousemove`, `keypress`, `click` - User activity
- `setInterval` - Periodic checks
- Debouncing to prevent false positives

**AI Monitoring:**
- Statistical pattern analysis
- Behavioral modeling
- Risk scoring algorithms
- Recommendation engine

**Data Persistence (Supabase):**
- Violation records
- Penalty history
- Performance metrics
- AI monitoring reports

---

## 📈 **Success Metrics**

**For Agents:**
- Clear path to advancement
- Transparent performance tracking
- Higher earnings potential
- Fair and consistent enforcement

**For Users:**
- More reliable agent availability
- Higher quality service
- Better value for credits
- Improved satisfaction

**For Platform:**
- Higher retention rates
- Increased revenue
- Better reputation
- Scalable quality control

---

**Sapphire Chat** - Performance-Driven Agent Excellence 🌟
