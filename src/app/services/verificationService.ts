/**
 * ✅ VERIFICATION SERVICE
 * 
 * Complete user/influencer verification system
 * 
 * FEATURES:
 * - Profile photo verification
 * - ID document verification
 * - Age verification (18+)
 * - Video selfie verification
 * - Phone number verification
 * - Email verification
 * - Address verification
 * - Bank account verification (for payouts)
 */

export type VerificationType = 
  | 'email'
  | 'phone'
  | 'photo'
  | 'id_document'
  | 'age'
  | 'video_selfie'
  | 'address'
  | 'bank_account';

export type VerificationStatus = 'not_started' | 'pending' | 'approved' | 'rejected' | 'expired';

export interface VerificationDocument {
  id: string;
  type: VerificationType;
  status: VerificationStatus;
  
  // Submitted data
  submittedAt?: Date;
  documentUrls?: string[]; // Photo URLs
  documentType?: 'passport' | 'drivers_license' | 'national_id';
  documentNumber?: string;
  
  // Video selfie
  videoUrl?: string;
  
  // Contact verification
  value?: string; // email/phone
  verificationCode?: string;
  codeExpiresAt?: Date;
  
  // Review
  reviewedAt?: Date;
  reviewedBy?: string;
  rejectionReason?: string;
  
  // Metadata
  metadata?: {
    fullName?: string;
    dateOfBirth?: string;
    address?: string;
    country?: string;
    bankName?: string;
    accountNumber?: string;
    [key: string]: any;
  };
  
  // Expiry
  expiresAt?: Date;
  
  createdAt: Date;
  updatedAt: Date;
}

export interface UserVerification {
  userId: string;
  
  // Overall status
  isVerified: boolean;
  verificationLevel: 'unverified' | 'basic' | 'standard' | 'advanced' | 'full';
  
  // Individual verifications
  verifications: {
    email: VerificationDocument;
    phone: VerificationDocument;
    photo: VerificationDocument;
    id_document: VerificationDocument;
    age: VerificationDocument;
    video_selfie: VerificationDocument;
    address: VerificationDocument;
    bank_account: VerificationDocument;
  };
  
  // Trust score (0-100)
  trustScore: number;
  
  // Badges
  badges: string[]; // e.g., ['verified', 'photo_verified', 'id_verified']
  
  // Dates
  firstVerifiedAt?: Date;
  lastVerificationAt?: Date;
}

class VerificationService {
  private userVerifications: Map<string, UserVerification> = new Map();
  private verificationCodes: Map<string, { code: string; expiresAt: Date }> = new Map();

  // ============================================
  // GET VERIFICATION STATUS
  // ============================================

  getUserVerification(userId: string): UserVerification {
    if (!this.userVerifications.has(userId)) {
      const verification: UserVerification = {
        userId,
        isVerified: false,
        verificationLevel: 'unverified',
        verifications: {
          email: this.createEmptyDocument('email'),
          phone: this.createEmptyDocument('phone'),
          photo: this.createEmptyDocument('photo'),
          id_document: this.createEmptyDocument('id_document'),
          age: this.createEmptyDocument('age'),
          video_selfie: this.createEmptyDocument('video_selfie'),
          address: this.createEmptyDocument('address'),
          bank_account: this.createEmptyDocument('bank_account'),
        },
        trustScore: 0,
        badges: [],
      };
      this.userVerifications.set(userId, verification);
    }
    return this.userVerifications.get(userId)!;
  }

  private createEmptyDocument(type: VerificationType): VerificationDocument {
    return {
      id: `ver_${type}_${Date.now()}`,
      type,
      status: 'not_started',
      createdAt: new Date(),
      updatedAt: new Date(),
    };
  }

  // ============================================
  // EMAIL VERIFICATION
  // ============================================

  sendEmailVerification(userId: string, email: string): void {
    const verification = this.getUserVerification(userId);
    const code = this.generateVerificationCode();
    
    // Store code
    this.verificationCodes.set(`email_${userId}`, {
      code,
      expiresAt: new Date(Date.now() + 30 * 60 * 1000), // 30 minutes
    });

    // Update document
    verification.verifications.email = {
      ...verification.verifications.email,
      status: 'pending',
      value: email,
      verificationCode: code,
      codeExpiresAt: new Date(Date.now() + 30 * 60 * 1000),
      submittedAt: new Date(),
      updatedAt: new Date(),
    };

    // In production, send actual email
    console.log(`[EMAIL] Verification code for ${email}: ${code}`);
  }

  verifyEmail(userId: string, code: string): boolean {
    const stored = this.verificationCodes.get(`email_${userId}`);
    
    if (!stored) {
      throw new Error('No verification code found');
    }

    if (new Date() > stored.expiresAt) {
      throw new Error('Verification code expired');
    }

    if (stored.code !== code) {
      throw new Error('Invalid verification code');
    }

    // Mark as verified
    const verification = this.getUserVerification(userId);
    verification.verifications.email.status = 'approved';
    verification.verifications.email.reviewedAt = new Date();
    verification.verifications.email.updatedAt = new Date();

    this.updateVerificationLevel(userId);
    return true;
  }

  // ============================================
  // PHONE VERIFICATION
  // ============================================

  sendPhoneVerification(userId: string, phone: string): void {
    const verification = this.getUserVerification(userId);
    const code = this.generateVerificationCode(6); // 6-digit code
    
    // Store code
    this.verificationCodes.set(`phone_${userId}`, {
      code,
      expiresAt: new Date(Date.now() + 10 * 60 * 1000), // 10 minutes
    });

    // Update document
    verification.verifications.phone = {
      ...verification.verifications.phone,
      status: 'pending',
      value: phone,
      verificationCode: code,
      codeExpiresAt: new Date(Date.now() + 10 * 60 * 1000),
      submittedAt: new Date(),
      updatedAt: new Date(),
    };

    // In production, send SMS via Twilio/SNS
    console.log(`[SMS] Verification code for ${phone}: ${code}`);
  }

  verifyPhone(userId: string, code: string): boolean {
    const stored = this.verificationCodes.get(`phone_${userId}`);
    
    if (!stored || new Date() > stored.expiresAt) {
      throw new Error('Verification code expired');
    }

    if (stored.code !== code) {
      throw new Error('Invalid verification code');
    }

    // Mark as verified
    const verification = this.getUserVerification(userId);
    verification.verifications.phone.status = 'approved';
    verification.verifications.phone.reviewedAt = new Date();
    verification.verifications.phone.updatedAt = new Date();

    this.updateVerificationLevel(userId);
    return true;
  }

  // ============================================
  // PHOTO VERIFICATION
  // ============================================

  submitPhotoVerification(userId: string, photoUrl: string): void {
    const verification = this.getUserVerification(userId);
    
    verification.verifications.photo = {
      ...verification.verifications.photo,
      status: 'pending',
      documentUrls: [photoUrl],
      submittedAt: new Date(),
      updatedAt: new Date(),
    };

    // In production, run AI verification or queue for manual review
    console.log(`[PHOTO] Submitted for verification: ${photoUrl}`);
  }

  // ============================================
  // ID DOCUMENT VERIFICATION
  // ============================================

  submitIDVerification(
    userId: string,
    documentType: 'passport' | 'drivers_license' | 'national_id',
    frontUrl: string,
    backUrl?: string,
    metadata?: {
      fullName: string;
      dateOfBirth: string;
      documentNumber: string;
      country: string;
    }
  ): void {
    const verification = this.getUserVerification(userId);
    
    const urls = [frontUrl];
    if (backUrl) urls.push(backUrl);

    verification.verifications.id_document = {
      ...verification.verifications.id_document,
      status: 'pending',
      documentType,
      documentUrls: urls,
      submittedAt: new Date(),
      updatedAt: new Date(),
      metadata,
    };

    // Check age
    if (metadata?.dateOfBirth) {
      const age = this.calculateAge(metadata.dateOfBirth);
      if (age >= 18) {
        verification.verifications.age.status = 'approved';
        verification.verifications.age.metadata = { age };
        verification.verifications.age.updatedAt = new Date();
      } else {
        verification.verifications.age.status = 'rejected';
        verification.verifications.age.rejectionReason = 'Must be 18 or older';
        verification.verifications.age.updatedAt = new Date();
      }
    }

    console.log(`[ID] Document submitted for verification`);
  }

  // ============================================
  // VIDEO SELFIE VERIFICATION
  // ============================================

  submitVideoSelfie(userId: string, videoUrl: string): void {
    const verification = this.getUserVerification(userId);
    
    verification.verifications.video_selfie = {
      ...verification.verifications.video_selfie,
      status: 'pending',
      videoUrl,
      submittedAt: new Date(),
      updatedAt: new Date(),
    };

    console.log(`[VIDEO] Selfie submitted for verification`);
  }

  // ============================================
  // ADDRESS VERIFICATION
  // ============================================

  submitAddressVerification(
    userId: string,
    documentUrl: string,
    address: string,
    country: string
  ): void {
    const verification = this.getUserVerification(userId);
    
    verification.verifications.address = {
      ...verification.verifications.address,
      status: 'pending',
      documentUrls: [documentUrl],
      submittedAt: new Date(),
      updatedAt: new Date(),
      metadata: { address, country },
    };

    console.log(`[ADDRESS] Document submitted for verification`);
  }

  // ============================================
  // BANK ACCOUNT VERIFICATION
  // ============================================

  submitBankVerification(
    userId: string,
    bankName: string,
    accountNumber: string,
    documentUrl: string
  ): void {
    const verification = this.getUserVerification(userId);
    
    verification.verifications.bank_account = {
      ...verification.verifications.bank_account,
      status: 'pending',
      documentUrls: [documentUrl],
      submittedAt: new Date(),
      updatedAt: new Date(),
      metadata: { bankName, accountNumber },
    };

    console.log(`[BANK] Account submitted for verification`);
  }

  // ============================================
  // ADMIN REVIEW
  // ============================================

  approveVerification(
    userId: string,
    type: VerificationType,
    adminId: string
  ): void {
    const verification = this.getUserVerification(userId);
    const doc = verification.verifications[type];

    doc.status = 'approved';
    doc.reviewedAt = new Date();
    doc.reviewedBy = adminId;
    doc.updatedAt = new Date();

    this.updateVerificationLevel(userId);
    this.updateTrustScore(userId);
  }

  rejectVerification(
    userId: string,
    type: VerificationType,
    reason: string,
    adminId: string
  ): void {
    const verification = this.getUserVerification(userId);
    const doc = verification.verifications[type];

    doc.status = 'rejected';
    doc.rejectionReason = reason;
    doc.reviewedAt = new Date();
    doc.reviewedBy = adminId;
    doc.updatedAt = new Date();

    this.updateVerificationLevel(userId);
    this.updateTrustScore(userId);
  }

  // ============================================
  // VERIFICATION LEVEL & TRUST SCORE
  // ============================================

  private updateVerificationLevel(userId: string): void {
    const verification = this.getUserVerification(userId);
    const approved = Object.values(verification.verifications)
      .filter(v => v.status === 'approved');

    if (approved.length === 0) {
      verification.verificationLevel = 'unverified';
    } else if (approved.length <= 2) {
      verification.verificationLevel = 'basic';
    } else if (approved.length <= 4) {
      verification.verificationLevel = 'standard';
    } else if (approved.length <= 6) {
      verification.verificationLevel = 'advanced';
    } else {
      verification.verificationLevel = 'full';
    }

    // Update overall verified status
    verification.isVerified = verification.verifications.email.status === 'approved' &&
                              verification.verifications.phone.status === 'approved' &&
                              verification.verifications.photo.status === 'approved';

    // Update badges
    verification.badges = [];
    if (verification.isVerified) verification.badges.push('verified');
    if (verification.verifications.photo.status === 'approved') verification.badges.push('photo_verified');
    if (verification.verifications.id_document.status === 'approved') verification.badges.push('id_verified');
    if (verification.verifications.video_selfie.status === 'approved') verification.badges.push('video_verified');
    if (verification.verificationLevel === 'full') verification.badges.push('fully_verified');

    // Update dates
    if (!verification.firstVerifiedAt && verification.isVerified) {
      verification.firstVerifiedAt = new Date();
    }
    if (approved.length > 0) {
      verification.lastVerificationAt = new Date();
    }
  }

  private updateTrustScore(userId: string): void {
    const verification = this.getUserVerification(userId);
    let score = 0;

    // Base score from verifications (80 points max)
    const weights: Record<VerificationType, number> = {
      email: 10,
      phone: 10,
      photo: 15,
      id_document: 20,
      age: 5,
      video_selfie: 10,
      address: 5,
      bank_account: 5,
    };

    Object.entries(verification.verifications).forEach(([type, doc]) => {
      if (doc.status === 'approved') {
        score += weights[type as VerificationType];
      }
    });

    // Bonus for quick verification (up to 10 points)
    if (verification.firstVerifiedAt) {
      const accountAge = Date.now() - verification.firstVerifiedAt.getTime();
      const daysToVerify = accountAge / (1000 * 60 * 60 * 24);
      if (daysToVerify <= 1) score += 10;
      else if (daysToVerify <= 3) score += 5;
    }

    // Bonus for maintaining verification (up to 10 points)
    if (verification.lastVerificationAt) {
      const daysSinceLastVerification = (Date.now() - verification.lastVerificationAt.getTime()) / (1000 * 60 * 60 * 24);
      if (daysSinceLastVerification <= 30) score += 10;
      else if (daysSinceLastVerification <= 90) score += 5;
    }

    verification.trustScore = Math.min(100, score);
  }

  // ============================================
  // HELPERS
  // ============================================

  private generateVerificationCode(length: number = 6): string {
    return Math.floor(Math.random() * Math.pow(10, length))
      .toString()
      .padStart(length, '0');
  }

  private calculateAge(dateOfBirth: string): number {
    const birthDate = new Date(dateOfBirth);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    
    return age;
  }

  // Check if user meets verification requirement
  meetsRequirement(userId: string, requirement: 'basic' | 'standard' | 'advanced' | 'full'): boolean {
    const verification = this.getUserVerification(userId);
    const levels = ['unverified', 'basic', 'standard', 'advanced', 'full'];
    const userLevelIndex = levels.indexOf(verification.verificationLevel);
    const requiredIndex = levels.indexOf(requirement);
    
    return userLevelIndex >= requiredIndex;
  }

  // Get pending verifications for admin
  getPendingVerifications(): Array<{
    userId: string;
    type: VerificationType;
    submittedAt: Date;
  }> {
    const pending: Array<{ userId: string; type: VerificationType; submittedAt: Date }> = [];

    this.userVerifications.forEach((verification, userId) => {
      Object.entries(verification.verifications).forEach(([type, doc]) => {
        if (doc.status === 'pending' && doc.submittedAt) {
          pending.push({
            userId,
            type: type as VerificationType,
            submittedAt: doc.submittedAt,
          });
        }
      });
    });

    return pending.sort((a, b) => a.submittedAt.getTime() - b.submittedAt.getTime());
  }
}

export const verificationService = new VerificationService();
