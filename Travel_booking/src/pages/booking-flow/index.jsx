import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import StepIndicator from './components/StepIndicator';
import JourneySelection from './components/JourneySelection';
import SeatSelection from './components/SeatSelection';
import PassengerDetails from './components/PassengerDetails';
import PaymentSection from './components/PaymentSection';
import BookingConfirmation from './components/BookingConfirmation';

const BookingFlow = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedJourney, setSelectedJourney] = useState({
    from: '',
    to: '',
    date: '',
    passengers: 1,
    selectedBus: null,
    selectedSeats: [],
    totalPrice: 0
  });

  const totalSteps = 5;

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleStartOver = () => {
    setCurrentStep(1);
    setSelectedJourney({
      from: '',
      to: '',
      date: '',
      passengers: 1,
      selectedBus: null,
      selectedSeats: [],
      totalPrice: 0
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <JourneySelection
            onNext={handleNext}
            selectedJourney={selectedJourney}
            setSelectedJourney={setSelectedJourney}
          />
        );
      case 2:
        return (
          <SeatSelection
            onNext={handleNext}
            onBack={handleBack}
            selectedJourney={selectedJourney}
            setSelectedJourney={setSelectedJourney}
          />
        );
      case 3:
        return (
          <PassengerDetails
            onNext={handleNext}
            onBack={handleBack}
            selectedJourney={selectedJourney}
            setSelectedJourney={setSelectedJourney}
          />
        );
      case 4:
        return (
          <PaymentSection
            onNext={handleNext}
            onBack={handleBack}
            selectedJourney={selectedJourney}
            setSelectedJourney={setSelectedJourney}
          />
        );
      case 5:
        return (
          <BookingConfirmation
            selectedJourney={selectedJourney}
            onStartOver={handleStartOver}
          />
        );
      default:
        return null;
    }
  };

  const getStepTitle = () => {
    const titles = {
      1: 'Select Your Journey',
      2: 'Choose Your Seats',
      3: 'Passenger Information',
      4: 'Payment Details',
      5: 'Booking Confirmation'
    };
    return titles?.[currentStep] || 'Booking Flow';
  };

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>{getStepTitle()} - TravelTracker Pro</title>
        <meta name="description" content="Complete your bus booking with TravelTracker Pro's secure and user-friendly booking flow. Select seats, enter details, and pay safely." />
        <meta name="keywords" content="bus booking, seat selection, online payment, travel booking, TravelTracker Pro" />
      </Helmet>

      <Header />

      <main className="pt-20 pb-12">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          {/* Page Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">
              {getStepTitle()}
            </h1>
            <p className="text-muted-foreground">
              {currentStep === 5 
                ? 'Your booking has been confirmed successfully!' :'Complete your booking in just a few simple steps'
              }
            </p>
          </div>

          {/* Step Indicator */}
          {currentStep < 5 && (
            <StepIndicator 
              currentStep={currentStep} 
              totalSteps={totalSteps} 
            />
          )}

          {/* Current Step Content */}
          <div className="animate-in fade-in duration-500">
            {renderCurrentStep()}
          </div>

          {/* Help Section */}
          {currentStep < 5 && (
            <div className="mt-12 text-center">
              <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="font-semibold text-foreground mb-2">Need Help?</h3>
                <p className="text-muted-foreground mb-4">
                  Our customer support team is available 24/7 to assist you with your booking.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <a 
                    href="tel:+1-800-TRAVEL" 
                    className="inline-flex items-center justify-center px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors duration-200"
                  >
                    📞 Call Support
                  </a>
                  <a 
                    href="mailto:support@traveltracker.com" 
                    className="inline-flex items-center justify-center px-4 py-2 border border-border text-foreground rounded-lg hover:bg-muted transition-colors duration-200"
                  >
                    ✉️ Email Us
                  </a>
                  <button className="inline-flex items-center justify-center px-4 py-2 border border-border text-foreground rounded-lg hover:bg-muted transition-colors duration-200">
                    💬 Live Chat
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Background Animation */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-success/5 rounded-full blur-3xl animate-float" style={{ animationDelay: '4s' }}></div>
      </div>
    </div>
  );
};

export default BookingFlow;