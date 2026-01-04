// Daily Check-In Reward System

export interface CheckInRecord {
  userId: string;
  date: string; // YYYY-MM-DD
  day: number; // Day in current streak (1-30)
  coinsEarned: number;
  timestamp: Date;
}

export interface CheckInStreak {
  userId: string;
  currentStreak: number;
  longestStreak: number;
  totalCheckIns: number;
  lastCheckInDate: string;
  nextRewardAt: number; // Days until next milestone
}

export interface CheckInReward {
  day: number;
  coins: number;
  isMilestone: boolean;
  title: string;
  description: string;
  icon: string;
}

// Reward structure
export const CHECK_IN_REWARDS: CheckInReward[] = [
  // Daily rewards (Days 1-6)
  { day: 1, coins: 10, isMilestone: false, title: 'Day 1', description: 'First check-in!', icon: '🎁' },
  { day: 2, coins: 15, isMilestone: false, title: 'Day 2', description: 'Keep it up!', icon: '🎯' },
  { day: 3, coins: 20, isMilestone: false, title: 'Day 3', description: 'Great progress!', icon: '⭐' },
  { day: 4, coins: 25, isMilestone: false, title: 'Day 4', description: 'On a roll!', icon: '🔥' },
  { day: 5, coins: 30, isMilestone: false, title: 'Day 5', description: 'Almost there!', icon: '💪' },
  { day: 6, coins: 35, isMilestone: false, title: 'Day 6', description: 'One more day!', icon: '🚀' },
  
  // Week 1 Milestone (Day 7)
  { day: 7, coins: 100, isMilestone: true, title: '7-Day Streak!', description: 'Weekly Champion', icon: '👑' },
  
  // Daily rewards (Days 8-14)
  { day: 8, coins: 40, isMilestone: false, title: 'Day 8', description: 'Second week!', icon: '✨' },
  { day: 9, coins: 45, isMilestone: false, title: 'Day 9', description: 'Incredible!', icon: '💎' },
  { day: 10, coins: 50, isMilestone: false, title: 'Day 10', description: 'Double digits!', icon: '🎊' },
  { day: 11, coins: 55, isMilestone: false, title: 'Day 11', description: 'Unstoppable!', icon: '⚡' },
  { day: 12, coins: 60, isMilestone: false, title: 'Day 12', description: 'Amazing streak!', icon: '🌟' },
  { day: 13, coins: 65, isMilestone: false, title: 'Day 13', description: 'Lucky 13!', icon: '🍀' },
  { day: 14, coins: 70, isMilestone: false, title: 'Day 14', description: '2 weeks strong!', icon: '💫' },
  
  // Week 2+ Milestone (Day 15)
  { day: 15, coins: 200, isMilestone: true, title: '15-Day Streak!', description: 'Dedication Master', icon: '🏆' },
  
  // Daily rewards (Days 16-22)
  { day: 16, coins: 75, isMilestone: false, title: 'Day 16', description: 'Superstar!', icon: '🌠' },
  { day: 17, coins: 80, isMilestone: false, title: 'Day 17', description: 'Legend!', icon: '🎖️' },
  { day: 18, coins: 85, isMilestone: false, title: 'Day 18', description: 'Elite status!', icon: '🏅' },
  { day: 19, coins: 90, isMilestone: false, title: 'Day 19', description: 'Champion!', icon: '🥇' },
  { day: 20, coins: 95, isMilestone: false, title: 'Day 20', description: '20 days!', icon: '🎆' },
  { day: 21, coins: 100, isMilestone: false, title: 'Day 21', description: '3 weeks!', icon: '🎇' },
  { day: 22, coins: 105, isMilestone: false, title: 'Day 22', description: 'Phenomenal!', icon: '✨' },
  
  // Week 3+ Milestone (Day 23)
  { day: 23, coins: 300, isMilestone: true, title: '23-Day Streak!', description: 'Commitment Legend', icon: '💎' },
  
  // Daily rewards (Days 24-29)
  { day: 24, coins: 110, isMilestone: false, title: 'Day 24', description: 'Almost there!', icon: '🌈' },
  { day: 25, coins: 115, isMilestone: false, title: 'Day 25', description: '25 days!', icon: '🎨' },
  { day: 26, coins: 120, isMilestone: false, title: 'Day 26', description: 'So close!', icon: '🎭' },
  { day: 27, coins: 125, isMilestone: false, title: 'Day 27', description: '3 days left!', icon: '🎪' },
  { day: 28, coins: 130, isMilestone: false, title: 'Day 28', description: '2 days left!', icon: '🎬' },
  { day: 29, coins: 135, isMilestone: false, title: 'Day 29', description: 'One more day!', icon: '🎯' },
  
  // Month Milestone (Day 30)
  { day: 30, coins: 500, isMilestone: true, title: '30-Day Streak!', description: 'Ultimate Champion', icon: '👑' },
];

class DailyCheckInService {
  // Check if user can check in today
  async canCheckInToday(userId: string): Promise<boolean> {
    try {
      const today = this.getTodayString();
      
      // In production, check database
      const response = await fetch(`/api/checkin/can-checkin/${userId}`);
      
      if (!response.ok) {
        // Fallback for demo
        const lastCheckIn = localStorage.getItem(`lastCheckIn_${userId}`);
        return lastCheckIn !== today;
      }
      
      const data = await response.json();
      return data.canCheckIn;
    } catch (error) {
      // Demo fallback
      const today = this.getTodayString();
      const lastCheckIn = localStorage.getItem(`lastCheckIn_${userId}`);
      return lastCheckIn !== today;
    }
  }

  // Check if user has checked in today (opposite of canCheckInToday)
  async hasCheckedIn(userId: string): Promise<boolean> {
    const canCheckIn = await this.canCheckInToday(userId);
    return !canCheckIn;
  }

  // Perform check-in
  async checkIn(userId: string): Promise<CheckInRecord> {
    try {
      const canCheckIn = await this.canCheckInToday(userId);
      
      if (!canCheckIn) {
        throw new Error('Already checked in today');
      }

      const streak = await this.getStreak(userId);
      const today = this.getTodayString();
      const yesterday = this.getYesterdayString();
      
      // Calculate current day in streak
      let currentDay: number;
      if (streak.lastCheckInDate === yesterday) {
        // Continue streak
        currentDay = (streak.currentStreak % 30) + 1;
      } else if (streak.lastCheckInDate === today) {
        // Already checked in today
        throw new Error('Already checked in today');
      } else {
        // Streak broken, start over
        currentDay = 1;
      }

      // Get reward for current day
      const reward = CHECK_IN_REWARDS.find(r => r.day === currentDay) || CHECK_IN_REWARDS[0];

      const checkInRecord: CheckInRecord = {
        userId,
        date: today,
        day: currentDay,
        coinsEarned: reward.coins,
        timestamp: new Date(),
      };

      // Save to database (in production)
      await fetch('/api/checkin/check-in', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(checkInRecord),
      });

      // Update localStorage for demo
      localStorage.setItem(`lastCheckIn_${userId}`, today);
      localStorage.setItem(`checkInStreak_${userId}`, JSON.stringify({
        currentStreak: streak.lastCheckInDate === yesterday ? streak.currentStreak + 1 : 1,
        longestStreak: Math.max(streak.longestStreak, streak.lastCheckInDate === yesterday ? streak.currentStreak + 1 : 1),
        totalCheckIns: streak.totalCheckIns + 1,
        lastCheckInDate: today,
      }));

      return checkInRecord;
    } catch (error) {
      console.error('Check-in error:', error);
      throw error;
    }
  }

  // Get user's check-in streak
  async getStreak(userId: string): Promise<CheckInStreak> {
    try {
      const response = await fetch(`/api/checkin/streak/${userId}`);
      
      if (!response.ok) {
        // Fallback for demo
        return this.getDemoStreak(userId);
      }
      
      return await response.json();
    } catch (error) {
      // Demo fallback
      return this.getDemoStreak(userId);
    }
  }

  // Get check-in history (last 30 days)
  async getHistory(userId: string, days: number = 30): Promise<CheckInRecord[]> {
    try {
      const response = await fetch(`/api/checkin/history/${userId}?days=${days}`);
      
      if (!response.ok) {
        return [];
      }
      
      return await response.json();
    } catch (error) {
      return [];
    }
  }

  // Get next milestone info
  getNextMilestone(currentDay: number): CheckInReward | null {
    const milestones = CHECK_IN_REWARDS.filter(r => r.isMilestone && r.day > currentDay);
    return milestones.length > 0 ? milestones[0] : null;
  }

  // Get total coins earned from check-ins
  async getTotalCoinsEarned(userId: string): Promise<number> {
    try {
      const history = await this.getHistory(userId);
      return history.reduce((total, record) => total + record.coinsEarned, 0);
    } catch (error) {
      return 0;
    }
  }

  // Helper: Get today's date string
  private getTodayString(): string {
    return new Date().toISOString().split('T')[0];
  }

  // Helper: Get yesterday's date string
  private getYesterdayString(): string {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    return yesterday.toISOString().split('T')[0];
  }

  // Helper: Get demo streak data
  private getDemoStreak(userId: string): CheckInStreak {
    const saved = localStorage.getItem(`checkInStreak_${userId}`);
    
    if (saved) {
      return JSON.parse(saved);
    }

    return {
      userId,
      currentStreak: 0,
      longestStreak: 0,
      totalCheckIns: 0,
      lastCheckInDate: '',
      nextRewardAt: 7,
    };
  }

  // Get calendar data for current month
  async getCalendarData(userId: string): Promise<{
    date: string;
    checkedIn: boolean;
    day?: number;
    coins?: number;
  }[]> {
    const today = new Date();
    const year = today.getFullYear();
    const month = today.getMonth();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    
    const history = await this.getHistory(userId);
    const historyMap = new Map(history.map(h => [h.date, h]));
    
    const calendar = [];
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day).toISOString().split('T')[0];
      const record = historyMap.get(date);
      
      calendar.push({
        date,
        checkedIn: !!record,
        day: record?.day,
        coins: record?.coinsEarned,
      });
    }
    
    return calendar;
  }
}

export const dailyCheckInService = new DailyCheckInService();