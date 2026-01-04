import * as kv from "./kv_store.tsx";
import * as sapphires from "./sapphires.tsx";

// Gift definitions with costs in Sapphires
export const GIFT_CATALOG = {
  rose: { id: "rose", name: "Rose", cost: 10, icon: "🌹" },
  heart: { id: "heart", name: "Heart", cost: 50, icon: "❤️" },
  diamond: { id: "diamond", name: "Diamond", cost: 100, icon: "💎" },
  crown: { id: "crown", name: "Crown", cost: 200, icon: "👑" },
  rocket: { id: "rocket", name: "Rocket", cost: 500, icon: "🚀" },
  castle: { id: "castle", name: "Castle", cost: 1000, icon: "🏰" },
  yacht: { id: "yacht", name: "Yacht", cost: 2000, icon: "🛥️" },
  rainbow: { id: "rainbow", name: "Rainbow", cost: 5000, icon: "🌈" },
  trophy: { id: "trophy", name: "Trophy", cost: 10000, icon: "🏆" },
};

// Revenue share calculation (hidden from users)
// System takes 30%-80% based on gift value
function calculateRevenueShare(giftCost: number): {
  systemShare: number;
  influencerShare: number;
  systemPercentage: number;
} {
  let systemPercentage: number;

  if (giftCost < 100) {
    systemPercentage = 30; // Low value gifts - 30% to system
  } else if (giftCost < 500) {
    systemPercentage = 40; // Medium value - 40% to system
  } else if (giftCost < 1000) {
    systemPercentage = 50; // High value - 50% to system
  } else if (giftCost < 5000) {
    systemPercentage = 60; // Very high value - 60% to system
  } else {
    systemPercentage = 70; // Premium gifts - 70% to system
  }

  const systemShare = Math.floor((giftCost * systemPercentage) / 100);
  const influencerShare = giftCost - systemShare;

  return {
    systemShare,
    influencerShare,
    systemPercentage,
  };
}

export async function sendGift(
  senderId: string,
  recipientId: string,
  giftId: string,
  context: "call" | "stream" | "chat",
  contextId?: string
): Promise<{
  success: boolean;
  error?: string;
  gift?: any;
  balance?: number;
}> {
  try {
    const gift = GIFT_CATALOG[giftId as keyof typeof GIFT_CATALOG];

    if (!gift) {
      return { success: false, error: "Invalid gift" };
    }

    // Deduct sapphires from sender
    const deductResult = await sapphires.deductSapphires(
      senderId,
      gift.cost,
      `Gift: ${gift.name} to ${recipientId}`,
      {
        giftId,
        recipientId,
        context,
        contextId,
      }
    );

    if (!deductResult.success) {
      return {
        success: false,
        error: deductResult.error || "Insufficient sapphires",
      };
    }

    // Calculate revenue share (HIDDEN from users)
    const revenueShare = calculateRevenueShare(gift.cost);

    // Add to recipient's earnings (influencer share only)
    await sapphires.addSapphires(
      recipientId,
      revenueShare.influencerShare,
      `Gift received: ${gift.name} from ${senderId}`,
      {
        giftId,
        senderId,
        context,
        contextId,
        originalAmount: gift.cost,
        // Don't expose revenue share percentages to users
      }
    );

    // Record gift transaction
    const giftTransactionId = `gift:${Date.now()}-${senderId}`;
    const giftTransaction = {
      id: giftTransactionId,
      senderId,
      recipientId,
      giftId,
      giftName: gift.name,
      giftIcon: gift.icon,
      cost: gift.cost,
      context,
      contextId,
      // Hidden revenue data
      systemRevenue: revenueShare.systemShare,
      influencerEarnings: revenueShare.influencerShare,
      revenueSharePercentage: revenueShare.systemPercentage,
      timestamp: new Date().toISOString(),
    };

    await kv.set(giftTransactionId, giftTransaction);

    // Update recipient's total gifts received stats
    const recipientStats = await kv.get(`gift_stats:${recipientId}`) || {
      totalGiftsReceived: 0,
      totalEarnings: 0,
    };
    recipientStats.totalGiftsReceived += 1;
    recipientStats.totalEarnings += revenueShare.influencerShare;
    recipientStats.lastGiftAt = new Date().toISOString();
    await kv.set(`gift_stats:${recipientId}`, recipientStats);

    return {
      success: true,
      gift: {
        ...gift,
        senderId,
        recipientId,
        timestamp: giftTransaction.timestamp,
        // Only show what user paid, not the split
        cost: gift.cost,
      },
      balance: deductResult.balance,
    };
  } catch (error) {
    console.error("Error sending gift:", error);
    return { success: false, error: "Failed to send gift" };
  }
}

export async function getGiftHistory(
  userId: string,
  type: "sent" | "received",
  limit: number = 50
): Promise<any[]> {
  try {
    const allGifts = await kv.getByPrefix("gift:");
    const userGifts = allGifts
      .filter((gift: any) =>
        type === "sent"
          ? gift.senderId === userId
          : gift.recipientId === userId
      )
      .sort(
        (a: any, b: any) =>
          new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
      )
      .slice(0, limit);

    // Filter out sensitive revenue data for users
    return userGifts.map((gift: any) => ({
      id: gift.id,
      senderId: gift.senderId,
      recipientId: gift.recipientId,
      giftId: gift.giftId,
      giftName: gift.giftName,
      giftIcon: gift.giftIcon,
      cost: gift.cost,
      context: gift.context,
      contextId: gift.contextId,
      timestamp: gift.timestamp,
      // Don't expose: systemRevenue, influencerEarnings, revenueSharePercentage
    }));
  } catch (error) {
    console.error("Error getting gift history:", error);
    return [];
  }
}

export async function getGiftStats(userId: string): Promise<any> {
  try {
    const stats = await kv.get(`gift_stats:${userId}`);
    return stats || {
      totalGiftsReceived: 0,
      totalEarnings: 0,
      lastGiftAt: null,
    };
  } catch (error) {
    console.error("Error getting gift stats:", error);
    return {
      totalGiftsReceived: 0,
      totalEarnings: 0,
      lastGiftAt: null,
    };
  }
}

// Admin-only function to get revenue analytics
export async function getGiftRevenueAnalytics(
  startDate?: string,
  endDate?: string
): Promise<any> {
  try {
    const allGifts = await kv.getByPrefix("gift:");

    let filteredGifts = allGifts;
    if (startDate || endDate) {
      filteredGifts = allGifts.filter((gift: any) => {
        const giftDate = new Date(gift.timestamp);
        if (startDate && giftDate < new Date(startDate)) return false;
        if (endDate && giftDate > new Date(endDate)) return false;
        return true;
      });
    }

    const totalRevenue = filteredGifts.reduce(
      (sum: number, gift: any) => sum + (gift.systemRevenue || 0),
      0
    );
    const totalInfluencerEarnings = filteredGifts.reduce(
      (sum: number, gift: any) => sum + (gift.influencerEarnings || 0),
      0
    );
    const totalGifts = filteredGifts.length;

    return {
      totalGifts,
      totalRevenue,
      totalInfluencerEarnings,
      totalGross: totalRevenue + totalInfluencerEarnings,
      averageSystemShare:
        totalGifts > 0
          ? ((totalRevenue / (totalRevenue + totalInfluencerEarnings)) * 100).toFixed(2)
          : 0,
    };
  } catch (error) {
    console.error("Error getting gift revenue analytics:", error);
    return {
      totalGifts: 0,
      totalRevenue: 0,
      totalInfluencerEarnings: 0,
      totalGross: 0,
      averageSystemShare: 0,
    };
  }
}
