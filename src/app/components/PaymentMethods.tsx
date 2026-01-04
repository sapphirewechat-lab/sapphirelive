import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { 
  CreditCard, 
  Smartphone, 
  Wallet, 
  Building2,
  Check,
  Shield,
  Zap,
  Globe,
  ChevronRight
} from 'lucide-react';
import { useCurrency } from '../contexts/CurrencyContext';
import { toast } from 'sonner';

interface PaymentMethodsProps {
  amount: number; // Amount in USD
  onPaymentComplete?: (paymentId: string) => void;
}

export function PaymentMethods({ amount, onPaymentComplete }: PaymentMethodsProps) {
  const {
    currency,
    currencies,
    setCurrency,
    formatPrice,
    getAvailablePaymentMethods,
  } = useCurrency();

  const [selectedMethod, setSelectedMethod] = useState('');
  const [processing, setProcessing] = useState(false);

  const availablePaymentMethods = getAvailablePaymentMethods();

  const handlePayment = async () => {
    if (!selectedMethod) {
      toast.error('Please select a payment method');
      return;
    }

    setProcessing(true);
    
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));

    toast.success('Payment Successful!', {
      description: `Paid ${formatPrice(amount)} via ${availablePaymentMethods.find(m => m.id === selectedMethod)?.name}`,
    });

    setProcessing(false);
    
    if (onPaymentComplete) {
      onPaymentComplete('payment_' + Date.now());
    }
  };

  const getMethodIcon = (type: string) => {
    switch (type) {
      case 'card': return <CreditCard className="w-5 h-5" />;
      case 'upi': return <Smartphone className="w-5 h-5" />;
      case 'wallet': return <Wallet className="w-5 h-5" />;
      case 'bank': return <Building2 className="w-5 h-5" />;
      default: return <CreditCard className="w-5 h-5" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Currency Selector */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Globe className="w-5 h-5 text-blue-600" />
            Select Your Currency
          </CardTitle>
          <CardDescription>
            Choose your preferred currency for payment
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Select
            value={currency.code}
            onValueChange={(code) => {
              const selected = currencies.find(c => c.code === code);
              if (selected) setCurrency(selected);
            }}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {currencies.map((curr) => (
                <SelectItem key={curr.code} value={curr.code}>
                  <div className="flex items-center gap-2">
                    <span>{curr.flag}</span>
                    <span className="font-medium">{curr.code}</span>
                    <span className="text-gray-500">- {curr.name}</span>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {/* Amount Display */}
      <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
        <CardContent className="pt-6">
          <div className="text-center">
            <p className="text-sm text-gray-600 mb-2">Total Amount</p>
            <p className="text-4xl font-bold text-gray-900">{formatPrice(amount)}</p>
            <p className="text-sm text-gray-500 mt-1">
              ≈ ${amount.toFixed(2)} USD
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Payment Methods */}
      <Card>
        <CardHeader>
          <CardTitle>Payment Method</CardTitle>
          <CardDescription>
            Select your preferred payment method
          </CardDescription>
        </CardHeader>
        <CardContent>
          <RadioGroup value={selectedMethod} onValueChange={setSelectedMethod}>
            <div className="space-y-3">
              {availablePaymentMethods.map((method) => (
                <Label
                  key={method.id}
                  htmlFor={method.id}
                  className={`flex items-center justify-between p-4 rounded-lg border-2 cursor-pointer transition-all ${
                    selectedMethod === method.id
                      ? 'border-blue-600 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center gap-3 flex-1">
                    <RadioGroupItem value={method.id} id={method.id} />
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                        selectedMethod === method.id ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-600'
                      }`}>
                        {getMethodIcon(method.type)}
                      </div>
                      <div>
                        <p className="font-medium">{method.name}</p>
                        <p className="text-sm text-gray-500 capitalize">{method.type}</p>
                      </div>
                    </div>
                  </div>
                  {selectedMethod === method.id && (
                    <Check className="w-5 h-5 text-blue-600" />
                  )}
                </Label>
              ))}
            </div>
          </RadioGroup>
        </CardContent>
      </Card>

      {/* UPI Details (if UPI selected) */}
      {selectedMethod === 'upi' && (
        <Card>
          <CardHeader>
            <CardTitle>UPI Payment Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="upi-id">UPI ID</Label>
              <Input
                id="upi-id"
                placeholder="yourname@upi"
                type="text"
              />
            </div>
            <div className="flex items-center gap-2 p-3 bg-blue-50 rounded-lg">
              <Zap className="w-4 h-4 text-blue-600" />
              <p className="text-sm text-blue-900">
                Instant payment confirmation via UPI
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Card Details (if card selected) */}
      {(selectedMethod === 'stripe' || selectedMethod === 'visa' || selectedMethod === 'mastercard') && (
        <Card>
          <CardHeader>
            <CardTitle>Card Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="card-number">Card Number</Label>
              <Input
                id="card-number"
                placeholder="1234 5678 9012 3456"
                type="text"
                maxLength={19}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="expiry">Expiry Date</Label>
                <Input
                  id="expiry"
                  placeholder="MM/YY"
                  type="text"
                  maxLength={5}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="cvv">CVV</Label>
                <Input
                  id="cvv"
                  placeholder="123"
                  type="text"
                  maxLength={4}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="card-name">Cardholder Name</Label>
              <Input
                id="card-name"
                placeholder="JOHN DOE"
                type="text"
              />
            </div>
          </CardContent>
        </Card>
      )}

      {/* Security Note */}
      <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
        <Shield className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
        <div className="flex-1">
          <p className="font-medium text-sm">Secure Payment</p>
          <p className="text-xs text-gray-600 mt-1">
            Your payment information is encrypted and secure. We never store your card details.
          </p>
        </div>
      </div>

      {/* Payment Button */}
      <Button
        className="w-full"
        size="lg"
        onClick={handlePayment}
        disabled={!selectedMethod || processing}
      >
        {processing ? (
          <>
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
            Processing Payment...
          </>
        ) : (
          <>
            Pay {formatPrice(amount)}
            <ChevronRight className="w-4 h-4 ml-2" />
          </>
        )}
      </Button>

      {/* Supported Payment Methods */}
      <Card className="border-dashed">
        <CardContent className="pt-6">
          <div className="text-center">
            <p className="text-sm text-gray-600 mb-3">
              We support multiple payment methods based on your region
            </p>
            <div className="flex flex-wrap gap-2 justify-center">
              {availablePaymentMethods.map((method) => (
                <Badge key={method.id} variant="outline" className="text-xs">
                  {method.icon} {method.name}
                </Badge>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
