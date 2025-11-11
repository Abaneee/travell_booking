import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const PaymentMethodsSection = ({ paymentMethods, billingHistory, onAddPayment, onRemovePayment, onSetDefault }) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [activeTab, setActiveTab] = useState('methods');
  const [newCard, setNewCard] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardholderName: '',
    billingAddress: ''
  });

  const tabs = [
    { id: 'methods', label: 'Payment Methods', icon: 'CreditCard', count: paymentMethods?.length },
    { id: 'history', label: 'Billing History', icon: 'Receipt', count: billingHistory?.length }
  ];

  const getCardIcon = (type) => {
    switch (type?.toLowerCase()) {
      case 'visa': return 'CreditCard';
      case 'mastercard': return 'CreditCard';
      case 'amex': return 'CreditCard';
      case 'paypal': return 'Wallet';
      case 'googlepay': return 'Smartphone';
      default: return 'CreditCard';
    }
  };

  const getCardColor = (type) => {
    switch (type?.toLowerCase()) {
      case 'visa': return 'bg-blue-500';
      case 'mastercard': return 'bg-red-500';
      case 'amex': return 'bg-green-500';
      case 'paypal': return 'bg-blue-600';
      case 'googlepay': return 'bg-gray-800';
      default: return 'bg-primary';
    }
  };

  const handleAddCard = (e) => {
    e?.preventDefault();
    onAddPayment(newCard);
    setNewCard({
      cardNumber: '',
      expiryDate: '',
      cvv: '',
      cardholderName: '',
      billingAddress: ''
    });
    setShowAddForm(false);
  };

  return (
    <div className="space-y-6">
      {/* Header with Tabs */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-card rounded-brand-lg p-6 border border-border"
      >
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
          <div>
            <h2 className="text-xl font-semibold mb-2 flex items-center">
              <Icon name="Wallet" size={24} className="mr-3 text-primary" />
              Payment & Billing
            </h2>
            <p className="text-muted-foreground">Manage your payment methods and view billing history</p>
          </div>
          {activeTab === 'methods' && (
            <Button 
              variant="default" 
              size="sm" 
              iconName="Plus"
              onClick={() => setShowAddForm(true)}
            >
              Add Payment Method
            </Button>
          )}
        </div>

        {/* Tab Navigation */}
        <div className="flex space-x-1 bg-muted p-1 rounded-brand">
          {tabs?.map((tab) => (
            <button
              key={tab?.id}
              onClick={() => setActiveTab(tab?.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-brand text-sm font-medium transition-all duration-300 ${
                activeTab === tab?.id
                  ? 'bg-card text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Icon name={tab?.icon} size={16} />
              <span>{tab?.label}</span>
              <span className="bg-muted-foreground/20 text-xs px-2 py-0.5 rounded-full">
                {tab?.count}
              </span>
            </button>
          ))}
        </div>
      </motion.div>
      {/* Content */}
      <AnimatePresence mode="wait">
        {activeTab === 'methods' && (
          <motion.div
            key="methods"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="space-y-4"
          >
            {/* Payment Methods Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {paymentMethods?.map((method, index) => (
                <motion.div
                  key={method?.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="relative group"
                >
                  <div className={`${getCardColor(method?.type)} rounded-brand-lg p-6 text-white relative overflow-hidden`}>
                    {/* Card Background Pattern */}
                    <div className="absolute inset-0 opacity-10">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-white rounded-full -translate-y-16 translate-x-16"></div>
                      <div className="absolute bottom-0 left-0 w-24 h-24 bg-white rounded-full translate-y-12 -translate-x-12"></div>
                    </div>

                    <div className="relative z-10">
                      <div className="flex items-center justify-between mb-4">
                        <Icon name={getCardIcon(method?.type)} size={24} />
                        {method?.isDefault && (
                          <span className="bg-white/20 text-xs px-2 py-1 rounded-full">Default</span>
                        )}
                      </div>

                      <div className="space-y-2 mb-4">
                        <p className="text-lg font-mono tracking-wider">
                          •••• •••• •••• {method?.lastFour}
                        </p>
                        <div className="flex items-center justify-between text-sm">
                          <span>{method?.cardholderName}</span>
                          <span>{method?.expiryDate}</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-sm opacity-90">
                        <span className="uppercase">{method?.type}</span>
                        <span>Added {method?.addedDate}</span>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-2">
                      {!method?.isDefault && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => onSetDefault(method?.id)}
                          className="bg-white/20 border-white/30 text-white hover:bg-white/30"
                        >
                          Set Default
                        </Button>
                      )}
                      <Button
                        variant="outline"
                        size="sm"
                        iconName="Trash2"
                        onClick={() => onRemovePayment(method?.id)}
                        className="bg-red-500/20 border-red-300/30 text-white hover:bg-red-500/30"
                      >
                        Remove
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ))}

              {/* Add New Card Button */}
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: paymentMethods?.length * 0.1 }}
                onClick={() => setShowAddForm(true)}
                className="border-2 border-dashed border-border rounded-brand-lg p-6 flex flex-col items-center justify-center text-muted-foreground hover:border-primary hover:text-primary transition-all duration-300 min-h-[200px]"
              >
                <Icon name="Plus" size={32} className="mb-3" />
                <span className="font-medium">Add Payment Method</span>
                <span className="text-sm mt-1">Credit card, PayPal, or digital wallet</span>
              </motion.button>
            </div>

            {paymentMethods?.length === 0 && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-card rounded-brand-lg p-12 text-center border border-border"
              >
                <Icon name="CreditCard" size={48} className="mx-auto text-muted-foreground mb-4" />
                <h3 className="text-lg font-medium text-foreground mb-2">No payment methods</h3>
                <p className="text-muted-foreground mb-6">Add a payment method to make booking easier</p>
                <Button variant="default" iconName="Plus" onClick={() => setShowAddForm(true)}>
                  Add Your First Payment Method
                </Button>
              </motion.div>
            )}
          </motion.div>
        )}

        {activeTab === 'history' && (
          <motion.div
            key="history"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-4"
          >
            {billingHistory?.length > 0 ? (
              billingHistory?.map((transaction, index) => (
                <motion.div
                  key={transaction?.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-card rounded-brand-lg border border-border p-6 hover:shadow-md transition-all duration-300"
                >
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                    <div className="flex items-start space-x-4 mb-4 lg:mb-0">
                      <div className={`w-12 h-12 rounded-brand flex items-center justify-center ${
                        transaction?.status === 'completed' ? 'bg-success/10' :
                        transaction?.status === 'pending' ? 'bg-warning/10' :
                        transaction?.status === 'failed'? 'bg-error/10' : 'bg-muted'
                      }`}>
                        <Icon 
                          name={
                            transaction?.status === 'completed' ? 'CheckCircle' :
                            transaction?.status === 'pending' ? 'Clock' :
                            transaction?.status === 'failed'? 'XCircle' : 'Receipt'
                          } 
                          size={20} 
                          className={
                            transaction?.status === 'completed' ? 'text-success' :
                            transaction?.status === 'pending' ? 'text-warning' :
                            transaction?.status === 'failed'? 'text-error' : 'text-muted-foreground'
                          }
                        />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="font-semibold text-foreground">{transaction?.description}</h3>
                          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                            transaction?.status === 'completed' ? 'bg-success/10 text-success' :
                            transaction?.status === 'pending' ? 'bg-warning/10 text-warning' :
                            transaction?.status === 'failed'? 'bg-error/10 text-error' : 'bg-muted text-muted-foreground'
                          }`}>
                            {transaction?.status}
                          </span>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-sm text-muted-foreground">
                          <div className="flex items-center space-x-2">
                            <Icon name="Calendar" size={14} />
                            <span>{transaction?.date}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Icon name="CreditCard" size={14} />
                            <span>{transaction?.paymentMethod}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Icon name="Hash" size={14} />
                            <span>{transaction?.transactionId}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="text-lg font-bold text-foreground">${transaction?.amount}</p>
                        <p className="text-sm text-muted-foreground">{transaction?.type}</p>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        iconName="Download"
                      >
                        Receipt
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ))
            ) : (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-card rounded-brand-lg p-12 text-center border border-border"
              >
                <Icon name="Receipt" size={48} className="mx-auto text-muted-foreground mb-4" />
                <h3 className="text-lg font-medium text-foreground mb-2">No billing history</h3>
                <p className="text-muted-foreground">Your payment transactions will appear here</p>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
      {/* Add Payment Method Modal */}
      <AnimatePresence>
        {showAddForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
            onClick={() => setShowAddForm(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-card rounded-brand-lg p-6 max-w-md w-full"
              onClick={(e) => e?.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold">Add Payment Method</h3>
                <button
                  onClick={() => setShowAddForm(false)}
                  className="p-2 hover:bg-muted rounded-brand transition-colors duration-200"
                >
                  <Icon name="X" size={20} />
                </button>
              </div>

              <form onSubmit={handleAddCard} className="space-y-4">
                <Input
                  label="Cardholder Name"
                  type="text"
                  placeholder="John Doe"
                  value={newCard?.cardholderName}
                  onChange={(e) => setNewCard({...newCard, cardholderName: e?.target?.value})}
                  required
                />

                <Input
                  label="Card Number"
                  type="text"
                  placeholder="1234 5678 9012 3456"
                  value={newCard?.cardNumber}
                  onChange={(e) => setNewCard({...newCard, cardNumber: e?.target?.value})}
                  required
                />

                <div className="grid grid-cols-2 gap-4">
                  <Input
                    label="Expiry Date"
                    type="text"
                    placeholder="MM/YY"
                    value={newCard?.expiryDate}
                    onChange={(e) => setNewCard({...newCard, expiryDate: e?.target?.value})}
                    required
                  />
                  <Input
                    label="CVV"
                    type="text"
                    placeholder="123"
                    value={newCard?.cvv}
                    onChange={(e) => setNewCard({...newCard, cvv: e?.target?.value})}
                    required
                  />
                </div>

                <Input
                  label="Billing Address"
                  type="text"
                  placeholder="123 Main St, City, State"
                  value={newCard?.billingAddress}
                  onChange={(e) => setNewCard({...newCard, billingAddress: e?.target?.value})}
                  required
                />

                <div className="flex space-x-3 pt-4">
                  <Button
                    type="button"
                    variant="outline"
                    fullWidth
                    onClick={() => setShowAddForm(false)}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    variant="default"
                    fullWidth
                    iconName="Plus"
                  >
                    Add Card
                  </Button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default PaymentMethodsSection;