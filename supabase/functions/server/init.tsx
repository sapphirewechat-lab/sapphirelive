import * as kv from "./kv_store.tsx";
import * as auth from "./auth.tsx";
import * as sapphires from "./sapphires.tsx";

// Initialize demo accounts on server startup
export async function initializeDemoAccounts() {
  console.log('🚀 Initializing Sapphire Live demo accounts...');
  
  const demoAccounts = [
    { 
      email: 'user@sapphirelive.com', 
      password: 'demo123456',
      role: 'user' as const, 
      name: 'Demo User',
      initialSapphires: 500
    },
    { 
      email: 'influencer@sapphirelive.com', 
      password: 'demo123456',
      role: 'influencer' as const, 
      name: 'Demo Influencer',
      initialSapphires: 1000
    },
    { 
      email: 'admin@sapphirelive.com', 
      password: 'demo123456',
      role: 'admin' as const, 
      name: 'Demo Admin',
      initialSapphires: 10000
    },
  ];

  for (const account of demoAccounts) {
    try {
      // Check if user already exists by trying to get their data
      const existingUsers = await kv.getByPrefix('user:');
      const userExists = existingUsers.some((u: any) => u.email === account.email);

      if (userExists) {
        console.log(`✓ Demo account already exists: ${account.email}`);
        continue;
      }

      // Try to create the user
      const result = await auth.createUser(
        account.email,
        account.password,
        account.name,
        account.role
      );

      if (result.success && result.user) {
        // Store in KV
        await kv.set(`user:${result.user.id}`, {
          id: result.user.id,
          email: account.email,
          name: account.name,
          role: account.role,
          created_at: new Date().toISOString(),
          subscription: account.role === 'user' ? 'Basic' : null,
          credits: account.role === 'user' ? 100 : null,
          bio: `This is a demo ${account.role} account for testing Sapphire Live features.`,
          avatar: null,
          phone: null,
          location: null,
          verified: true
        });

        // Initialize Sapphires balance
        await sapphires.addSapphires(
          result.user.id,
          account.initialSapphires,
          'Initial demo balance',
          { source: 'demo_account_init', timestamp: new Date().toISOString() }
        );

        console.log(`✅ Created demo account: ${account.email} (${account.initialSapphires} 💎)`);
      } else {
        console.log(`⚠️  Failed to create demo account: ${account.email} - ${result.error}`);
      }
    } catch (error) {
      // Silently skip - account might already exist or there's a conflict
      // This is expected behavior and not an error
      console.log(`ℹ️  Skipped ${account.email} (likely already exists)`);
    }
  }
  
  console.log('✨ Demo account initialization complete!');
  console.log('');
  console.log('📝 DEMO CREDENTIALS:');
  console.log('   User:       user@sapphirelive.com / demo123456');
  console.log('   Influencer: influencer@sapphirelive.com / demo123456');
  console.log('   Admin:      admin@sapphirelive.com / demo123456');
  console.log('');
}
