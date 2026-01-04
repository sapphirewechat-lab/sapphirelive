import * as kv from "./kv_store.tsx";

// Sapphires wallet management functions

export async function getSapphiresBalance(userId: string): Promise<number> {
  const wallet = await kv.get(`sapphires:${userId}`);
  return wallet?.balance || 0;
}

export async function addSapphires(
  userId: string,
  amount: number,
  reason: string,
  metadata?: any
): Promise<{ success: boolean; balance: number; transaction?: any }> {
  try {
    const currentBalance = await getSapphiresBalance(userId);
    const newBalance = currentBalance + amount;

    // Update balance
    await kv.set(`sapphires:${userId}`, {
      userId,
      balance: newBalance,
      lastUpdated: new Date().toISOString(),
    });

    // Create transaction record
    const transactionId = `sapphire_tx:${Date.now()}-${userId}`;
    const transaction = {
      id: transactionId,
      userId,
      type: "credit",
      amount,
      reason,
      metadata,
      balanceBefore: currentBalance,
      balanceAfter: newBalance,
      timestamp: new Date().toISOString(),
    };

    await kv.set(transactionId, transaction);

    return { success: true, balance: newBalance, transaction };
  } catch (error) {
    console.error("Error adding sapphires:", error);
    return { success: false, balance: 0 };
  }
}

export async function deductSapphires(
  userId: string,
  amount: number,
  reason: string,
  metadata?: any
): Promise<{ success: boolean; balance: number; error?: string; transaction?: any }> {
  try {
    const currentBalance = await getSapphiresBalance(userId);

    if (currentBalance < amount) {
      return {
        success: false,
        balance: currentBalance,
        error: "Insufficient sapphires balance",
      };
    }

    const newBalance = currentBalance - amount;

    // Update balance
    await kv.set(`sapphires:${userId}`, {
      userId,
      balance: newBalance,
      lastUpdated: new Date().toISOString(),
    });

    // Create transaction record
    const transactionId = `sapphire_tx:${Date.now()}-${userId}`;
    const transaction = {
      id: transactionId,
      userId,
      type: "debit",
      amount,
      reason,
      metadata,
      balanceBefore: currentBalance,
      balanceAfter: newBalance,
      timestamp: new Date().toISOString(),
    };

    await kv.set(transactionId, transaction);

    return { success: true, balance: newBalance, transaction };
  } catch (error) {
    console.error("Error deducting sapphires:", error);
    return { success: false, balance: 0, error: "Failed to deduct sapphires" };
  }
}

export async function transferSapphires(
  fromUserId: string,
  toUserId: string,
  amount: number,
  reason: string,
  metadata?: any
): Promise<{ success: boolean; error?: string }> {
  try {
    // Deduct from sender
    const deductResult = await deductSapphires(
      fromUserId,
      amount,
      `Transfer to ${toUserId}: ${reason}`,
      { ...metadata, transferTo: toUserId }
    );

    if (!deductResult.success) {
      return { success: false, error: deductResult.error };
    }

    // Add to receiver
    await addSapphires(
      toUserId,
      amount,
      `Transfer from ${fromUserId}: ${reason}`,
      { ...metadata, transferFrom: fromUserId }
    );

    return { success: true };
  } catch (error) {
    console.error("Error transferring sapphires:", error);
    return { success: false, error: "Failed to transfer sapphires" };
  }
}

export async function getSapphiresTransactionHistory(
  userId: string,
  limit: number = 50
): Promise<any[]> {
  try {
    const allTransactions = await kv.getByPrefix("sapphire_tx:");
    const userTransactions = allTransactions
      .filter((tx: any) => tx.userId === userId)
      .sort((a: any, b: any) => 
        new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
      )
      .slice(0, limit);

    return userTransactions;
  } catch (error) {
    console.error("Error getting transaction history:", error);
    return [];
  }
}
