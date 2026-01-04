import { useState, useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import {
  Camera,
  Upload,
  CheckCircle,
  XCircle,
  AlertCircle,
  Shield,
  CreditCard,
  IdCard,
  Image as ImageIcon,
  Trash2,
  Eye,
  Lock
} from 'lucide-react';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'motion/react';

interface VerificationStatus {
  profilePhoto: 'pending' | 'verified' | 'rejected' | null;
  additionalPhotos: number;
  bankAccount: 'pending' | 'verified' | 'rejected' | null;
  idVerification: 'pending' | 'verified' | 'rejected' | null;
  overallStatus: 'incomplete' | 'pending' | 'verified' | 'rejected';
}

interface AgentVerificationProps {
  agentId: string;
  onVerificationComplete?: () => void;
}

export function AgentVerification({ agentId, onVerificationComplete }: AgentVerificationProps) {
  const [verificationStatus, setVerificationStatus] = useState<VerificationStatus>({
    profilePhoto: null,
    additionalPhotos: 0,
    bankAccount: null,
    idVerification: null,
    overallStatus: 'incomplete'
  });

  const [uploading, setUploading] = useState(false);
  const [profilePhoto, setProfilePhoto] = useState<string | null>(null);
  const [additionalPhotos, setAdditionalPhotos] = useState<string[]>([]);
  const [bankDetails, setBankDetails] = useState({
    accountHolder: '',
    accountNumber: '',
    bankName: '',
    routingNumber: '',
    swiftCode: ''
  });
  const [idDetails, setIdDetails] = useState({
    idType: 'passport',
    idNumber: '',
    frontImage: null as string | null,
    backImage: null as string | null
  });

  const profilePhotoRef = useRef<HTMLInputElement>(null);
  const additionalPhotoRef = useRef<HTMLInputElement>(null);
  const idFrontRef = useRef<HTMLInputElement>(null);
  const idBackRef = useRef<HTMLInputElement>(null);

  const handleProfilePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast.error('Photo must be less than 5MB');
        return;
      }

      if (!file.type.startsWith('image/')) {
        toast.error('Please upload an image file');
        return;
      }

      setUploading(true);
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfilePhoto(reader.result as string);
        setVerificationStatus(prev => ({
          ...prev,
          profilePhoto: 'pending'
        }));
        setUploading(false);
        toast.success('Profile photo uploaded! Verification pending...');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAdditionalPhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    
    if (additionalPhotos.length + files.length > 10) {
      toast.error('Maximum 10 additional photos allowed');
      return;
    }

    files.forEach(file => {
      if (file.size > 5 * 1024 * 1024) {
        toast.error(`${file.name} is too large (max 5MB)`);
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        setAdditionalPhotos(prev => [...prev, reader.result as string]);
        setVerificationStatus(prev => ({
          ...prev,
          additionalPhotos: prev.additionalPhotos + 1
        }));
      };
      reader.readAsDataURL(file);
    });

    toast.success(`${files.length} photo(s) added`);
  };

  const handleIdImageUpload = (type: 'front' | 'back', e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast.error('Image must be less than 5MB');
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        setIdDetails(prev => ({
          ...prev,
          [`${type}Image`]: reader.result as string
        }));
        toast.success(`ID ${type} uploaded`);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleBankAccountSubmit = () => {
    if (!bankDetails.accountHolder || !bankDetails.accountNumber || !bankDetails.bankName) {
      toast.error('Please fill all required bank details');
      return;
    }

    setVerificationStatus(prev => ({
      ...prev,
      bankAccount: 'pending'
    }));
    toast.success('Bank account submitted for verification');
  };

  const handleIdVerificationSubmit = () => {
    if (!idDetails.idNumber || !idDetails.frontImage) {
      toast.error('Please provide ID number and front image');
      return;
    }

    setVerificationStatus(prev => ({
      ...prev,
      idVerification: 'pending'
    }));
    toast.success('ID submitted for verification');
  };

  const removeAdditionalPhoto = (index: number) => {
    setAdditionalPhotos(prev => prev.filter((_, i) => i !== index));
    setVerificationStatus(prev => ({
      ...prev,
      additionalPhotos: Math.max(0, prev.additionalPhotos - 1)
    }));
  };

  const getVerificationProgress = () => {
    let progress = 0;
    if (verificationStatus.profilePhoto === 'verified') progress += 40;
    else if (verificationStatus.profilePhoto === 'pending') progress += 20;
    
    if (verificationStatus.bankAccount === 'verified') progress += 30;
    else if (verificationStatus.bankAccount === 'pending') progress += 15;
    
    if (verificationStatus.idVerification === 'verified') progress += 30;
    else if (verificationStatus.idVerification === 'pending') progress += 15;
    
    return progress;
  };

  const StatusIcon = ({ status }: { status: VerificationStatus['profilePhoto'] }) => {
    if (status === 'verified') return <CheckCircle className="w-5 h-5 text-green-500" />;
    if (status === 'pending') return <AlertCircle className="w-5 h-5 text-yellow-500" />;
    if (status === 'rejected') return <XCircle className="w-5 h-5 text-red-500" />;
    return <AlertCircle className="w-5 h-5 text-gray-400" />;
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 p-6">
      {/* Header */}
      <Card className="bg-gradient-to-br from-purple-900/50 to-pink-900/50 border-purple-500/30">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-2xl text-white flex items-center gap-2">
                <Shield className="w-6 h-6" />
                Influencer Verification
              </CardTitle>
              <CardDescription className="text-purple-200">
                Complete all verification steps to start earning
              </CardDescription>
            </div>
            <Badge className={`
              ${getVerificationProgress() === 100 ? 'bg-green-600' : 
                getVerificationProgress() >= 50 ? 'bg-yellow-600' : 'bg-gray-600'}
              text-white px-4 py-2 text-lg
            `}>
              {getVerificationProgress()}% Complete
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <Progress value={getVerificationProgress()} className="h-3" />
        </CardContent>
      </Card>

      {/* Profile Photo - MANDATORY */}
      <Card className={`border-2 ${!verificationStatus.profilePhoto ? 'border-red-500 shadow-lg shadow-red-500/20' : 'border-purple-500/30'}`}>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span className="flex items-center gap-2">
              <Camera className="w-5 h-5" />
              Profile Photo (Required)
            </span>
            <div className="flex items-center gap-2">
              <Badge variant="destructive">MANDATORY</Badge>
              <StatusIcon status={verificationStatus.profilePhoto} />
            </div>
          </CardTitle>
          <CardDescription>
            Upload a clear, recent photo of yourself. This will be your main profile picture.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-col items-center gap-4">
            {profilePhoto ? (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="relative"
              >
                <img
                  src={profilePhoto}
                  alt="Profile"
                  className="w-48 h-48 rounded-full object-cover border-4 border-purple-500"
                />
                <Button
                  variant="outline"
                  size="sm"
                  className="absolute bottom-2 right-2"
                  onClick={() => profilePhotoRef.current?.click()}
                >
                  <Upload className="w-4 h-4 mr-2" />
                  Change
                </Button>
              </motion.div>
            ) : (
              <div
                onClick={() => profilePhotoRef.current?.click()}
                className="w-48 h-48 rounded-full border-4 border-dashed border-purple-500 flex flex-col items-center justify-center cursor-pointer hover:bg-purple-900/20 transition-colors"
              >
                <Camera className="w-12 h-12 text-purple-500 mb-2" />
                <p className="text-purple-400 font-semibold">Upload Photo</p>
              </div>
            )}

            <input
              ref={profilePhotoRef}
              type="file"
              accept="image/*"
              onChange={handleProfilePhotoUpload}
              className="hidden"
            />

            <div className="text-sm text-gray-400 space-y-1">
              <p>✓ Clear face visible (no sunglasses, masks)</p>
              <p>✓ Good lighting, recent photo</p>
              <p>✓ Maximum 5MB, JPG/PNG format</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Additional Photos - OPTIONAL */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span className="flex items-center gap-2">
              <ImageIcon className="w-5 h-5" />
              Additional Photos (Optional)
            </span>
            <Badge variant="outline">{additionalPhotos.length}/10 photos</Badge>
          </CardTitle>
          <CardDescription>
            Add more photos to increase your profile attractiveness. Up to 10 photos allowed.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <AnimatePresence>
              {additionalPhotos.map((photo, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0 }}
                  className="relative group aspect-square"
                >
                  <img
                    src={photo}
                    alt={`Additional ${index + 1}`}
                    className="w-full h-full object-cover rounded-lg border-2 border-purple-500/30"
                  />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center gap-2">
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => removeAdditionalPhoto(index)}
                      className="text-white hover:text-red-500"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {additionalPhotos.length < 10 && (
              <div
                onClick={() => additionalPhotoRef.current?.click()}
                className="aspect-square border-2 border-dashed border-purple-500/50 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:bg-purple-900/20 transition-colors"
              >
                <Upload className="w-8 h-8 text-purple-500 mb-2" />
                <p className="text-xs text-purple-400">Add Photo</p>
              </div>
            )}
          </div>

          <input
            ref={additionalPhotoRef}
            type="file"
            accept="image/*"
            multiple
            onChange={handleAdditionalPhotoUpload}
            className="hidden"
          />
        </CardContent>
      </Card>

      {/* Bank Account Verification */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span className="flex items-center gap-2">
              <CreditCard className="w-5 h-5" />
              Bank Account Verification
            </span>
            <div className="flex items-center gap-2">
              <Badge variant="destructive">MANDATORY</Badge>
              <StatusIcon status={verificationStatus.bankAccount} />
            </div>
          </CardTitle>
          <CardDescription>
            Add your bank account to receive payments. All information is encrypted and secure.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="accountHolder">Account Holder Name *</Label>
              <Input
                id="accountHolder"
                value={bankDetails.accountHolder}
                onChange={(e) => setBankDetails(prev => ({ ...prev, accountHolder: e.target.value }))}
                placeholder="John Doe"
                disabled={verificationStatus.bankAccount === 'pending' || verificationStatus.bankAccount === 'verified'}
              />
            </div>

            <div>
              <Label htmlFor="accountNumber">Account Number *</Label>
              <Input
                id="accountNumber"
                value={bankDetails.accountNumber}
                onChange={(e) => setBankDetails(prev => ({ ...prev, accountNumber: e.target.value }))}
                placeholder="1234567890"
                disabled={verificationStatus.bankAccount === 'pending' || verificationStatus.bankAccount === 'verified'}
              />
            </div>

            <div>
              <Label htmlFor="bankName">Bank Name *</Label>
              <Input
                id="bankName"
                value={bankDetails.bankName}
                onChange={(e) => setBankDetails(prev => ({ ...prev, bankName: e.target.value }))}
                placeholder="Bank of America"
                disabled={verificationStatus.bankAccount === 'pending' || verificationStatus.bankAccount === 'verified'}
              />
            </div>

            <div>
              <Label htmlFor="routingNumber">Routing Number</Label>
              <Input
                id="routingNumber"
                value={bankDetails.routingNumber}
                onChange={(e) => setBankDetails(prev => ({ ...prev, routingNumber: e.target.value }))}
                placeholder="021000021"
                disabled={verificationStatus.bankAccount === 'pending' || verificationStatus.bankAccount === 'verified'}
              />
            </div>

            <div>
              <Label htmlFor="swiftCode">SWIFT/BIC Code (International)</Label>
              <Input
                id="swiftCode"
                value={bankDetails.swiftCode}
                onChange={(e) => setBankDetails(prev => ({ ...prev, swiftCode: e.target.value }))}
                placeholder="BOFAUS3N"
                disabled={verificationStatus.bankAccount === 'pending' || verificationStatus.bankAccount === 'verified'}
              />
            </div>
          </div>

          {verificationStatus.bankAccount !== 'verified' && (
            <Button
              onClick={handleBankAccountSubmit}
              disabled={verificationStatus.bankAccount === 'pending'}
              className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
            >
              <Lock className="w-4 h-4 mr-2" />
              {verificationStatus.bankAccount === 'pending' ? 'Verification Pending...' : 'Submit for Verification'}
            </Button>
          )}

          {verificationStatus.bankAccount === 'verified' && (
            <div className="flex items-center gap-2 p-4 bg-green-900/20 border border-green-500 rounded-lg">
              <CheckCircle className="w-5 h-5 text-green-500" />
              <span className="text-green-400 font-semibold">Bank account verified and secured</span>
            </div>
          )}
        </CardContent>
      </Card>

      {/* ID Verification */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span className="flex items-center gap-2">
              <IdCard className="w-5 h-5" />
              ID Verification
            </span>
            <div className="flex items-center gap-2">
              <Badge variant="destructive">MANDATORY</Badge>
              <StatusIcon status={verificationStatus.idVerification} />
            </div>
          </CardTitle>
          <CardDescription>
            Verify your identity with a government-issued ID for security and compliance.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="idType">ID Type</Label>
            <select
              id="idType"
              value={idDetails.idType}
              onChange={(e) => setIdDetails(prev => ({ ...prev, idType: e.target.value }))}
              className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white"
              disabled={verificationStatus.idVerification === 'pending' || verificationStatus.idVerification === 'verified'}
            >
              <option value="passport">Passport</option>
              <option value="drivers_license">Driver's License</option>
              <option value="national_id">National ID Card</option>
            </select>
          </div>

          <div>
            <Label htmlFor="idNumber">ID Number *</Label>
            <Input
              id="idNumber"
              value={idDetails.idNumber}
              onChange={(e) => setIdDetails(prev => ({ ...prev, idNumber: e.target.value }))}
              placeholder="Enter ID number"
              disabled={verificationStatus.idVerification === 'pending' || verificationStatus.idVerification === 'verified'}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label>Front of ID *</Label>
              <div
                onClick={() => !idDetails.frontImage && idFrontRef.current?.click()}
                className={`h-48 border-2 border-dashed rounded-lg flex flex-col items-center justify-center cursor-pointer hover:bg-purple-900/20 transition-colors ${
                  idDetails.frontImage ? 'border-green-500' : 'border-purple-500'
                }`}
              >
                {idDetails.frontImage ? (
                  <img src={idDetails.frontImage} alt="ID Front" className="h-full w-full object-contain" />
                ) : (
                  <>
                    <Upload className="w-8 h-8 text-purple-500 mb-2" />
                    <p className="text-purple-400 text-sm">Upload Front</p>
                  </>
                )}
              </div>
              <input
                ref={idFrontRef}
                type="file"
                accept="image/*"
                onChange={(e) => handleIdImageUpload('front', e)}
                className="hidden"
              />
            </div>

            <div>
              <Label>Back of ID (if applicable)</Label>
              <div
                onClick={() => !idDetails.backImage && idBackRef.current?.click()}
                className={`h-48 border-2 border-dashed rounded-lg flex flex-col items-center justify-center cursor-pointer hover:bg-purple-900/20 transition-colors ${
                  idDetails.backImage ? 'border-green-500' : 'border-purple-500/50'
                }`}
              >
                {idDetails.backImage ? (
                  <img src={idDetails.backImage} alt="ID Back" className="h-full w-full object-contain" />
                ) : (
                  <>
                    <Upload className="w-8 h-8 text-purple-500/50 mb-2" />
                    <p className="text-purple-400/50 text-sm">Upload Back</p>
                  </>
                )}
              </div>
              <input
                ref={idBackRef}
                type="file"
                accept="image/*"
                onChange={(e) => handleIdImageUpload('back', e)}
                className="hidden"
              />
            </div>
          </div>

          <div className="text-sm text-gray-400 space-y-1 p-4 bg-gray-900/50 rounded-lg">
            <p>✓ Ensure all text is clearly visible</p>
            <p>✓ No glare or shadows on the ID</p>
            <p>✓ Full ID must be visible in frame</p>
            <p>✓ Photos must be in focus and high quality</p>
          </div>

          {verificationStatus.idVerification !== 'verified' && (
            <Button
              onClick={handleIdVerificationSubmit}
              disabled={verificationStatus.idVerification === 'pending'}
              className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
            >
              <Shield className="w-4 h-4 mr-2" />
              {verificationStatus.idVerification === 'pending' ? 'Verification Pending...' : 'Submit for Verification'}
            </Button>
          )}

          {verificationStatus.idVerification === 'verified' && (
            <div className="flex items-center gap-2 p-4 bg-green-900/20 border border-green-500 rounded-lg">
              <CheckCircle className="w-5 h-5 text-green-500" />
              <span className="text-green-400 font-semibold">ID verified successfully</span>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Security Notice */}
      <Card className="bg-blue-900/20 border-blue-500/30">
        <CardContent className="p-6">
          <div className="flex items-start gap-3">
            <Shield className="w-6 h-6 text-blue-400 flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-semibold text-blue-400 mb-2">Your Security is Our Priority</h3>
              <p className="text-sm text-gray-300">
                All submitted documents are encrypted with bank-level security. Your information is stored securely
                and will only be used for verification purposes. We never share your personal data with third parties.
                Verification typically takes 24-48 hours.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
