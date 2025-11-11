import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';

const FilterSidebar = ({ 
  filters, 
  onFiltersChange, 
  isOpen, 
  onToggle,
  resultCount 
}) => {
  const [priceRange, setPriceRange] = useState(filters?.priceRange || [0, 200]);
  const [selectedOperators, setSelectedOperators] = useState(filters?.operators || []);
  const [selectedAmenities, setSelectedAmenities] = useState(filters?.amenities || []);
  const [departureTime, setDepartureTime] = useState(filters?.departureTime || '');

  const operators = [
    { id: 'redbus', name: 'RedBus Express', count: 45 },
    { id: 'greyhound', name: 'Greyhound Lines', count: 32 },
    { id: 'megabus', name: 'Megabus', count: 28 },
    { id: 'flixbus', name: 'FlixBus', count: 21 },
    { id: 'boltbus', name: 'BoltBus', count: 15 }
  ];

  const amenities = [
    { id: 'wifi', name: 'Free WiFi', icon: 'Wifi' },
    { id: 'ac', name: 'Air Conditioning', icon: 'Snowflake' },
    { id: 'charging', name: 'Charging Ports', icon: 'Battery' },
    { id: 'entertainment', name: 'Entertainment', icon: 'Monitor' },
    { id: 'restroom', name: 'Restroom', icon: 'Home' },
    { id: 'reclining', name: 'Reclining Seats', icon: 'Armchair' }
  ];

  const handleOperatorChange = (operatorId, checked) => {
    const updated = checked 
      ? [...selectedOperators, operatorId]
      : selectedOperators?.filter(id => id !== operatorId);
    setSelectedOperators(updated);
    onFiltersChange({ ...filters, operators: updated });
  };

  const handleAmenityChange = (amenityId, checked) => {
    const updated = checked 
      ? [...selectedAmenities, amenityId]
      : selectedAmenities?.filter(id => id !== amenityId);
    setSelectedAmenities(updated);
    onFiltersChange({ ...filters, amenities: updated });
  };

  const handlePriceChange = (value, index) => {
    const updated = [...priceRange];
    updated[index] = parseInt(value) || 0;
    setPriceRange(updated);
    onFiltersChange({ ...filters, priceRange: updated });
  };

  const clearAllFilters = () => {
    setPriceRange([0, 200]);
    setSelectedOperators([]);
    setSelectedAmenities([]);
    setDepartureTime('');
    onFiltersChange({
      priceRange: [0, 200],
      operators: [],
      amenities: [],
      departureTime: ''
    });
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onToggle}
        />
      )}
      {/* Sidebar */}
      <div className={`
        fixed lg:relative top-0 left-0 h-full lg:h-auto w-80 lg:w-full
        bg-card border-r border-border lg:border-r-0 lg:border lg:rounded-brand-lg
        transform transition-transform duration-300 z-50 lg:z-auto
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        overflow-y-auto lg:overflow-visible
      `}>
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border lg:border-b-0">
          <div className="flex items-center space-x-2">
            <Icon name="Filter" size={20} className="text-primary" />
            <h3 className="font-semibold text-foreground">Filters</h3>
            <span className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded-full">
              {resultCount} results
            </span>
          </div>
          
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={clearAllFilters}
              className="text-xs"
            >
              Clear All
            </Button>
            <button
              onClick={onToggle}
              className="lg:hidden p-1 hover:bg-muted rounded-brand"
            >
              <Icon name="X" size={20} />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Price Range */}
          <div className="space-y-4">
            <h4 className="font-medium text-foreground flex items-center space-x-2">
              <Icon name="DollarSign" size={16} className="text-primary" />
              <span>Price Range</span>
            </h4>
            
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Input
                  type="number"
                  placeholder="Min"
                  value={priceRange?.[0]}
                  onChange={(e) => handlePriceChange(e?.target?.value, 0)}
                  className="flex-1"
                />
                <span className="text-muted-foreground">to</span>
                <Input
                  type="number"
                  placeholder="Max"
                  value={priceRange?.[1]}
                  onChange={(e) => handlePriceChange(e?.target?.value, 1)}
                  className="flex-1"
                />
              </div>
              
              <div className="relative">
                <div className="h-2 bg-muted rounded-full">
                  <div 
                    className="h-2 bg-gradient-brand rounded-full"
                    style={{ 
                      width: `${((priceRange?.[1] - priceRange?.[0]) / 200) * 100}%`,
                      marginLeft: `${(priceRange?.[0] / 200) * 100}%`
                    }}
                  />
                </div>
                <div className="flex justify-between text-xs text-muted-foreground mt-1">
                  <span>$0</span>
                  <span>$200+</span>
                </div>
              </div>
            </div>
          </div>

          {/* Departure Time */}
          <div className="space-y-4">
            <h4 className="font-medium text-foreground flex items-center space-x-2">
              <Icon name="Clock" size={16} className="text-primary" />
              <span>Departure Time</span>
            </h4>
            
            <div className="grid grid-cols-2 gap-2">
              {[
                { value: 'morning', label: 'Morning', time: '6AM - 12PM' },
                { value: 'afternoon', label: 'Afternoon', time: '12PM - 6PM' },
                { value: 'evening', label: 'Evening', time: '6PM - 10PM' },
                { value: 'night', label: 'Night', time: '10PM - 6AM' }
              ]?.map((time) => (
                <button
                  key={time?.value}
                  onClick={() => {
                    setDepartureTime(time?.value);
                    onFiltersChange({ ...filters, departureTime: time?.value });
                  }}
                  className={`p-3 rounded-brand border text-left transition-all duration-200 ${
                    departureTime === time?.value
                      ? 'border-primary bg-primary/10 text-primary' :'border-border hover:border-primary/50 hover:bg-muted'
                  }`}
                >
                  <div className="font-medium text-sm">{time?.label}</div>
                  <div className="text-xs opacity-70">{time?.time}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Operators */}
          <div className="space-y-4">
            <h4 className="font-medium text-foreground flex items-center space-x-2">
              <Icon name="Building" size={16} className="text-primary" />
              <span>Bus Operators</span>
            </h4>
            
            <div className="space-y-3">
              {operators?.map((operator) => (
                <Checkbox
                  key={operator?.id}
                  checked={selectedOperators?.includes(operator?.id)}
                  onChange={(e) => handleOperatorChange(operator?.id, e?.target?.checked)}
                  label={
                    <div className="flex items-center justify-between w-full">
                      <span className="text-sm">{operator?.name}</span>
                      <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-full">
                        {operator?.count}
                      </span>
                    </div>
                  }
                />
              ))}
            </div>
          </div>

          {/* Amenities */}
          <div className="space-y-4">
            <h4 className="font-medium text-foreground flex items-center space-x-2">
              <Icon name="Star" size={16} className="text-primary" />
              <span>Amenities</span>
            </h4>
            
            <div className="space-y-3">
              {amenities?.map((amenity) => (
                <Checkbox
                  key={amenity?.id}
                  checked={selectedAmenities?.includes(amenity?.id)}
                  onChange={(e) => handleAmenityChange(amenity?.id, e?.target?.checked)}
                  label={
                    <div className="flex items-center space-x-2">
                      <Icon name={amenity?.icon} size={16} className="text-muted-foreground" />
                      <span className="text-sm">{amenity?.name}</span>
                    </div>
                  }
                />
              ))}
            </div>
          </div>

          {/* Quick Filters */}
          <div className="space-y-4">
            <h4 className="font-medium text-foreground flex items-center space-x-2">
              <Icon name="Zap" size={16} className="text-primary" />
              <span>Quick Filters</span>
            </h4>
            
            <div className="flex flex-wrap gap-2">
              {[
                { label: 'Non-stop', value: 'nonstop' },
                { label: 'Sleeper', value: 'sleeper' },
                { label: 'AC', value: 'ac' },
                { label: 'Live Tracking', value: 'tracking' }
              ]?.map((filter) => (
                <button
                  key={filter?.value}
                  className="px-3 py-1.5 text-xs border border-border rounded-full hover:border-primary hover:text-primary transition-colors duration-200"
                >
                  {filter?.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default FilterSidebar;