// Unique ID Generation for Users and Agents

export interface UniqueId {
  prefix: 'USR' | 'AGT';
  timestamp: string;
  random: string;
  checksum: string;
}

/**
 * Generate a unique ID for users or agents
 * Format: PREFIX-YYYYMMDD-RANDOM-CHECKSUM
 * Example: USR-20241222-A7B9C2-X4
 */
export function generateUniqueId(type: 'user' | 'agent'): string {
  const prefix = type === 'user' ? 'USR' : 'AGT';
  
  // Timestamp component (YYYYMMDD)
  const now = new Date();
  const timestamp = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, '0'),
    String(now.getDate()).padStart(2, '0')
  ].join('');
  
  // Random component (6 alphanumeric characters)
  const random = generateRandomString(6);
  
  // Checksum (2 characters based on hash of other components)
  const checksum = generateChecksum(`${prefix}${timestamp}${random}`);
  
  return `${prefix}-${timestamp}-${random}-${checksum}`;
}

/**
 * Parse a unique ID into its components
 */
export function parseUniqueId(id: string): UniqueId | null {
  const parts = id.split('-');
  if (parts.length !== 4) return null;
  
  const [prefix, timestamp, random, checksum] = parts;
  
  if (prefix !== 'USR' && prefix !== 'AGT') return null;
  
  return {
    prefix: prefix as 'USR' | 'AGT',
    timestamp,
    random,
    checksum
  };
}

/**
 * Validate a unique ID
 */
export function validateUniqueId(id: string): boolean {
  const parsed = parseUniqueId(id);
  if (!parsed) return false;
  
  const expectedChecksum = generateChecksum(
    `${parsed.prefix}${parsed.timestamp}${parsed.random}`
  );
  
  return parsed.checksum === expectedChecksum;
}

/**
 * Get user type from ID
 */
export function getUserTypeFromId(id: string): 'user' | 'agent' | null {
  const parsed = parseUniqueId(id);
  if (!parsed) return null;
  
  return parsed.prefix === 'USR' ? 'user' : 'agent';
}

/**
 * Format ID for display with color coding
 */
export function formatIdForDisplay(id: string): {
  formatted: string;
  color: string;
  icon: string;
} {
  const type = getUserTypeFromId(id);
  
  if (type === 'user') {
    return {
      formatted: id,
      color: 'text-blue-600',
      icon: '👤'
    };
  } else if (type === 'agent') {
    return {
      formatted: id,
      color: 'text-purple-600',
      icon: '👨‍💼'
    };
  }
  
  return {
    formatted: id,
    color: 'text-gray-600',
    icon: '❓'
  };
}

// Helper functions
function generateRandomString(length: number): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let result = '';
  
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  
  return result;
}

function generateChecksum(input: string): string {
  // Simple checksum algorithm
  let hash = 0;
  for (let i = 0; i < input.length; i++) {
    const char = input.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32bit integer
  }
  
  // Convert to alphanumeric (2 characters)
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  const absHash = Math.abs(hash);
  const first = chars[absHash % chars.length];
  const second = chars[Math.floor(absHash / chars.length) % chars.length];
  
  return `${first}${second}`;
}

// Generate a batch of IDs (useful for testing)
export function generateBatchIds(type: 'user' | 'agent', count: number): string[] {
  const ids: string[] = [];
  for (let i = 0; i < count; i++) {
    ids.push(generateUniqueId(type));
  }
  return ids;
}

// Export for easier access
export const UniqueIdService = {
  generate: generateUniqueId,
  parse: parseUniqueId,
  validate: validateUniqueId,
  getUserType: getUserTypeFromId,
  formatForDisplay: formatIdForDisplay,
  generateBatch: generateBatchIds
};
