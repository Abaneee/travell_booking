import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const BookingConfirmation = ({ selectedJourney, onStartOver }) => {
  const [showParticles, setShowParticles] = useState(false);
  const [downloadingTicket, setDownloadingTicket] = useState(false);

  useEffect(() => {
    // Trigger particle animation on mount
    setShowParticles(true);
    
    // Auto-hide particles after animation
    const timer = setTimeout(() => {
      setShowParticles(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const handleDownloadTicket = () => {
    setDownloadingTicket(true);
    
    // Simulate ticket download
    setTimeout(() => {
      setDownloadingTicket(false);
      // In real app, this would trigger actual download
      console.log('Downloading ticket...');
    }, 2000);
  };

  const handleSendTicket = (method) => {
    console.log(`Sending ticket via ${method}`);
    // In real app, this would send ticket via selected method
  };

  const formatDate = (dateString) => {
    return new Date(dateString)?.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatTime = (timeString) => {
    return new Date(`2000-01-01 ${timeString}`)?.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  return (
    <div className="space-y-6 relative">
      {/* Success Animation */}
      <div className="relative">
        {showParticles && (
          <div className="absolute inset-0 pointer-events-none">
            {Array.from({ length: 20 }, (_, i) => (
              <div
                key={i}
                className="absolute w-2 h-2 bg-success rounded-full animate-bounce"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 2}s`,
                  animationDuration: `${1 + Math.random()}s`
                }}
              ></div>
            ))}
          </div>
        )}
        
        <div className="bg-card border border-border rounded-lg p-8 text-center">
          <div className="w-20 h-20 bg-success text-success-foreground rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
            <Icon name="CheckCircle" size={40} />
          </div>
          
          <h2 className="text-2xl font-bold text-foreground mb-2">Booking Confirmed!</h2>
          <p className="text-muted-foreground mb-4">
            Your journey has been successfully booked. Get ready for a comfortable trip!
          </p>
          
          <div className="bg-primary/10 text-primary px-4 py-2 rounded-full inline-block">
            <span className="font-mono font-semibold">
              Booking ID: {selectedJourney?.bookingId}
            </span>
          </div>
        </div>
      </div>
      {/* Booking Details */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Journey Details</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Route Information */}
          <div className="space-y-4">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-primary/10 text-primary rounded-lg flex items-center justify-center">
                <Icon name="MapPin" size={20} />
              </div>
              <div>
                <p className="font-medium text-foreground">
                  {selectedJourney?.from} → {selectedJourney?.to}
                </p>
                <p className="text-sm text-muted-foreground">
                  {formatDate(selectedJourney?.date)}
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-accent/10 text-accent rounded-lg flex items-center justify-center">
                <Icon name="Clock" size={20} />
              </div>
              <div>
                <p className="font-medium text-foreground">
                  {selectedJourney?.selectedBus?.departure} - {selectedJourney?.selectedBus?.arrival}
                </p>
                <p className="text-sm text-muted-foreground">
                  Duration: {selectedJourney?.selectedBus?.duration}
                </p>
              </div>
            </div>
          </div>
          
          {/* Bus Information */}
          <div className="space-y-4">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-warning/10 text-warning rounded-lg flex items-center justify-center">
                <Icon name="Bus" size={20} />
              </div>
              <div>
                <p className="font-medium text-foreground">
                  {selectedJourney?.selectedBus?.operator}
                </p>
                <p className="text-sm text-muted-foreground">
                  {selectedJourney?.selectedBus?.busType} Class
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-success/10 text-success rounded-lg flex items-center justify-center">
                <Icon name="Users" size={20} />
              </div>
              <div>
                <p className="font-medium text-foreground">
                  Seats: {selectedJourney?.selectedSeats?.join(', ')}
                </p>
                <p className="text-sm text-muted-foreground">
                  {selectedJourney?.passengers?.length} Passenger(s)
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Passenger Information */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Passenger Information</h3>
        
        <div className="space-y-4">
          {selectedJourney?.passengers?.map((passenger, index) => (
            <div key={passenger?.id} className="flex items-center justify-between p-4 bg-muted rounded-lg">
              <div className="flex items-center space-x-4">
                <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-medium">
                  {passenger?.seatNumber}
                </div>
                <div>
                  <p className="font-medium text-foreground">
                    {passenger?.firstName} {passenger?.lastName}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {passenger?.age} years • {passenger?.gender}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-medium text-foreground">Seat {passenger?.seatNumber}</p>
                <p className="text-sm text-muted-foreground">${selectedJourney?.selectedBus?.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* QR Code & Ticket Actions */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Digital Ticket</h3>
        
        <div className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-6">
          {/* QR Code */}
          <div className="flex-shrink-0">
            <div className="w-32 h-32 bg-muted border-2 border-dashed border-border rounded-lg flex items-center justify-center">
              <div className="text-center">
                <Icon name="QrCode" size={40} className="text-muted-foreground mx-auto mb-2" />
                <p className="text-xs text-muted-foreground">QR Code</p>
              </div>
            </div>
          </div>
          
          {/* Ticket Actions */}
          <div className="flex-1 space-y-3">
            <p className="text-muted-foreground">
              Show this QR code at the boarding point or download your ticket for offline access.
            </p>
            
            <div className="flex flex-wrap gap-3">
              <Button 
                variant="default" 
                iconName="Download" 
                iconPosition="left"
                onClick={handleDownloadTicket}
                loading={downloadingTicket}
              >
                Download Ticket
              </Button>
              
              <Button 
                variant="outline" 
                iconName="Mail" 
                iconPosition="left"
                onClick={() => handleSendTicket('email')}
              >
                Email Ticket
              </Button>
              
              <Button 
                variant="outline" 
                iconName="MessageSquare" 
                iconPosition="left"
                onClick={() => handleSendTicket('sms')}
              >
                SMS Ticket
              </Button>
            </div>
          </div>
        </div>
      </div>
      {/* Important Information */}
      <div className="bg-warning/10 border border-warning/20 rounded-lg p-6">
        <div className="flex items-start space-x-3">
          <Icon name="AlertTriangle" size={20} className="text-warning flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="font-semibold text-foreground mb-2">Important Information</h4>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Please arrive at the boarding point 15 minutes before departure</li>
              <li>• Carry a valid photo ID for verification</li>
              <li>• Keep your ticket (digital or printed) ready for inspection</li>
              <li>• Contact support for any changes or cancellations</li>
            </ul>
          </div>
        </div>
      </div>
      {/* Next Steps */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">What's Next?</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center p-4">
            <div className="w-12 h-12 bg-primary/10 text-primary rounded-lg flex items-center justify-center mx-auto mb-3">
              <Icon name="Bell" size={20} />
            </div>
            <h4 className="font-medium text-foreground mb-2">Get Updates</h4>
            <p className="text-sm text-muted-foreground">
              Receive real-time notifications about your journey
            </p>
          </div>
          
          <div className="text-center p-4">
            <div className="w-12 h-12 bg-accent/10 text-accent rounded-lg flex items-center justify-center mx-auto mb-3">
              <Icon name="MapPin" size={20} />
            </div>
            <h4 className="font-medium text-foreground mb-2">Track Live</h4>
            <p className="text-sm text-muted-foreground">
              Monitor your bus location in real-time
            </p>
          </div>
          
          <div className="text-center p-4">
            <div className="w-12 h-12 bg-success/10 text-success rounded-lg flex items-center justify-center mx-auto mb-3">
              <Icon name="Star" size={20} />
            </div>
            <h4 className="font-medium text-foreground mb-2">Rate Trip</h4>
            <p className="text-sm text-muted-foreground">
              Share your experience after the journey
            </p>
          </div>
        </div>
      </div>
      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4">
        <Button 
          variant="default" 
          iconName="MapPin" 
          iconPosition="left"
          fullWidth
          onClick={() => window.open('/live-tracking-hub', '_blank')}
        >
          Track My Bus
        </Button>
        
        <Button 
          variant="outline" 
          iconName="User" 
          iconPosition="left"
          fullWidth
          onClick={() => window.open('/user-dashboard', '_blank')}
        >
          View Dashboard
        </Button>
        
        <Button 
          variant="outline" 
          iconName="Plus" 
          iconPosition="left"
          fullWidth
          onClick={onStartOver}
        >
          Book Another Trip
        </Button>
      </div>
    </div>
  );
};

export default BookingConfirmation;