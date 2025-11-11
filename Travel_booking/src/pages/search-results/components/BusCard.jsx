import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const BusCard = ({ bus, viewMode = 'list' }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [showAmenities, setShowAmenities] = useState(false);
  const navigate = useNavigate();

  const handleBookNow = () => {
    navigate('/booking-flow', { 
      state: { 
        selectedBus: bus,
        searchParams: {
          from: bus?.route?.from,
          to: bus?.route?.to,
          date: bus?.departure?.date
        }
      }
    });
  };

  const handleViewDetails = () => {
    navigate('/fleet-catalog', { 
      state: { 
        selectedBus: bus,
        operatorId: bus?.operator?.id
      }
    });
  };

  const formatTime = (timeString) => {
    return new Date(`2000-01-01T${timeString}`)?.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  const calculateDuration = (departure, arrival) => {
    const dep = new Date(`2000-01-01T${departure}`);
    const arr = new Date(`2000-01-01T${arrival}`);
    const diff = arr - dep;
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    return `${hours}h ${minutes}m`;
  };

  const getRatingColor = (rating) => {
    if (rating >= 4.5) return 'text-success bg-success/10';
    if (rating >= 4.0) return 'text-primary bg-primary/10';
    if (rating >= 3.5) return 'text-warning bg-warning/10';
    return 'text-error bg-error/10';
  };

  const getAvailabilityColor = (available, total) => {
    const percentage = (available / total) * 100;
    if (percentage > 50) return 'text-success';
    if (percentage > 20) return 'text-warning';
    return 'text-error';
  };

  if (viewMode === 'grid') {
    return (
      <div 
        className={`bg-card border border-border rounded-brand-lg overflow-hidden transition-all duration-300 hover-lift ${
          isHovered ? 'shadow-brand border-primary/20' : 'shadow-sm'
        }`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Bus Image */}
        <div className="relative h-48 overflow-hidden">
          <Image
            src={bus?.image}
            alt={bus?.imageAlt}
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
          />
          
          {/* Live Tracking Badge */}
          {bus?.liveTracking && (
            <div className="absolute top-3 left-3 flex items-center space-x-1 bg-success text-success-foreground px-2 py-1 rounded-full text-xs font-medium">
              <div className="w-2 h-2 bg-success-foreground rounded-full animate-pulse"></div>
              <span>Live</span>
            </div>
          )}
          
          {/* Price Badge */}
          <div className="absolute top-3 right-3 bg-card/90 backdrop-blur-sm text-foreground px-3 py-1 rounded-full font-bold">
            ${bus?.price}
          </div>
        </div>
        {/* Content */}
        <div className="p-4 space-y-4">
          {/* Operator & Rating */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Image
                src={bus?.operator?.logo}
                alt={bus?.operator?.logoAlt}
                className="w-8 h-8 rounded-brand"
              />
              <div>
                <h3 className="font-semibold text-foreground text-sm">{bus?.operator?.name}</h3>
                <p className="text-xs text-muted-foreground">{bus?.busType}</p>
              </div>
            </div>
            
            <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${getRatingColor(bus?.rating)}`}>
              <Icon name="Star" size={12} />
              <span>{bus?.rating}</span>
            </div>
          </div>

          {/* Route & Time */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium">{formatTime(bus?.departure?.time)}</span>
              <span className="text-xs text-muted-foreground">
                {calculateDuration(bus?.departure?.time, bus?.arrival?.time)}
              </span>
              <span className="font-medium">{formatTime(bus?.arrival?.time)}</span>
            </div>
            
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-primary rounded-full"></div>
              <div className="flex-1 h-px bg-border"></div>
              <Icon name="Bus" size={14} className="text-primary" />
              <div className="flex-1 h-px bg-border"></div>
              <div className="w-2 h-2 bg-accent rounded-full"></div>
            </div>
          </div>

          {/* Seats Available */}
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Seats Available</span>
            <span className={`font-medium ${getAvailabilityColor(bus?.seatsAvailable, bus?.totalSeats)}`}>
              {bus?.seatsAvailable}/{bus?.totalSeats}
            </span>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleViewDetails}
              className="flex-1"
            >
              Details
            </Button>
            <Button
              variant="default"
              size="sm"
              onClick={handleBookNow}
              className="flex-1"
            >
              Book Now
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // List View
  return (
    <div 
      className={`bg-card border border-border rounded-brand-lg p-6 transition-all duration-300 hover-lift ${
        isHovered ? 'shadow-brand border-primary/20' : 'shadow-sm'
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="flex flex-col lg:flex-row lg:items-center gap-6">
        {/* Bus Info */}
        <div className="flex-1 space-y-4">
          {/* Operator & Type */}
          <div className="flex items-center space-x-3">
            <Image
              src={bus?.operator?.logo}
              alt={bus?.operator?.logoAlt}
              className="w-12 h-12 rounded-brand"
            />
            <div>
              <h3 className="font-semibold text-foreground">{bus?.operator?.name}</h3>
              <p className="text-sm text-muted-foreground">{bus?.busType}</p>
            </div>
            
            {bus?.liveTracking && (
              <div className="flex items-center space-x-1 bg-success/10 text-success px-2 py-1 rounded-full text-xs font-medium">
                <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
                <span>Live Tracking</span>
              </div>
            )}
          </div>

          {/* Route & Timing */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Departure */}
            <div className="text-center md:text-left">
              <div className="text-xl font-bold text-foreground">{formatTime(bus?.departure?.time)}</div>
              <div className="text-sm text-muted-foreground">{bus?.departure?.location}</div>
              <div className="text-xs text-muted-foreground">{bus?.departure?.date}</div>
            </div>

            {/* Duration */}
            <div className="flex items-center justify-center space-x-2">
              <div className="w-3 h-3 bg-primary rounded-full"></div>
              <div className="flex-1 h-px bg-border relative">
                <Icon name="Bus" size={16} className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-card text-primary" />
              </div>
              <div className="w-3 h-3 bg-accent rounded-full"></div>
              <div className="text-sm text-muted-foreground">
                {calculateDuration(bus?.departure?.time, bus?.arrival?.time)}
              </div>
            </div>

            {/* Arrival */}
            <div className="text-center md:text-right">
              <div className="text-xl font-bold text-foreground">{formatTime(bus?.arrival?.time)}</div>
              <div className="text-sm text-muted-foreground">{bus?.arrival?.location}</div>
              <div className="text-xs text-muted-foreground">{bus?.arrival?.date}</div>
            </div>
          </div>

          {/* Amenities */}
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setShowAmenities(!showAmenities)}
              className="flex items-center space-x-2 text-sm text-primary hover:text-primary/80 transition-colors duration-200"
            >
              <Icon name="Star" size={16} />
              <span>Amenities</span>
              <Icon 
                name="ChevronDown" 
                size={14} 
                className={`transition-transform duration-200 ${showAmenities ? 'rotate-180' : ''}`}
              />
            </button>
            
            <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${getRatingColor(bus?.rating)}`}>
              <Icon name="Star" size={12} />
              <span>{bus?.rating}</span>
              <span className="text-muted-foreground">({bus?.reviews} reviews)</span>
            </div>
          </div>

          {/* Amenities List */}
          {showAmenities && (
            <div className="flex flex-wrap gap-2 pt-2 border-t border-border">
              {bus?.amenities?.map((amenity, index) => (
                <div key={index} className="flex items-center space-x-1 bg-muted text-muted-foreground px-2 py-1 rounded-full text-xs">
                  <Icon name={amenity?.icon} size={12} />
                  <span>{amenity?.name}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Price & Actions */}
        <div className="flex lg:flex-col items-center lg:items-end space-x-4 lg:space-x-0 lg:space-y-4">
          {/* Price */}
          <div className="text-center lg:text-right">
            <div className="text-2xl font-bold text-foreground">${bus?.price}</div>
            <div className="text-sm text-muted-foreground">per person</div>
            {bus?.originalPrice && bus?.originalPrice > bus?.price && (
              <div className="text-xs text-muted-foreground line-through">${bus?.originalPrice}</div>
            )}
          </div>

          {/* Seats Available */}
          <div className="text-center lg:text-right">
            <div className={`text-sm font-medium ${getAvailabilityColor(bus?.seatsAvailable, bus?.totalSeats)}`}>
              {bus?.seatsAvailable} seats left
            </div>
            <div className="text-xs text-muted-foreground">of {bus?.totalSeats} total</div>
          </div>

          {/* Action Buttons */}
          <div className="flex lg:flex-col space-x-2 lg:space-x-0 lg:space-y-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleViewDetails}
              iconName="Eye"
              iconPosition="left"
            >
              View Details
            </Button>
            <Button
              variant="default"
              size="sm"
              onClick={handleBookNow}
              iconName="Calendar"
              iconPosition="left"
            >
              Book Now
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BusCard;