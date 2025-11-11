import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const ComparisonPanel = ({ 
  comparedBuses, 
  onRemoveFromComparison, 
  onClearComparison,
  isOpen,
  onToggle 
}) => {
  const [activeTab, setActiveTab] = useState('overview');

  if (!comparedBuses?.length) return null;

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

  const tabs = [
    { id: 'overview', label: 'Overview', icon: 'Eye' },
    { id: 'amenities', label: 'Amenities', icon: 'Star' },
    { id: 'pricing', label: 'Pricing', icon: 'DollarSign' },
    { id: 'reviews', label: 'Reviews', icon: 'MessageSquare' }
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onToggle}
        />
      )}
      {/* Comparison Panel */}
      <div className={`
        fixed lg:relative bottom-0 left-0 right-0 lg:top-auto
        bg-card border-t lg:border border-border lg:rounded-brand-lg
        transform transition-transform duration-300 z-50 lg:z-auto
        ${isOpen ? 'translate-y-0' : 'translate-y-full lg:translate-y-0'}
        max-h-[80vh] lg:max-h-none overflow-hidden
      `}>
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <div className="flex items-center space-x-2">
            <Icon name="GitCompare" size={20} className="text-primary" />
            <h3 className="font-semibold text-foreground">Compare Buses</h3>
            <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
              {comparedBuses?.length}/3
            </span>
          </div>
          
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={onClearComparison}
            >
              Clear All
            </Button>
            <button
              onClick={onToggle}
              className="lg:hidden p-1 hover:bg-muted rounded-brand"
            >
              <Icon name={isOpen ? "ChevronDown" : "ChevronUp"} size={20} />
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-border overflow-x-auto">
          {tabs?.map((tab) => (
            <button
              key={tab?.id}
              onClick={() => setActiveTab(tab?.id)}
              className={`flex items-center space-x-2 px-4 py-3 text-sm font-medium whitespace-nowrap transition-colors duration-200 ${
                activeTab === tab?.id
                  ? 'text-primary border-b-2 border-primary bg-primary/5' :'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Icon name={tab?.icon} size={16} />
              <span>{tab?.label}</span>
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="p-4 overflow-y-auto max-h-96">
          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {comparedBuses?.map((bus) => (
                <div key={bus?.id} className="relative bg-muted/50 rounded-brand-lg p-4 space-y-4">
                  {/* Remove Button */}
                  <button
                    onClick={() => onRemoveFromComparison(bus?.id)}
                    className="absolute top-2 right-2 p-1 hover:bg-card rounded-brand text-muted-foreground hover:text-error transition-colors duration-200"
                  >
                    <Icon name="X" size={16} />
                  </button>

                  {/* Operator */}
                  <div className="flex items-center space-x-2">
                    <Image
                      src={bus?.operator?.logo}
                      alt={bus?.operator?.logoAlt}
                      className="w-8 h-8 rounded-brand"
                    />
                    <div>
                      <h4 className="font-medium text-foreground text-sm">{bus?.operator?.name}</h4>
                      <p className="text-xs text-muted-foreground">{bus?.busType}</p>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="text-center">
                    <div className="text-2xl font-bold text-foreground">${bus?.price}</div>
                    <div className="text-xs text-muted-foreground">per person</div>
                  </div>

                  {/* Timing */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="font-medium">{formatTime(bus?.departure?.time)}</span>
                      <span className="font-medium">{formatTime(bus?.arrival?.time)}</span>
                    </div>
                    <div className="text-center text-xs text-muted-foreground">
                      {calculateDuration(bus?.departure?.time, bus?.arrival?.time)}
                    </div>
                  </div>

                  {/* Rating & Seats */}
                  <div className="flex justify-between text-sm">
                    <div className="flex items-center space-x-1">
                      <Icon name="Star" size={14} className="text-warning" />
                      <span>{bus?.rating}</span>
                    </div>
                    <div className="text-muted-foreground">
                      {bus?.seatsAvailable} seats
                    </div>
                  </div>

                  {/* Book Button */}
                  <Button variant="outline" size="sm" fullWidth>
                    Book Now
                  </Button>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'amenities' && (
            <div className="space-y-4">
              {/* Amenities Comparison Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-2 font-medium text-foreground">Amenity</th>
                      {comparedBuses?.map((bus) => (
                        <th key={bus?.id} className="text-center py-2 font-medium text-foreground min-w-32">
                          {bus?.operator?.name}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {['WiFi', 'AC', 'Charging Ports', 'Entertainment', 'Restroom', 'Reclining Seats']?.map((amenity) => (
                      <tr key={amenity} className="border-b border-border/50">
                        <td className="py-3 text-muted-foreground">{amenity}</td>
                        {comparedBuses?.map((bus) => {
                          const hasAmenity = bus?.amenities?.some(a => a?.name?.includes(amenity?.split(' ')?.[0]));
                          return (
                            <td key={bus?.id} className="text-center py-3">
                              {hasAmenity ? (
                                <Icon name="Check" size={16} className="text-success mx-auto" />
                              ) : (
                                <Icon name="X" size={16} className="text-error mx-auto" />
                              )}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'pricing' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {comparedBuses?.map((bus) => (
                <div key={bus?.id} className="bg-muted/50 rounded-brand-lg p-4 space-y-3">
                  <h4 className="font-medium text-foreground">{bus?.operator?.name}</h4>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Base Price</span>
                      <span className="font-medium">${bus?.price}</span>
                    </div>
                    
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Booking Fee</span>
                      <span className="font-medium">$2.99</span>
                    </div>
                    
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Service Tax</span>
                      <span className="font-medium">${(bus?.price * 0.1)?.toFixed(2)}</span>
                    </div>
                    
                    <div className="border-t border-border pt-2">
                      <div className="flex justify-between font-semibold">
                        <span>Total</span>
                        <span>${(bus?.price + 2.99 + (bus?.price * 0.1))?.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {comparedBuses?.map((bus) => (
                <div key={bus?.id} className="bg-muted/50 rounded-brand-lg p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="font-medium text-foreground">{bus?.operator?.name}</h4>
                    <div className="flex items-center space-x-1">
                      <Icon name="Star" size={14} className="text-warning" />
                      <span className="font-medium">{bus?.rating}</span>
                    </div>
                  </div>
                  
                  <div className="text-sm text-muted-foreground">
                    Based on {bus?.reviews} reviews
                  </div>
                  
                  <div className="space-y-2">
                    {['Comfort', 'Punctuality', 'Service', 'Cleanliness']?.map((aspect) => (
                      <div key={aspect} className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">{aspect}</span>
                        <div className="flex items-center space-x-1">
                          <div className="w-16 h-2 bg-muted rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-primary rounded-full"
                              style={{ width: `${Math.random() * 40 + 60}%` }}
                            />
                          </div>
                          <span className="font-medium">{(Math.random() * 1 + 4)?.toFixed(1)}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default ComparisonPanel;