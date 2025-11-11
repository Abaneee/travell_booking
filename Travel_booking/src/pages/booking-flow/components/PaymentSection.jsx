import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const PaymentSection = ({ onNext, onBack, selectedJourney, setSelectedJourney }) => {
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [cardDetails, setCardDetails] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardholderName: '',
    billingAddress: '',
    city: '',
    state: '',
    zipCode: ''
  });
  
  const [savedCards, setSavedCards] = useState([
    {
      id: 1,
      type: 'visa',
      last4: '4532',
      expiryDate: '12/25',
      cardholderName: 'John Doe',
      isDefault: true
    },
    {
      id: 2,
      type: 'mastercard',
      last4: '8901',
      expiryDate: '08/26',
      cardholderName: 'John Doe',
      isDefault: false
    }
  ]);

  const [selectedSavedCard, setSelectedSavedCard] = useState(null);
  const [saveCard, setSaveCard] = useState(false);
  const [processing, setProcessing] = useState(false);

  const paymentMethods = [
    { value: 'card', label: 'Credit/Debit Card', icon: 'CreditCard' },
    { value: 'paypal', label: 'PayPal', icon: 'Wallet' },
    { value: 'apple_pay', label: 'Apple Pay', icon: 'Smartphone' },
    { value: 'google_pay', label: 'Google Pay', icon: 'Smartphone' },
    { value: 'bank_transfer', label: 'Bank Transfer', icon: 'Building' }
  ];

  const stateOptions = [
    { value: 'ny', label: 'New York' },
    { value: 'ca', label: 'California' },
    { value: 'tx', label: 'Texas' },
    { value: 'fl', label: 'Florida' },
    { value: 'il', label: 'Illinois' }
  ];

  const calculateTotal = () => {
    const basePrice = selectedJourney?.totalPrice || 0;
    const taxes = basePrice * 0.08; // 8% tax
    const serviceFee = 2.99;
    const total = basePrice + taxes + serviceFee;
    
    return {
      basePrice,
      taxes,
      serviceFee,
      total
    };
  };

  const pricing = calculateTotal();

  const getCardIcon = (type) => {
    switch (type) {
      case 'visa': return '💳';
      case 'mastercard': return '💳';
      case 'amex': return '💳';
      default: return '💳';
    }
  };

  const handleCardDetailsChange = (field, value) => {
    setCardDetails({ ...cardDetails, [field]: value });
  };

  const handlePayment = async () => {
    setProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      setSelectedJourney({
        ...selectedJourney,
        paymentMethod,
        paymentDetails: paymentMethod === 'card' ? cardDetails : { method: paymentMethod },
        bookingId: `TT${Date.now()}`,
        bookingDate: new Date()?.toISOString(),
        status: 'confirmed'
      });
      setProcessing(false);
      onNext();
    }, 3000);
  };

  return (
    <div className="space-y-6">
      {/* Payment Methods */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Payment Method</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {paymentMethods?.map((method) => (
            <div
              key={method?.value}
              className={`p-4 border-2 rounded-lg cursor-pointer transition-all duration-300 ${
                paymentMethod === method?.value
                  ? 'border-primary bg-primary/5 shadow-md'
                  : 'border-border hover:border-primary/50'
              }`}
              onClick={() => setPaymentMethod(method?.value)}
            >
              <div className="flex items-center space-x-3">
                <Icon 
                  name={method?.icon} 
                  size={20} 
                  className={paymentMethod === method?.value ? 'text-primary' : 'text-muted-foreground'}
                />
                <span className={`font-medium ${
                  paymentMethod === method?.value ? 'text-primary' : 'text-foreground'
                }`}>
                  {method?.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Saved Cards (if card payment selected) */}
      {paymentMethod === 'card' && savedCards?.length > 0 && (
        <div className="bg-card border border-border rounded-lg p-6">
          <h4 className="font-semibold text-foreground mb-4">Saved Cards</h4>
          
          <div className="space-y-3 mb-4">
            {savedCards?.map((card) => (
              <div
                key={card?.id}
                className={`p-4 border-2 rounded-lg cursor-pointer transition-all duration-300 ${
                  selectedSavedCard === card?.id
                    ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50'
                }`}
                onClick={() => setSelectedSavedCard(card?.id)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">{getCardIcon(card?.type)}</span>
                    <div>
                      <p className="font-medium text-foreground">
                        •••• •••• •••• {card?.last4}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Expires {card?.expiryDate} • {card?.cardholderName}
                      </p>
                    </div>
                  </div>
                  {card?.isDefault && (
                    <span className="px-2 py-1 bg-success/10 text-success text-xs rounded-full">
                      Default
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
          
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => setSelectedSavedCard(null)}
          >
            Use New Card
          </Button>
        </div>
      )}
      {/* Card Details Form */}
      {paymentMethod === 'card' && !selectedSavedCard && (
        <div className="bg-card border border-border rounded-lg p-6">
          <h4 className="font-semibold text-foreground mb-4">Card Details</h4>
          
          <div className="space-y-4">
            <Input
              label="Cardholder Name"
              type="text"
              placeholder="Name on card"
              value={cardDetails?.cardholderName}
              onChange={(e) => handleCardDetailsChange('cardholderName', e?.target?.value)}
              required
            />
            
            <Input
              label="Card Number"
              type="text"
              placeholder="1234 5678 9012 3456"
              value={cardDetails?.cardNumber}
              onChange={(e) => handleCardDetailsChange('cardNumber', e?.target?.value)}
              required
            />
            
            <div className="grid grid-cols-2 gap-4">
              <Input
                label="Expiry Date"
                type="text"
                placeholder="MM/YY"
                value={cardDetails?.expiryDate}
                onChange={(e) => handleCardDetailsChange('expiryDate', e?.target?.value)}
                required
              />
              
              <Input
                label="CVV"
                type="text"
                placeholder="123"
                value={cardDetails?.cvv}
                onChange={(e) => handleCardDetailsChange('cvv', e?.target?.value)}
                required
              />
            </div>
            
            <div className="pt-4 border-t border-border">
              <h5 className="font-medium text-foreground mb-3">Billing Address</h5>
              
              <div className="space-y-4">
                <Input
                  label="Address"
                  type="text"
                  placeholder="Street address"
                  value={cardDetails?.billingAddress}
                  onChange={(e) => handleCardDetailsChange('billingAddress', e?.target?.value)}
                />
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Input
                    label="City"
                    type="text"
                    placeholder="City"
                    value={cardDetails?.city}
                    onChange={(e) => handleCardDetailsChange('city', e?.target?.value)}
                  />
                  
                  <Select
                    label="State"
                    options={stateOptions}
                    value={cardDetails?.state}
                    onChange={(value) => handleCardDetailsChange('state', value)}
                    placeholder="Select state"
                  />
                  
                  <Input
                    label="ZIP Code"
                    type="text"
                    placeholder="12345"
                    value={cardDetails?.zipCode}
                    onChange={(e) => handleCardDetailsChange('zipCode', e?.target?.value)}
                  />
                </div>
              </div>
            </div>
            
            <Checkbox
              label="Save this card for future bookings"
              description="Your card details will be securely stored for faster checkout"
              checked={saveCard}
              onChange={(e) => setSaveCard(e?.target?.checked)}
            />
          </div>
        </div>
      )}
      {/* Other Payment Methods */}
      {paymentMethod !== 'card' && (
        <div className="bg-card border border-border rounded-lg p-6">
          <div className="text-center py-8">
            <Icon name="Smartphone" size={48} className="text-muted-foreground mx-auto mb-4" />
            <h4 className="font-semibold text-foreground mb-2">
              {paymentMethods?.find(m => m?.value === paymentMethod)?.label}
            </h4>
            <p className="text-muted-foreground">
              You will be redirected to complete your payment securely.
            </p>
          </div>
        </div>
      )}
      {/* Order Summary */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h4 className="font-semibold text-foreground mb-4">Order Summary</h4>
        
        <div className="space-y-3">
          <div className="flex justify-between">
            <span className="text-muted-foreground">
              {selectedJourney?.selectedSeats?.length || 1} × Bus Ticket
            </span>
            <span className="text-foreground">${pricing?.basePrice?.toFixed(2)}</span>
          </div>
          
          <div className="flex justify-between">
            <span className="text-muted-foreground">Service Fee</span>
            <span className="text-foreground">${pricing?.serviceFee?.toFixed(2)}</span>
          </div>
          
          <div className="flex justify-between">
            <span className="text-muted-foreground">Taxes & Fees</span>
            <span className="text-foreground">${pricing?.taxes?.toFixed(2)}</span>
          </div>
          
          <div className="border-t border-border pt-3">
            <div className="flex justify-between items-center">
              <span className="text-lg font-semibold text-foreground">Total</span>
              <span className="text-xl font-bold text-primary">${pricing?.total?.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
      {/* Security Badges */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center justify-center space-x-6">
          <div className="flex items-center space-x-2">
            <Icon name="Shield" size={20} className="text-success" />
            <span className="text-sm text-muted-foreground">SSL Secured</span>
          </div>
          <div className="flex items-center space-x-2">
            <Icon name="Lock" size={20} className="text-success" />
            <span className="text-sm text-muted-foreground">PCI Compliant</span>
          </div>
          <div className="flex items-center space-x-2">
            <Icon name="CheckCircle" size={20} className="text-success" />
            <span className="text-sm text-muted-foreground">256-bit Encryption</span>
          </div>
        </div>
      </div>
      {/* Navigation Buttons */}
      <div className="flex justify-between">
        <Button 
          variant="outline" 
          iconName="ArrowLeft" 
          iconPosition="left"
          onClick={onBack}
          disabled={processing}
        >
          Back to Details
        </Button>
        
        <Button 
          variant="default" 
          iconName={processing ? "Loader2" : "CreditCard"}
          iconPosition="left"
          onClick={handlePayment}
          loading={processing}
          disabled={processing}
        >
          {processing ? 'Processing Payment...' : `Pay $${pricing?.total?.toFixed(2)}`}
        </Button>
      </div>
    </div>
  );
};

export default PaymentSection;