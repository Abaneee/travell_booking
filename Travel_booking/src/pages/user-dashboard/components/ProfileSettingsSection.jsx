import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const ProfileSettingsSection = ({ profile, onUpdateProfile, onChangePassword, onDeleteAccount }) => {
  const [activeTab, setActiveTab] = useState('profile');
  const [profileData, setProfileData] = useState(profile);
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [hasChanges, setHasChanges] = useState(false);

  const tabs = [
    { id: 'profile', label: 'Profile Information', icon: 'User' },
    { id: 'preferences', label: 'Travel Preferences', icon: 'Settings' },
    { id: 'accessibility', label: 'Accessibility', icon: 'Accessibility' },
    { id: 'security', label: 'Security', icon: 'Shield' },
    { id: 'privacy', label: 'Privacy', icon: 'Lock' }
  ];

  const languageOptions = [
    { value: 'en', label: 'English' },
    { value: 'es', label: 'Spanish' },
    { value: 'fr', label: 'French' },
    { value: 'de', label: 'German' },
    { value: 'it', label: 'Italian' }
  ];

  const timezoneOptions = [
    { value: 'UTC-8', label: 'Pacific Time (UTC-8)' },
    { value: 'UTC-7', label: 'Mountain Time (UTC-7)' },
    { value: 'UTC-6', label: 'Central Time (UTC-6)' },
    { value: 'UTC-5', label: 'Eastern Time (UTC-5)' },
    { value: 'UTC+0', label: 'Greenwich Mean Time (UTC+0)' }
  ];

  const seatPreferenceOptions = [
    { value: 'window', label: 'Window Seat' },
    { value: 'aisle', label: 'Aisle Seat' },
    { value: 'any', label: 'No Preference' }
  ];

  const accessibilityOptions = [
    { key: 'wheelchairAccess', label: 'Wheelchair accessible vehicles', description: 'Prefer buses with wheelchair accessibility' },
    { key: 'hearingAssistance', label: 'Hearing assistance', description: 'Visual announcements and alerts' },
    { key: 'visualAssistance', label: 'Visual assistance', description: 'Audio announcements and screen reader support' },
    { key: 'mobilityAssistance', label: 'Mobility assistance', description: 'Priority boarding and assistance' }
  ];

  const privacyOptions = [
    { key: 'shareData', label: 'Share travel data for improvements', description: 'Help us improve our services with anonymized data' },
    { key: 'marketingEmails', label: 'Receive marketing communications', description: 'Get updates about new routes and offers' },
    { key: 'thirdPartySharing', label: 'Allow third-party integrations', description: 'Share data with partner services for better experience' },
    { key: 'locationTracking', label: 'Location-based services', description: 'Use location for personalized recommendations' }
  ];

  const handleProfileChange = (field, value) => {
    setProfileData({ ...profileData, [field]: value });
    setHasChanges(true);
  };

  const handleSaveProfile = () => {
    onUpdateProfile(profileData);
    setHasChanges(false);
  };

  const handlePasswordChange = (e) => {
    e?.preventDefault();
    if (passwordData?.newPassword !== passwordData?.confirmPassword) {
      alert('Passwords do not match');
      return;
    }
    onChangePassword(passwordData);
    setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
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
              <Icon name="User" size={24} className="mr-3 text-primary" />
              Profile & Settings
            </h2>
            <p className="text-muted-foreground">Manage your account information and preferences</p>
          </div>
          {hasChanges && (
            <Button variant="default" size="sm" iconName="Save" onClick={handleSaveProfile}>
              Save Changes
            </Button>
          )}
        </div>
      </motion.div>
      <div className="grid lg:grid-cols-4 gap-6">
        {/* Tab Navigation */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-1"
        >
          <div className="bg-card rounded-brand-lg border border-border p-4">
            <nav className="space-y-2">
              {tabs?.map((tab) => (
                <button
                  key={tab?.id}
                  onClick={() => setActiveTab(tab?.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-brand text-left transition-all duration-300 ${
                    activeTab === tab?.id
                      ? 'bg-primary text-primary-foreground shadow-md'
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                  }`}
                >
                  <Icon name={tab?.icon} size={18} />
                  <span className="font-medium">{tab?.label}</span>
                </button>
              ))}
            </nav>
          </div>
        </motion.div>

        {/* Content Area */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-3"
        >
          <div className="bg-card rounded-brand-lg border border-border p-6">
            {activeTab === 'profile' && (
              <div className="space-y-6">
                <div className="flex items-center space-x-6 pb-6 border-b border-border">
                  <div className="relative">
                    <Image
                      src={profileData?.avatar}
                      alt={profileData?.avatarAlt}
                      className="w-24 h-24 rounded-full object-cover"
                    />
                    <button className="absolute bottom-0 right-0 w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center hover:bg-primary/90 transition-colors duration-200">
                      <Icon name="Camera" size={16} />
                    </button>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">{profileData?.name}</h3>
                    <p className="text-muted-foreground">{profileData?.email}</p>
                    <p className="text-sm text-muted-foreground">Member since {profileData?.memberSince}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Input
                    label="Full Name"
                    value={profileData?.name}
                    onChange={(e) => handleProfileChange('name', e?.target?.value)}
                  />
                  <Input
                    label="Email Address"
                    type="email"
                    value={profileData?.email}
                    onChange={(e) => handleProfileChange('email', e?.target?.value)}
                  />
                  <Input
                    label="Phone Number"
                    type="tel"
                    value={profileData?.phone}
                    onChange={(e) => handleProfileChange('phone', e?.target?.value)}
                  />
                  <Input
                    label="Date of Birth"
                    type="date"
                    value={profileData?.dateOfBirth}
                    onChange={(e) => handleProfileChange('dateOfBirth', e?.target?.value)}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Select
                    label="Preferred Language"
                    options={languageOptions}
                    value={profileData?.language}
                    onChange={(value) => handleProfileChange('language', value)}
                  />
                  <Select
                    label="Timezone"
                    options={timezoneOptions}
                    value={profileData?.timezone}
                    onChange={(value) => handleProfileChange('timezone', value)}
                  />
                </div>

                <Input
                  label="Address"
                  value={profileData?.address}
                  onChange={(e) => handleProfileChange('address', e?.target?.value)}
                  placeholder="Street address, city, state, zip code"
                />
              </div>
            )}

            {activeTab === 'preferences' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold mb-4">Travel Preferences</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Select
                      label="Preferred Seat Type"
                      options={seatPreferenceOptions}
                      value={profileData?.seatPreference}
                      onChange={(value) => handleProfileChange('seatPreference', value)}
                    />
                    <Input
                      label="Emergency Contact"
                      value={profileData?.emergencyContact}
                      onChange={(e) => handleProfileChange('emergencyContact', e?.target?.value)}
                      placeholder="Name and phone number"
                    />
                  </div>
                </div>

                <div>
                  <h4 className="font-medium mb-3">Booking Preferences</h4>
                  <div className="space-y-3">
                    <Checkbox
                      checked={profileData?.autoSelectSeat}
                      onChange={(e) => handleProfileChange('autoSelectSeat', e?.target?.checked)}
                      label="Automatically select preferred seat type"
                    />
                    <Checkbox
                      checked={profileData?.savePaymentMethod}
                      onChange={(e) => handleProfileChange('savePaymentMethod', e?.target?.checked)}
                      label="Save payment methods for faster checkout"
                    />
                    <Checkbox
                      checked={profileData?.enableQuickBook}
                      onChange={(e) => handleProfileChange('enableQuickBook', e?.target?.checked)}
                      label="Enable one-click booking for saved routes"
                    />
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'accessibility' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold mb-2">Accessibility Needs</h3>
                  <p className="text-muted-foreground mb-6">Help us provide better assistance during your travels</p>
                </div>

                <div className="space-y-4">
                  {accessibilityOptions?.map((option) => (
                    <div key={option?.key} className="border border-border rounded-brand p-4">
                      <Checkbox
                        checked={profileData?.accessibility?.[option?.key] || false}
                        onChange={(e) => handleProfileChange('accessibility', {
                          ...profileData?.accessibility,
                          [option?.key]: e?.target?.checked
                        })}
                        label={
                          <div>
                            <p className="font-medium">{option?.label}</p>
                            <p className="text-sm text-muted-foreground mt-1">{option?.description}</p>
                          </div>
                        }
                      />
                    </div>
                  ))}
                </div>

                <Input
                  label="Additional Accessibility Notes"
                  value={profileData?.accessibilityNotes || ''}
                  onChange={(e) => handleProfileChange('accessibilityNotes', e?.target?.value)}
                  placeholder="Any specific requirements or assistance needed"
                />
              </div>
            )}

            {activeTab === 'security' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold mb-4">Security Settings</h3>
                </div>

                <form onSubmit={handlePasswordChange} className="space-y-4">
                  <h4 className="font-medium">Change Password</h4>
                  <Input
                    label="Current Password"
                    type="password"
                    value={passwordData?.currentPassword}
                    onChange={(e) => setPasswordData({...passwordData, currentPassword: e?.target?.value})}
                  />
                  <Input
                    label="New Password"
                    type="password"
                    value={passwordData?.newPassword}
                    onChange={(e) => setPasswordData({...passwordData, newPassword: e?.target?.value})}
                  />
                  <Input
                    label="Confirm New Password"
                    type="password"
                    value={passwordData?.confirmPassword}
                    onChange={(e) => setPasswordData({...passwordData, confirmPassword: e?.target?.value})}
                  />
                  <Button type="submit" variant="default" iconName="Lock">
                    Update Password
                  </Button>
                </form>

                <div className="pt-6 border-t border-border">
                  <h4 className="font-medium mb-3">Two-Factor Authentication</h4>
                  <div className="flex items-center justify-between p-4 border border-border rounded-brand">
                    <div>
                      <p className="font-medium">SMS Authentication</p>
                      <p className="text-sm text-muted-foreground">Receive codes via text message</p>
                    </div>
                    <Button variant="outline" size="sm">
                      {profileData?.twoFactorEnabled ? 'Disable' : 'Enable'}
                    </Button>
                  </div>
                </div>

                <div className="pt-6 border-t border-border">
                  <h4 className="font-medium mb-3 text-error">Danger Zone</h4>
                  <div className="border border-error/20 rounded-brand p-4 bg-error/5">
                    <p className="text-sm text-muted-foreground mb-4">
                      Once you delete your account, there is no going back. Please be certain.
                    </p>
                    <Button variant="destructive" size="sm" iconName="Trash2" onClick={onDeleteAccount}>
                      Delete Account
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'privacy' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold mb-2">Privacy Settings</h3>
                  <p className="text-muted-foreground mb-6">Control how your data is used and shared</p>
                </div>

                <div className="space-y-4">
                  {privacyOptions?.map((option) => (
                    <div key={option?.key} className="border border-border rounded-brand p-4">
                      <Checkbox
                        checked={profileData?.privacy?.[option?.key] || false}
                        onChange={(e) => handleProfileChange('privacy', {
                          ...profileData?.privacy,
                          [option?.key]: e?.target?.checked
                        })}
                        label={
                          <div>
                            <p className="font-medium">{option?.label}</p>
                            <p className="text-sm text-muted-foreground mt-1">{option?.description}</p>
                          </div>
                        }
                      />
                    </div>
                  ))}
                </div>

                <div className="pt-6 border-t border-border">
                  <h4 className="font-medium mb-3">Data Export</h4>
                  <p className="text-sm text-muted-foreground mb-4">
                    Download a copy of all your data including bookings, preferences, and activity history.
                  </p>
                  <Button variant="outline" iconName="Download">
                    Export My Data
                  </Button>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ProfileSettingsSection;