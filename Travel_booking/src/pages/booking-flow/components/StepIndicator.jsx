import React from 'react';
import Icon from '../../../components/AppIcon';

const StepIndicator = ({ currentStep, totalSteps }) => {
  const steps = [
    { id: 1, title: 'Select Journey', icon: 'MapPin' },
    { id: 2, title: 'Choose Seats', icon: 'Users' },
    { id: 3, title: 'Passenger Details', icon: 'User' },
    { id: 4, title: 'Payment', icon: 'CreditCard' },
    { id: 5, title: 'Confirmation', icon: 'CheckCircle' }
  ];

  const progressPercentage = ((currentStep - 1) / (totalSteps - 1)) * 100;

  return (
    <div className="bg-card border border-border rounded-lg p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-foreground">Booking Progress</h2>
        <span className="text-sm text-muted-foreground">
          Step {currentStep} of {totalSteps}
        </span>
      </div>
      {/* Progress Bar */}
      <div className="relative mb-6">
        <div className="w-full bg-muted rounded-full h-2">
          <div 
            className="bg-gradient-to-r from-primary to-accent h-2 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${progressPercentage}%` }}
          ></div>
        </div>
        <div 
          className="absolute top-0 h-2 bg-primary/20 rounded-full animate-pulse"
          style={{ width: `${Math.min(progressPercentage + 10, 100)}%` }}
        ></div>
      </div>
      {/* Step Icons */}
      <div className="flex justify-between items-center">
        {steps?.map((step, index) => (
          <div key={step?.id} className="flex flex-col items-center">
            <div 
              className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                step?.id < currentStep 
                  ? 'bg-success text-success-foreground shadow-lg' 
                  : step?.id === currentStep 
                  ? 'bg-primary text-primary-foreground shadow-lg animate-pulse' 
                  : 'bg-muted text-muted-foreground'
              }`}
            >
              {step?.id < currentStep ? (
                <Icon name="Check" size={16} />
              ) : (
                <Icon name={step?.icon} size={16} />
              )}
            </div>
            <span 
              className={`text-xs mt-2 text-center transition-colors duration-300 ${
                step?.id <= currentStep ? 'text-foreground font-medium' : 'text-muted-foreground'
              }`}
            >
              {step?.title}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StepIndicator;