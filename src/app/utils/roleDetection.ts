/**
 * 🔐 ROLE DETECTION SYSTEM
 * 
 * Automatically detects user role based on email address
 * for proper app redirection
 */

export type UserRole = 'user' | 'agent' | 'admin';

/**
 * Email patterns for role detection
 */
const ROLE_PATTERNS = {
  // Admin patterns (highest priority)
  admin: [
    '@admin.sapphirelive.com',
    '@megaadmin.sapphirelive.com',
    '@superadmin.sapphirelive.com',
    'admin@',
    'megaadmin@',
    'superadmin@',
    'sapphireadmin@',
  ],
  
  // Influencer/Agent patterns
  agent: [
    '@influencer.sapphirelive.com',
    '@agent.sapphirelive.com',
    '@host.sapphirelive.com',
    'influencer@',
    'agent@',
    'host@',
  ],
  
  // User patterns (lowest priority - default)
  user: [
    '@user.sapphirelive.com',
    '@sapphirelive.com',
  ]
};

/**
 * Detects user role from email address
 * 
 * @param email - User's email address
 * @returns Detected role (admin > agent > user)
 * 
 * @example
 * detectRoleFromEmail('admin@sapphirelive.com') // 'admin'
 * detectRoleFromEmail('influencer@gmail.com') // 'agent'
 * detectRoleFromEmail('john@gmail.com') // 'user'
 */
export function detectRoleFromEmail(email: string): UserRole {
  if (!email) {
    return 'user'; // Default to user if no email
  }

  const normalizedEmail = email.toLowerCase().trim();

  // Check admin patterns first (highest priority)
  for (const pattern of ROLE_PATTERNS.admin) {
    if (normalizedEmail.includes(pattern.toLowerCase())) {
      console.log(`🔐 Role Detection: ${email} → ADMIN (matched: ${pattern})`);
      return 'admin';
    }
  }

  // Check agent/influencer patterns
  for (const pattern of ROLE_PATTERNS.agent) {
    if (normalizedEmail.includes(pattern.toLowerCase())) {
      console.log(`🔐 Role Detection: ${email} → AGENT/INFLUENCER (matched: ${pattern})`);
      return 'agent';
    }
  }

  // Default to user
  console.log(`🔐 Role Detection: ${email} → USER (default)`);
  return 'user';
}

/**
 * Validates if email belongs to specified role
 * 
 * @param email - User's email address
 * @param expectedRole - Expected role
 * @returns true if email matches expected role
 */
export function validateEmailRole(email: string, expectedRole: UserRole): boolean {
  const detectedRole = detectRoleFromEmail(email);
  return detectedRole === expectedRole;
}

/**
 * Gets app redirect URL based on role
 * 
 * @param role - User role
 * @returns App identifier for routing
 */
export function getAppByRole(role: UserRole): string {
  const appMap = {
    user: 'UserApp',
    agent: 'InfluencerApp',
    admin: 'MegaAdminPanel'
  };
  
  return appMap[role];
}

/**
 * Pre-defined test accounts for each role
 */
export const TEST_ACCOUNTS = {
  admin: {
    email: 'admin@sapphirelive.com',
    password: 'admin123',
    role: 'admin' as UserRole,
    name: 'Mega Admin'
  },
  agent: {
    email: 'influencer@sapphirelive.com',
    password: 'influencer123',
    role: 'agent' as UserRole,
    name: 'Top Influencer'
  },
  user: {
    email: 'user@sapphirelive.com',
    password: 'user123',
    role: 'user' as UserRole,
    name: 'Regular User'
  }
};

/**
 * Get suggested email domain for role
 */
export function getSuggestedEmailDomain(role: UserRole): string {
  const domains = {
    admin: '@admin.sapphirelive.com',
    agent: '@influencer.sapphirelive.com',
    user: '@sapphirelive.com'
  };
  
  return domains[role];
}

/**
 * Auto-complete email based on role
 * 
 * @param username - Username part of email
 * @param role - Desired role
 * @returns Complete email address
 * 
 * @example
 * generateEmailForRole('john', 'admin') // 'john@admin.sapphirelive.com'
 */
export function generateEmailForRole(username: string, role: UserRole): string {
  const domain = getSuggestedEmailDomain(role);
  return `${username}${domain}`;
}

/**
 * Check if email needs role verification
 * (e.g., user trying to access admin with normal email)
 */
export function needsRoleVerification(email: string, attemptedRole: UserRole): boolean {
  const detectedRole = detectRoleFromEmail(email);
  
  // If trying to access higher privilege role with lower email
  const roleHierarchy = { user: 0, agent: 1, admin: 2 };
  
  return roleHierarchy[attemptedRole] > roleHierarchy[detectedRole];
}
