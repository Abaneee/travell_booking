import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';

const FilterSidebar = ({ filters, onFilterChange, onClearFilters, isOpen, onClose }) => {
  const [expandedSections, setExpandedSections] = useState({
    vehicleType: true,
    amenities: true,
    operators: true,
    pricing: true,
    ratings: true
  });

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev?.[section]
    }));
  };

  const vehicleTypes = [
    { id: 'ac-sleeper', label: 'AC Sleeper', count: 45 },
    { id: 'ac-seater', label: 'AC Seater', count: 32 },
    { id: 'non-ac-sleeper', label: 'Non-AC Sleeper', count: 28 },
    { id: 'non-ac-seater', label: 'Non-AC Seater', count: 15 },
    { id: 'volvo', label: 'Volvo', count: 12 },
    { id: 'mercedes', label: 'Mercedes', count: 8 }
  ];

  const amenitiesList = [
    { id: 'wifi', label: 'WiFi', icon: 'Wifi', count: 67 },
    { id: 'charging', label: 'Charging Ports', icon: 'Battery', count: 89 },
    { id: 'entertainment', label: 'Entertainment', icon: 'Monitor', count: 34 },
    { id: 'blankets', label: 'Blankets', icon: 'Shirt', count: 56 },
    { id: 'reading-lights', label: 'Reading Lights', icon: 'Lightbulb', count: 78 },
    { id: 'restroom', label: 'Restroom', icon: 'Home', count: 23 },
    { id: 'snacks', label: 'Snacks', icon: 'Coffee', count: 45 },
    { id: 'gps', label: 'GPS Tracking', icon: 'MapPin', count: 92 }
  ];

  const operators = [
    { id: 'redbus-express', label: 'RedBus Express', rating: 4.8, count: 25 },
    { id: 'travels-plus', label: 'Travels Plus', rating: 4.6, count: 18 },
    { id: 'comfort-rides', label: 'Comfort Rides', rating: 4.5, count: 22 },
    { id: 'premium-transport', label: 'Premium Transport', rating: 4.7, count: 15 },
    { id: 'safe-journey', label: 'Safe Journey', rating: 4.4, count: 12 }
  ];

  const ratingOptions = [
    { id: '4.5+', label: '4.5+ Excellent', count: 45 },
    { id: '4.0+', label: '4.0+ Very Good', count: 67 },
    { id: '3.5+', label: '3.5+ Good', count: 23 },
    { id: '3.0+', label: '3.0+ Average', count: 8 }
  ];

  const FilterSection = ({ title, isExpanded, onToggle, children }) => (
    <div className="border-b border-border pb-4 mb-4">
      <button
        onClick={onToggle}
        className="flex items-center justify-between w-full text-left mb-3 group"
      >
        <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors duration-200">
          {title}
        </h3>
        <Icon 
          name={isExpanded ? "ChevronUp" : "ChevronDown"} 
          size={16} 
          className="text-muted-foreground group-hover:text-primary transition-all duration-200"
        />
      </button>
      
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );

  return (
    <>
      {/* Mobile Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
        )}
      </AnimatePresence>
      {/* Sidebar */}
      <motion.div
        className={`fixed lg:sticky top-0 left-0 h-screen lg:h-auto w-80 bg-card border-r border-border z-50 lg:z-auto overflow-y-auto ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        } transition-transform duration-300 lg:transition-none`}
      >
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-foreground">Filters</h2>
            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={onClearFilters}
                iconName="RotateCcw"
                iconPosition="left"
              >
                Clear All
              </Button>
              <button
                onClick={onClose}
                className="lg:hidden p-2 hover:bg-muted rounded-brand transition-colors duration-200"
              >
                <Icon name="X" size={20} />
              </button>
            </div>
          </div>

          {/* Search Filter */}
          <div className="mb-6">
            <Input
              type="search"
              placeholder="Search vehicles or operators..."
              value={filters?.search || ''}
              onChange={(e) => onFilterChange('search', e?.target?.value)}
              className="w-full"
            />
          </div>

          {/* Vehicle Type */}
          <FilterSection
            title="Vehicle Type"
            isExpanded={expandedSections?.vehicleType}
            onToggle={() => toggleSection('vehicleType')}
          >
            <div className="space-y-3">
              {vehicleTypes?.map((type) => (
                <div key={type?.id} className="flex items-center justify-between">
                  <Checkbox
                    label={type?.label}
                    checked={filters?.vehicleTypes?.includes(type?.id) || false}
                    onChange={(e) => {
                      const currentTypes = filters?.vehicleTypes || [];
                      const newTypes = e?.target?.checked
                        ? [...currentTypes, type?.id]
                        : currentTypes?.filter(t => t !== type?.id);
                      onFilterChange('vehicleTypes', newTypes);
                    }}
                  />
                  <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-full">
                    {type?.count}
                  </span>
                </div>
              ))}
            </div>
          </FilterSection>

          {/* Amenities */}
          <FilterSection
            title="Amenities"
            isExpanded={expandedSections?.amenities}
            onToggle={() => toggleSection('amenities')}
          >
            <div className="space-y-3">
              {amenitiesList?.map((amenity) => (
                <div key={amenity?.id} className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      checked={filters?.amenities?.includes(amenity?.id) || false}
                      onChange={(e) => {
                        const currentAmenities = filters?.amenities || [];
                        const newAmenities = e?.target?.checked
                          ? [...currentAmenities, amenity?.id]
                          : currentAmenities?.filter(a => a !== amenity?.id);
                        onFilterChange('amenities', newAmenities);
                      }}
                    />
                    <Icon name={amenity?.icon} size={14} className="text-primary" />
                    <span className="text-sm text-foreground">{amenity?.label}</span>
                  </div>
                  <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-full">
                    {amenity?.count}
                  </span>
                </div>
              ))}
            </div>
          </FilterSection>

          {/* Operators */}
          <FilterSection
            title="Operators"
            isExpanded={expandedSections?.operators}
            onToggle={() => toggleSection('operators')}
          >
            <div className="space-y-3">
              {operators?.map((operator) => (
                <div key={operator?.id} className="flex items-center justify-between">
                  <div className="flex items-center space-x-2 flex-1">
                    <Checkbox
                      checked={filters?.operators?.includes(operator?.id) || false}
                      onChange={(e) => {
                        const currentOperators = filters?.operators || [];
                        const newOperators = e?.target?.checked
                          ? [...currentOperators, operator?.id]
                          : currentOperators?.filter(o => o !== operator?.id);
                        onFilterChange('operators', newOperators);
                      }}
                    />
                    <div className="flex-1">
                      <div className="text-sm text-foreground">{operator?.label}</div>
                      <div className="flex items-center space-x-1">
                        <Icon name="Star" size={10} className="text-warning fill-current" />
                        <span className="text-xs text-muted-foreground">{operator?.rating}</span>
                      </div>
                    </div>
                  </div>
                  <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-full">
                    {operator?.count}
                  </span>
                </div>
              ))}
            </div>
          </FilterSection>

          {/* Price Range */}
          <FilterSection
            title="Price Range"
            isExpanded={expandedSections?.pricing}
            onToggle={() => toggleSection('pricing')}
          >
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Input
                  type="number"
                  placeholder="Min"
                  value={filters?.priceRange?.min || ''}
                  onChange={(e) => onFilterChange('priceRange', {
                    ...filters?.priceRange,
                    min: e?.target?.value
                  })}
                  className="flex-1"
                />
                <span className="text-muted-foreground">to</span>
                <Input
                  type="number"
                  placeholder="Max"
                  value={filters?.priceRange?.max || ''}
                  onChange={(e) => onFilterChange('priceRange', {
                    ...filters?.priceRange,
                    max: e?.target?.value
                  })}
                  className="flex-1"
                />
              </div>
              
              <div className="flex flex-wrap gap-2">
                {['₹500-1000', '₹1000-1500', '₹1500-2000', '₹2000+']?.map((range) => (
                  <button
                    key={range}
                    className="px-3 py-1 text-xs border border-border rounded-full hover:bg-primary hover:text-white hover:border-primary transition-all duration-200"
                  >
                    {range}
                  </button>
                ))}
              </div>
            </div>
          </FilterSection>

          {/* Ratings */}
          <FilterSection
            title="Customer Ratings"
            isExpanded={expandedSections?.ratings}
            onToggle={() => toggleSection('ratings')}
          >
            <div className="space-y-3">
              {ratingOptions?.map((rating) => (
                <div key={rating?.id} className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      checked={filters?.ratings?.includes(rating?.id) || false}
                      onChange={(e) => {
                        const currentRatings = filters?.ratings || [];
                        const newRatings = e?.target?.checked
                          ? [...currentRatings, rating?.id]
                          : currentRatings?.filter(r => r !== rating?.id);
                        onFilterChange('ratings', newRatings);
                      }}
                    />
                    <div className="flex items-center space-x-1">
                      <Icon name="Star" size={12} className="text-warning fill-current" />
                      <span className="text-sm text-foreground">{rating?.label}</span>
                    </div>
                  </div>
                  <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-full">
                    {rating?.count}
                  </span>
                </div>
              ))}
            </div>
          </FilterSection>
        </div>
      </motion.div>
    </>
  );
};

export default FilterSidebar;