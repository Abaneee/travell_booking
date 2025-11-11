import React, { useState } from 'react';

import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const PassengerDetails = ({ onNext, onBack, selectedJourney, setSelectedJourney }) => {
  const [passengers, setPassengers] = useState(
    Array.from({ length: selectedJourney?.selectedSeats?.length || 1 }, (_, index) => ({
      id: index + 1,
      seatNumber: selectedJourney?.selectedSeats?.[index] || index + 1,
      firstName: '',
      lastName: '',
      age: '',
      gender: '',
      phone: '',
      email: '',
      idType: '',
      idNumber: '',
      emergencyContact: '',
      emergencyPhone: ''
    }))
  );

  const [contactDetails, setContactDetails] = useState({
    email: '',
    phone: '',
    alternatePhone: '',
    address: '',
    city: '',
    state: '',
    zipCode: ''
  });

  const [preferences, setPreferences] = useState({
    smsUpdates: true,
    emailUpdates: true,
    whatsappUpdates: false,
    specialAssistance: false,
    mealPreference: '',
    additionalRequests: ''
  });

  const genderOptions = [
    { value: 'male', label: 'Male' },
    { value: 'female', label: 'Female' },
    { value: 'other', label: 'Other' }
  ];

  const idTypeOptions = [
    { value: 'passport', label: 'Passport' },
    { value: 'license', label: 'Driver License' },
    { value: 'national_id', label: 'National ID' },
    { value: 'student_id', label: 'Student ID' }
  ];

  const stateOptions = [
    { value: 'ny', label: 'New York' },
    { value: 'ca', label: 'California' },
    { value: 'tx', label: 'Texas' },
    { value: 'fl', label: 'Florida' },
    { value: 'il', label: 'Illinois' }
  ];

  const mealOptions = [
    { value: 'vegetarian', label: 'Vegetarian' },
    { value: 'vegan', label: 'Vegan' },
    { value: 'halal', label: 'Halal' },
    { value: 'kosher', label: 'Kosher' },
    { value: 'none', label: 'No Preference' }
  ];

  const updatePassenger = (index, field, value) => {
    const updatedPassengers = [...passengers];
    updatedPassengers[index] = { ...updatedPassengers?.[index], [field]: value };
    setPassengers(updatedPassengers);
  };

  const updateContactDetails = (field, value) => {
    setContactDetails({ ...contactDetails, [field]: value });
  };

  const updatePreferences = (field, value) => {
    setPreferences({ ...preferences, [field]: value });
  };

  const validateForm = () => {
    // Basic validation
    for (let passenger of passengers) {
      if (!passenger?.firstName || !passenger?.lastName || !passenger?.age || !passenger?.gender) {
        return false;
      }
    }
    if (!contactDetails?.email || !contactDetails?.phone) {
      return false;
    }
    return true;
  };

  const handleContinue = () => {
    if (validateForm()) {
      setSelectedJourney({
        ...selectedJourney,
        passengers,
        contactDetails,
        preferences
      });
      onNext();
    }
  };

  return (
    <div className="space-y-6">
      {/* Passenger Information */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-6">Passenger Information</h3>
        
        {passengers?.map((passenger, index) => (
          <div key={passenger?.id} className="mb-8 last:mb-0">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-medium">
                {passenger?.seatNumber}
              </div>
              <h4 className="font-medium text-foreground">
                Passenger {index + 1} - Seat {passenger?.seatNumber}
              </h4>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
              <Input
                label="First Name"
                type="text"
                placeholder="Enter first name"
                value={passenger?.firstName}
                onChange={(e) => updatePassenger(index, 'firstName', e?.target?.value)}
                required
              />
              
              <Input
                label="Last Name"
                type="text"
                placeholder="Enter last name"
                value={passenger?.lastName}
                onChange={(e) => updatePassenger(index, 'lastName', e?.target?.value)}
                required
              />
              
              <Input
                label="Age"
                type="number"
                placeholder="Age"
                value={passenger?.age}
                onChange={(e) => updatePassenger(index, 'age', e?.target?.value)}
                required
              />
              
              <Select
                label="Gender"
                options={genderOptions}
                value={passenger?.gender}
                onChange={(value) => updatePassenger(index, 'gender', value)}
                placeholder="Select gender"
                required
              />
              
              <Input
                label="Phone Number"
                type="tel"
                placeholder="+1 (555) 123-4567"
                value={passenger?.phone}
                onChange={(e) => updatePassenger(index, 'phone', e?.target?.value)}
              />
              
              <Input
                label="Email Address"
                type="email"
                placeholder="passenger@email.com"
                value={passenger?.email}
                onChange={(e) => updatePassenger(index, 'email', e?.target?.value)}
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Select
                label="ID Type"
                options={idTypeOptions}
                value={passenger?.idType}
                onChange={(value) => updatePassenger(index, 'idType', value)}
                placeholder="Select ID type"
              />
              
              <Input
                label="ID Number"
                type="text"
                placeholder="Enter ID number"
                value={passenger?.idNumber}
                onChange={(e) => updatePassenger(index, 'idNumber', e?.target?.value)}
              />
            </div>
            
            {index < passengers?.length - 1 && (
              <div className="border-b border-border mt-6"></div>
            )}
          </div>
        ))}
      </div>
      {/* Contact Information */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Contact Information</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <Input
            label="Primary Email"
            type="email"
            placeholder="your@email.com"
            value={contactDetails?.email}
            onChange={(e) => updateContactDetails('email', e?.target?.value)}
            required
          />
          
          <Input
            label="Primary Phone"
            type="tel"
            placeholder="+1 (555) 123-4567"
            value={contactDetails?.phone}
            onChange={(e) => updateContactDetails('phone', e?.target?.value)}
            required
          />
          
          <Input
            label="Alternate Phone"
            type="tel"
            placeholder="+1 (555) 987-6543"
            value={contactDetails?.alternatePhone}
            onChange={(e) => updateContactDetails('alternatePhone', e?.target?.value)}
          />
          
          <Input
            label="Address"
            type="text"
            placeholder="Street address"
            value={contactDetails?.address}
            onChange={(e) => updateContactDetails('address', e?.target?.value)}
          />
          
          <Input
            label="City"
            type="text"
            placeholder="City"
            value={contactDetails?.city}
            onChange={(e) => updateContactDetails('city', e?.target?.value)}
          />
          
          <Select
            label="State"
            options={stateOptions}
            value={contactDetails?.state}
            onChange={(value) => updateContactDetails('state', value)}
            placeholder="Select state"
          />
        </div>
      </div>
      {/* Preferences & Special Requests */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Preferences & Notifications</h3>
        
        <div className="space-y-4 mb-6">
          <Checkbox
            label="SMS Updates"
            description="Receive booking confirmations and travel updates via SMS"
            checked={preferences?.smsUpdates}
            onChange={(e) => updatePreferences('smsUpdates', e?.target?.checked)}
          />
          
          <Checkbox
            label="Email Updates"
            description="Receive detailed booking information and receipts via email"
            checked={preferences?.emailUpdates}
            onChange={(e) => updatePreferences('emailUpdates', e?.target?.checked)}
          />
          
          <Checkbox
            label="WhatsApp Updates"
            description="Get real-time tracking updates on WhatsApp"
            checked={preferences?.whatsappUpdates}
            onChange={(e) => updatePreferences('whatsappUpdates', e?.target?.checked)}
          />
          
          <Checkbox
            label="Special Assistance Required"
            description="Need wheelchair access, elderly assistance, or other special services"
            checked={preferences?.specialAssistance}
            onChange={(e) => updatePreferences('specialAssistance', e?.target?.checked)}
          />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Select
            label="Meal Preference"
            options={mealOptions}
            value={preferences?.mealPreference}
            onChange={(value) => updatePreferences('mealPreference', value)}
            placeholder="Select meal preference"
          />
          
          <Input
            label="Additional Requests"
            type="text"
            placeholder="Any special requests or requirements"
            value={preferences?.additionalRequests}
            onChange={(e) => updatePreferences('additionalRequests', e?.target?.value)}
          />
        </div>
      </div>
      {/* Emergency Contact */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Emergency Contact</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Emergency Contact Name"
            type="text"
            placeholder="Full name"
            value={passengers?.[0]?.emergencyContact || ''}
            onChange={(e) => updatePassenger(0, 'emergencyContact', e?.target?.value)}
          />
          
          <Input
            label="Emergency Contact Phone"
            type="tel"
            placeholder="+1 (555) 123-4567"
            value={passengers?.[0]?.emergencyPhone || ''}
            onChange={(e) => updatePassenger(0, 'emergencyPhone', e?.target?.value)}
          />
        </div>
      </div>
      {/* Navigation Buttons */}
      <div className="flex justify-between">
        <Button 
          variant="outline" 
          iconName="ArrowLeft" 
          iconPosition="left"
          onClick={onBack}
        >
          Back to Seats
        </Button>
        
        <Button 
          variant="default" 
          iconName="ArrowRight" 
          iconPosition="right"
          onClick={handleContinue}
          disabled={!validateForm()}
        >
          Continue to Payment
        </Button>
      </div>
    </div>
  );
};

export default PassengerDetails;