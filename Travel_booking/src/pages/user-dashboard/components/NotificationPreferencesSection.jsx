import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import { Checkbox } from '../../../components/ui/Checkbox';
import Button from '../../../components/ui/Button';

const NotificationPreferencesSection = ({ preferences, onUpdatePreferences }) => {
  const [localPreferences, setLocalPreferences] = useState(preferences);
  const [hasChanges, setHasChanges] = useState(false);

  const notificationCategories = [
    {
      id: 'booking',
      title: 'Booking Notifications',
      description: 'Updates about your bookings and reservations',
      icon: 'Calendar',
      color: 'text-primary',
      settings: [
        { key: 'bookingConfirmation', label: 'Booking confirmations', description: 'Get notified when your booking is confirmed' },
        { key: 'bookingReminders', label: 'Departure reminders', description: 'Reminders before your trip departure' },
        { key: 'bookingChanges', label: 'Schedule changes', description: 'Notifications about delays or route changes' },
        { key: 'bookingCancellation', label: 'Cancellation updates', description: 'Updates when bookings are cancelled or refunded' }
      ]
    },
    {
      id: 'tracking',
      title: 'Live Tracking Alerts',
      description: 'Real-time updates about your journey',
      icon: 'MapPin',
      color: 'text-accent',
      settings: [
        { key: 'departureAlerts', label: 'Departure alerts', description: 'When your bus departs from the station' },
        { key: 'arrivalAlerts', label: 'Arrival notifications', description: 'When your bus arrives at the destination' },
        { key: 'delayAlerts', label: 'Delay notifications', description: 'Real-time updates about delays' },
        { key: 'locationUpdates', label: 'Location updates', description: 'Periodic location updates during journey' }
      ]
    },
    {
      id: 'promotional',
      title: 'Promotional & Marketing',
      description: 'Deals, offers, and marketing communications',
      icon: 'Gift',
      color: 'text-conversion',
      settings: [
        { key: 'specialOffers', label: 'Special offers', description: 'Exclusive deals and discounts' },
        { key: 'routeRecommendations', label: 'Route recommendations', description: 'Suggested routes based on your travel history' },
        { key: 'loyaltyUpdates', label: 'Loyalty program updates', description: 'Points balance and reward notifications' },
        { key: 'newsletter', label: 'Newsletter', description: 'Monthly travel tips and company updates' }
      ]
    },
    {
      id: 'account',
      title: 'Account & Security',
      description: 'Important account and security notifications',
      icon: 'Shield',
      color: 'text-success',
      settings: [
        { key: 'securityAlerts', label: 'Security alerts', description: 'Login attempts and security-related notifications' },
        { key: 'paymentUpdates', label: 'Payment notifications', description: 'Payment confirmations and billing updates' },
        { key: 'profileChanges', label: 'Profile changes', description: 'Confirmations for profile and preference updates' },
        { key: 'accountActivity', label: 'Account activity', description: 'Summary of account activity and usage' }
      ]
    }
  ];

  const deliveryMethods = [
    { id: 'email', label: 'Email', icon: 'Mail', description: 'Receive notifications via email' },
    { id: 'sms', label: 'SMS', icon: 'MessageSquare', description: 'Get text messages on your phone' },
    { id: 'push', label: 'Push Notifications', icon: 'Bell', description: 'Browser and mobile app notifications' },
    { id: 'inApp', label: 'In-App', icon: 'Smartphone', description: 'Notifications within the application' }
  ];

  const handlePreferenceChange = (category, setting, checked) => {
    const newPreferences = {
      ...localPreferences,
      [category]: {
        ...localPreferences?.[category],
        [setting]: checked
      }
    };
    setLocalPreferences(newPreferences);
    setHasChanges(true);
  };

  const handleDeliveryMethodChange = (method, checked) => {
    const newPreferences = {
      ...localPreferences,
      deliveryMethods: {
        ...localPreferences?.deliveryMethods,
        [method]: checked
      }
    };
    setLocalPreferences(newPreferences);
    setHasChanges(true);
  };

  const handleSaveChanges = () => {
    onUpdatePreferences(localPreferences);
    setHasChanges(false);
  };

  const handleResetChanges = () => {
    setLocalPreferences(preferences);
    setHasChanges(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-card rounded-brand-lg p-6 border border-border"
      >
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-xl font-semibold mb-2 flex items-center">
              <Icon name="Settings" size={24} className="mr-3 text-primary" />
              Notification Preferences
            </h2>
            <p className="text-muted-foreground">Customize how and when you receive notifications</p>
          </div>
          {hasChanges && (
            <div className="flex space-x-3 mt-4 lg:mt-0">
              <Button variant="outline" size="sm" onClick={handleResetChanges}>
                Reset Changes
              </Button>
              <Button variant="default" size="sm" iconName="Save" onClick={handleSaveChanges}>
                Save Changes
              </Button>
            </div>
          )}
        </div>
      </motion.div>
      {/* Delivery Methods */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-card rounded-brand-lg p-6 border border-border"
      >
        <h3 className="text-lg font-semibold mb-4 flex items-center">
          <Icon name="Send" size={20} className="mr-2 text-primary" />
          Delivery Methods
        </h3>
        <p className="text-muted-foreground mb-6">Choose how you want to receive notifications</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {deliveryMethods?.map((method) => (
            <div key={method?.id} className="border border-border rounded-brand p-4 hover:bg-muted/50 transition-colors duration-200">
              <Checkbox
                checked={localPreferences?.deliveryMethods?.[method?.id] || false}
                onChange={(e) => handleDeliveryMethodChange(method?.id, e?.target?.checked)}
                label={
                  <div className="flex items-start space-x-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-brand flex items-center justify-center mt-1">
                      <Icon name={method?.icon} size={18} className="text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{method?.label}</p>
                      <p className="text-sm text-muted-foreground">{method?.description}</p>
                    </div>
                  </div>
                }
              />
            </div>
          ))}
        </div>
      </motion.div>
      {/* Notification Categories */}
      <div className="space-y-4">
        {notificationCategories?.map((category, categoryIndex) => (
          <motion.div
            key={category?.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + categoryIndex * 0.1 }}
            className="bg-card rounded-brand-lg border border-border overflow-hidden"
          >
            <div className="p-6 border-b border-border">
              <div className="flex items-center space-x-3 mb-2">
                <div className="w-10 h-10 bg-primary/10 rounded-brand flex items-center justify-center">
                  <Icon name={category?.icon} size={20} className={category?.color} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">{category?.title}</h3>
                  <p className="text-sm text-muted-foreground">{category?.description}</p>
                </div>
              </div>
            </div>

            <div className="p-6">
              <div className="space-y-4">
                {category?.settings?.map((setting) => (
                  <div key={setting?.key} className="flex items-start space-x-3 p-3 rounded-brand hover:bg-muted/30 transition-colors duration-200">
                    <Checkbox
                      checked={localPreferences?.[category?.id]?.[setting?.key] || false}
                      onChange={(e) => handlePreferenceChange(category?.id, setting?.key, e?.target?.checked)}
                      className="mt-1"
                    />
                    <div className="flex-1">
                      <label className="font-medium text-foreground cursor-pointer">
                        {setting?.label}
                      </label>
                      <p className="text-sm text-muted-foreground mt-1">{setting?.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      {/* Quick Actions */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-card rounded-brand-lg p-6 border border-border"
      >
        <h3 className="text-lg font-semibold mb-4 flex items-center">
          <Icon name="Zap" size={20} className="mr-2 text-primary" />
          Quick Actions
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Button
            variant="outline"
            fullWidth
            iconName="Bell"
            onClick={() => {
              const allEnabled = { ...localPreferences };
              notificationCategories?.forEach(category => {
                allEnabled[category.id] = {};
                category?.settings?.forEach(setting => {
                  allEnabled[category.id][setting.key] = true;
                });
              });
              setLocalPreferences(allEnabled);
              setHasChanges(true);
            }}
          >
            Enable All
          </Button>
          
          <Button
            variant="outline"
            fullWidth
            iconName="BellOff"
            onClick={() => {
              const allDisabled = { ...localPreferences };
              notificationCategories?.forEach(category => {
                allDisabled[category.id] = {};
                category?.settings?.forEach(setting => {
                  allDisabled[category.id][setting.key] = false;
                });
              });
              setLocalPreferences(allDisabled);
              setHasChanges(true);
            }}
          >
            Disable All
          </Button>
          
          <Button
            variant="outline"
            fullWidth
            iconName="RotateCcw"
            onClick={() => {
              const essentialOnly = { ...localPreferences };
              notificationCategories?.forEach(category => {
                essentialOnly[category.id] = {};
                category?.settings?.forEach(setting => {
                  // Enable only essential notifications
                  const isEssential = ['bookingConfirmation', 'bookingChanges', 'securityAlerts', 'paymentUpdates']?.includes(setting?.key);
                  essentialOnly[category.id][setting.key] = isEssential;
                });
              });
              setLocalPreferences(essentialOnly);
              setHasChanges(true);
            }}
          >
            Essential Only
          </Button>
        </div>
      </motion.div>
      {/* Save Changes Banner */}
      {hasChanges && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed bottom-6 left-6 right-6 bg-primary text-primary-foreground rounded-brand-lg p-4 shadow-xl z-40"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Icon name="AlertCircle" size={20} />
              <span className="font-medium">You have unsaved changes</span>
            </div>
            <div className="flex space-x-3">
              <Button variant="outline" size="sm" onClick={handleResetChanges} className="bg-white/20 border-white/30 text-white hover:bg-white/30">
                Discard
              </Button>
              <Button variant="outline" size="sm" onClick={handleSaveChanges} className="bg-white text-primary hover:bg-white/90">
                Save Changes
              </Button>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default NotificationPreferencesSection;