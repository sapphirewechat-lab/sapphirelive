import { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Alert, AlertDescription } from './ui/alert';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import {
  DollarSign,
  AlertTriangle,
  CreditCard,
  Wallet,
  CheckCircle,
  XCircle,
  Shield,
} from 'lucide-react';
import { PenaltyRecord } from '../services/activityMonitor';
import { toast } from 'sonner';

interface PenaltyPaymentModalProps {
  penalty: PenaltyRecord;
  open: boolean;
  onClose: () => void;
  onPaymentSuccess: () => void;
}

export function PenaltyPaymentModal({
  penalty,
  open,
  onClose,
  onPaymentSuccess,
}: PenaltyPaymentModalProps) {
  const [paymentMethod, setPaymentMethod] = useState<'credits' | 'card'>('credits');
  const [isProcessing, setIsProcessing] = useState(false);
  const [acknowledged, setAcknowledged] = useState(false);

  const handlePayment = async () => {
    if (!acknowledged) {
      toast.error('Please acknowledge the terms before proceeding');
      return;
    }

    setIsProcessing(true);

    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 2000));

      // In production, call actual payment API
      const response = await fetch('/api/penalties/pay', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          penaltyId: penalty.id,
          paymentMethod,
          amount: penalty.penaltyAmount,
        }),
      });

      if (response.ok) {
        toast.success('Penalty Paid Successfully', {
          description: 'Your account is now active. Please maintain activity guidelines.',
        });
        onPaymentSuccess();
      } else {
        throw new Error('Payment failed');
      }
    } catch (error) {
      toast.error('Payment Failed', {
        description: 'Unable to process payment. Please try again or contact support.',
      });
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-red-600" />
            Pay Penalty to Resume Service
          </DialogTitle>
          <DialogDescription>
            Complete payment to reactivate your account immediately
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Penalty Details */}
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
            <h3 className="font-semibold text-red-900 mb-2">Penalty Summary</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-red-700">Total Violations:</span>
                <Badge variant="destructive">{penalty.violations.length}</Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-red-700">Suspension Duration:</span>
                <span className="font-semibold">{penalty.penaltyHours} hours</span>
              </div>
              <div className="flex justify-between items-center pt-2 border-t border-red-300">
                <span className="text-red-900 font-semibold">Penalty Amount:</span>
                <span className="text-2xl font-bold text-red-900">
                  {penalty.penaltyAmount} credits
                </span>
              </div>
            </div>
          </div>

          {/* Warning */}
          <Alert className="border-yellow-300 bg-yellow-50">
            <AlertTriangle className="w-4 h-4 text-yellow-600" />
            <AlertDescription className="text-yellow-800 text-sm">
              <strong>Important:</strong> This penalty is non-refundable. Future violations will result in higher penalties and potential permanent suspension.
            </AlertDescription>
          </Alert>

          {/* Payment Method */}
          <div>
            <Label className="mb-3 block">Select Payment Method</Label>
            <RadioGroup value={paymentMethod} onValueChange={(v) => setPaymentMethod(v as any)}>
              <div className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-gray-50 cursor-pointer">
                <RadioGroupItem value="credits" id="credits" />
                <Label htmlFor="credits" className="flex items-center gap-2 cursor-pointer flex-1">
                  <Wallet className="w-4 h-4 text-blue-600" />
                  <div>
                    <p className="font-medium">Agent Credits</p>
                    <p className="text-xs text-gray-500">Pay from your earned credits</p>
                  </div>
                </Label>
              </div>

              <div className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-gray-50 cursor-pointer">
                <RadioGroupItem value="card" id="card" />
                <Label htmlFor="card" className="flex items-center gap-2 cursor-pointer flex-1">
                  <CreditCard className="w-4 h-4 text-green-600" />
                  <div>
                    <p className="font-medium">Credit/Debit Card</p>
                    <p className="text-xs text-gray-500">Pay with external payment</p>
                  </div>
                </Label>
              </div>
            </RadioGroup>
          </div>

          {/* Acknowledgment */}
          <div className="p-4 bg-gray-50 rounded-lg border">
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={acknowledged}
                onChange={(e) => setAcknowledged(e.target.checked)}
                className="mt-1"
              />
              <span className="text-sm text-gray-700">
                I acknowledge that this payment is non-refundable and I commit to following platform activity guidelines to avoid future penalties. I understand that repeated violations will result in permanent account suspension.
              </span>
            </label>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <Button
              variant="outline"
              className="flex-1"
              onClick={onClose}
              disabled={isProcessing}
            >
              <XCircle className="w-4 h-4 mr-2" />
              Cancel
            </Button>
            <Button
              className="flex-1 bg-red-600 hover:bg-red-700"
              onClick={handlePayment}
              disabled={!acknowledged || isProcessing}
            >
              {isProcessing ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                  Processing...
                </>
              ) : (
                <>
                  <DollarSign className="w-4 h-4 mr-2" />
                  Pay {penalty.penaltyAmount} Credits
                </>
              )}
            </Button>
          </div>

          {/* Support Link */}
          <p className="text-center text-xs text-gray-500">
            Need help? <a href="#" className="text-blue-600 hover:underline">Contact Support</a>
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
