import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SeatSelection = ({ onNext, onBack, selectedJourney, setSelectedJourney }) => {
  const [selectedSeats, setSelectedSeats] = useState([]);
  
  // Generate seat layout (40 seats in 2-2 configuration)
  const generateSeats = () => {
    const seats = [];
    const bookedSeats = [2, 5, 8, 12, 15, 23, 28, 31, 35, 38]; // Mock booked seats
    const femaleReservedSeats = [1, 3, 9, 11, 17, 19]; // Mock female reserved seats
    
    for (let i = 1; i <= 40; i++) {
      seats?.push({
        id: i,
        number: i,
        isBooked: bookedSeats?.includes(i),
        isFemaleReserved: femaleReservedSeats?.includes(i),
        isSelected: selectedSeats?.includes(i),
        price: selectedJourney?.selectedBus?.price || 45
      });
    }
    return seats;
  };

  const seats = generateSeats();
  const maxPassengers = selectedJourney?.passengers || 1;

  const handleSeatClick = (seat) => {
    if (seat?.isBooked) return;
    
    if (selectedSeats?.includes(seat?.id)) {
      // Deselect seat
      setSelectedSeats(selectedSeats?.filter(id => id !== seat?.id));
    } else {
      // Select seat (if under passenger limit)
      if (selectedSeats?.length < maxPassengers) {
        setSelectedSeats([...selectedSeats, seat?.id]);
      }
    }
  };

  const getSeatClass = (seat) => {
    let baseClass = "w-8 h-8 rounded-t-lg border-2 cursor-pointer transition-all duration-300 flex items-center justify-center text-xs font-medium relative";
    
    if (seat?.isBooked) {
      return `${baseClass} bg-error border-error text-error-foreground cursor-not-allowed opacity-75`;
    }
    
    if (seat?.isSelected) {
      return `${baseClass} bg-primary border-primary text-primary-foreground shadow-lg animate-pulse scale-110`;
    }
    
    if (seat?.isFemaleReserved) {
      return `${baseClass} bg-pink-100 border-pink-300 text-pink-700 hover:bg-pink-200 hover:border-pink-400`;
    }
    
    return `${baseClass} bg-success/10 border-success text-success hover:bg-success hover:text-success-foreground hover:shadow-md hover:scale-105`;
  };

  const handleContinue = () => {
    if (selectedSeats?.length === maxPassengers) {
      setSelectedJourney({
        ...selectedJourney,
        selectedSeats: selectedSeats,
        totalPrice: selectedSeats?.length * (selectedJourney?.selectedBus?.price || 45)
      });
      onNext();
    }
  };

  const totalPrice = selectedSeats?.length * (selectedJourney?.selectedBus?.price || 45);

  return (
    <div className="space-y-6">
      {/* Bus Layout */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-semibold text-foreground">Select Your Seats</h3>
          <div className="text-sm text-muted-foreground">
            {selectedSeats?.length} of {maxPassengers} seats selected
          </div>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap gap-4 mb-6 p-4 bg-muted rounded-lg">
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-success/10 border-2 border-success rounded-t-lg"></div>
            <span className="text-sm text-foreground">Available</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-primary border-2 border-primary rounded-t-lg"></div>
            <span className="text-sm text-foreground">Selected</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-error border-2 border-error rounded-t-lg"></div>
            <span className="text-sm text-foreground">Booked</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-pink-100 border-2 border-pink-300 rounded-t-lg"></div>
            <span className="text-sm text-foreground">Ladies Reserved</span>
          </div>
        </div>

        {/* Bus Layout */}
        <div className="max-w-md mx-auto">
          {/* Driver Section */}
          <div className="mb-4 p-3 bg-muted rounded-lg flex items-center justify-center">
            <Icon name="User" size={20} className="text-muted-foreground mr-2" />
            <span className="text-sm text-muted-foreground">Driver</span>
          </div>

          {/* Seats Grid */}
          <div className="space-y-2">
            {Array.from({ length: 10 }, (_, rowIndex) => (
              <div key={rowIndex} className="flex justify-center space-x-4">
                {/* Left side seats */}
                <div className="flex space-x-1">
                  {seats?.slice(rowIndex * 4, rowIndex * 4 + 2)?.map((seat) => (
                    <div
                      key={seat?.id}
                      className={getSeatClass(seat)}
                      onClick={() => handleSeatClick(seat)}
                      title={`Seat ${seat?.number} - $${seat?.price}`}
                    >
                      {seat?.number}
                      {seat?.isSelected && (
                        <div className="absolute -top-1 -right-1 w-3 h-3 bg-accent rounded-full animate-bounce"></div>
                      )}
                    </div>
                  ))}
                </div>
                
                {/* Aisle */}
                <div className="w-8"></div>
                
                {/* Right side seats */}
                <div className="flex space-x-1">
                  {seats?.slice(rowIndex * 4 + 2, rowIndex * 4 + 4)?.map((seat) => (
                    <div
                      key={seat?.id}
                      className={getSeatClass(seat)}
                      onClick={() => handleSeatClick(seat)}
                      title={`Seat ${seat?.number} - $${seat?.price}`}
                    >
                      {seat?.number}
                      {seat?.isSelected && (
                        <div className="absolute -top-1 -right-1 w-3 h-3 bg-accent rounded-full animate-bounce"></div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Selected Seats Summary */}
      {selectedSeats?.length > 0 && (
        <div className="bg-card border border-border rounded-lg p-6">
          <h4 className="font-semibold text-foreground mb-4">Selected Seats</h4>
          <div className="flex flex-wrap gap-2 mb-4">
            {selectedSeats?.map((seatId) => (
              <div 
                key={seatId}
                className="flex items-center space-x-2 bg-primary/10 text-primary px-3 py-1 rounded-full text-sm"
              >
                <Icon name="MapPin" size={14} />
                <span>Seat {seatId}</span>
                <button
                  onClick={() => handleSeatClick({ id: seatId })}
                  className="text-primary hover:text-primary/70"
                >
                  <Icon name="X" size={12} />
                </button>
              </div>
            ))}
          </div>
          
          <div className="flex justify-between items-center pt-4 border-t border-border">
            <span className="text-foreground font-medium">Total Amount:</span>
            <span className="text-xl font-bold text-primary">${totalPrice}</span>
          </div>
        </div>
      )}
      {/* Navigation Buttons */}
      <div className="flex justify-between">
        <Button 
          variant="outline" 
          iconName="ArrowLeft" 
          iconPosition="left"
          onClick={onBack}
        >
          Back
        </Button>
        
        <Button 
          variant="default" 
          iconName="ArrowRight" 
          iconPosition="right"
          onClick={handleContinue}
          disabled={selectedSeats?.length !== maxPassengers}
        >
          Continue to Passenger Details
        </Button>
      </div>
    </div>
  );
};

export default SeatSelection;