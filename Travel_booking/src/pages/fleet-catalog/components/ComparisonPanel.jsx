import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ComparisonPanel = ({ vehicles, isOpen, onClose, onRemoveVehicle }) => {
  const getAmenityIcon = (amenity) => {
    const iconMap = {
      'WiFi': 'Wifi',
      'AC': 'Snowflake',
      'Reclining Seats': 'Armchair',
      'Entertainment': 'Monitor',
      'Charging Ports': 'Battery',
      'Restroom': 'Home',
      'Reading Lights': 'Lightbulb',
      'Blankets': 'Shirt',
      'Snacks': 'Coffee',
      'GPS Tracking': 'MapPin'
    };
    return iconMap?.[amenity] || 'Check';
  };

  const getAllAmenities = () => {
    const allAmenities = new Set();
    vehicles?.forEach(vehicle => {
      vehicle?.amenities?.forEach(amenity => allAmenities?.add(amenity));
    });
    return Array.from(allAmenities);
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Icon
        key={i}
        name="Star"
        size={12}
        className={`${i < rating ? 'text-warning fill-current' : 'text-muted-foreground'}`}
      />
    ));
  };

  return (
    <AnimatePresence>
      {isOpen && vehicles?.length > 0 && (
        <motion.div
          className="fixed bottom-0 left-0 right-0 z-40 bg-card border-t border-border shadow-2xl"
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '100%' }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-border">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-primary rounded-brand flex items-center justify-center">
                <Icon name="GitCompare" size={16} color="white" />
              </div>
              <h3 className="text-lg font-bold text-foreground">
                Compare Vehicles ({vehicles?.length})
              </h3>
            </div>
            
            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => vehicles?.forEach(v => onRemoveVehicle(v?.id))}
                iconName="Trash2"
                iconPosition="left"
              >
                Clear All
              </Button>
              
              <button
                onClick={onClose}
                className="p-2 hover:bg-muted rounded-brand transition-colors duration-200"
              >
                <Icon name="X" size={20} />
              </button>
            </div>
          </div>

          {/* Comparison Content */}
          <div className="max-h-96 overflow-y-auto">
            <div className="p-4">
              <div className="grid gap-4" style={{ gridTemplateColumns: `repeat(${vehicles?.length}, 1fr)` }}>
                {vehicles?.map((vehicle) => (
                  <motion.div
                    key={vehicle?.id}
                    className="bg-muted rounded-brand-lg overflow-hidden"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                  >
                    {/* Vehicle Header */}
                    <div className="relative">
                      <Image
                        src={vehicle?.image}
                        alt={vehicle?.imageAlt}
                        className="w-full h-32 object-cover"
                      />
                      
                      <button
                        onClick={() => onRemoveVehicle(vehicle?.id)}
                        className="absolute top-2 right-2 w-6 h-6 bg-black/50 hover:bg-black/70 text-white rounded-full flex items-center justify-center transition-all duration-200"
                      >
                        <Icon name="X" size={12} />
                      </button>
                      
                      {vehicle?.isPremium && (
                        <div className="absolute top-2 left-2 bg-gradient-brand text-white px-2 py-1 rounded-full text-xs font-medium">
                          Premium
                        </div>
                      )}
                    </div>

                    {/* Vehicle Details */}
                    <div className="p-4 space-y-4">
                      {/* Basic Info */}
                      <div>
                        <h4 className="font-bold text-foreground text-sm">{vehicle?.name}</h4>
                        <p className="text-xs text-muted-foreground">{vehicle?.operator}</p>
                        
                        <div className="flex items-center space-x-1 mt-1">
                          {renderStars(vehicle?.rating)}
                          <span className="text-xs text-muted-foreground ml-1">
                            ({vehicle?.reviews})
                          </span>
                        </div>
                      </div>

                      {/* Specifications */}
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-muted-foreground">Type:</span>
                          <span className="font-medium text-foreground">{vehicle?.type}</span>
                        </div>
                        
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-muted-foreground">Capacity:</span>
                          <span className="font-medium text-foreground">{vehicle?.capacity} seats</span>
                        </div>
                        
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-muted-foreground">Safety Rating:</span>
                          <div className="flex items-center space-x-1">
                            <Icon name="Shield" size={10} className="text-success" />
                            <span className="font-medium text-foreground">{vehicle?.safetyRating}/5</span>
                          </div>
                        </div>
                      </div>

                      {/* Pricing */}
                      <div className="bg-card p-3 rounded-brand">
                        <div className="flex items-center justify-between">
                          <span className="text-lg font-bold text-foreground">₹{vehicle?.price}</span>
                          {vehicle?.originalPrice && (
                            <div className="text-right">
                              <span className="text-xs text-muted-foreground line-through">
                                ₹{vehicle?.originalPrice}
                              </span>
                              <div className="text-xs text-success font-medium">
                                {Math.round(((vehicle?.originalPrice - vehicle?.price) / vehicle?.originalPrice) * 100)}% off
                              </div>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Amenities Comparison */}
                      <div>
                        <h5 className="text-xs font-semibold text-foreground mb-2">Amenities</h5>
                        <div className="space-y-1">
                          {getAllAmenities()?.slice(0, 6)?.map((amenity) => (
                            <div key={amenity} className="flex items-center justify-between text-xs">
                              <div className="flex items-center space-x-1">
                                <Icon 
                                  name={getAmenityIcon(amenity)} 
                                  size={10} 
                                  className={vehicle?.amenities?.includes(amenity) ? 'text-success' : 'text-muted-foreground'} 
                                />
                                <span className="text-muted-foreground">{amenity}</span>
                              </div>
                              {vehicle?.amenities?.includes(amenity) ? (
                                <Icon name="Check" size={10} className="text-success" />
                              ) : (
                                <Icon name="X" size={10} className="text-error" />
                              )}
                            </div>
                          ))}
                          
                          {getAllAmenities()?.length > 6 && (
                            <div className="text-xs text-primary font-medium">
                              +{getAllAmenities()?.length - 6} more amenities
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Action Button */}
                      <Button
                        variant="default"
                        size="sm"
                        fullWidth
                        iconName="Calendar"
                        iconPosition="left"
                      >
                        Book Now
                      </Button>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Detailed Comparison Table */}
              {vehicles?.length > 1 && (
                <div className="mt-6 bg-card rounded-brand-lg overflow-hidden">
                  <div className="p-4 border-b border-border">
                    <h4 className="font-semibold text-foreground">Detailed Comparison</h4>
                  </div>
                  
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-muted">
                        <tr>
                          <th className="text-left p-3 text-sm font-medium text-foreground">Feature</th>
                          {vehicles?.map((vehicle) => (
                            <th key={vehicle?.id} className="text-center p-3 text-sm font-medium text-foreground min-w-32">
                              {vehicle?.name}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      
                      <tbody>
                        <tr className="border-b border-border">
                          <td className="p-3 text-sm text-muted-foreground font-medium">Price</td>
                          {vehicles?.map((vehicle) => (
                            <td key={vehicle?.id} className="p-3 text-center">
                              <span className="text-sm font-bold text-foreground">₹{vehicle?.price}</span>
                            </td>
                          ))}
                        </tr>
                        
                        <tr className="border-b border-border">
                          <td className="p-3 text-sm text-muted-foreground font-medium">Rating</td>
                          {vehicles?.map((vehicle) => (
                            <td key={vehicle?.id} className="p-3 text-center">
                              <div className="flex items-center justify-center space-x-1">
                                <Icon name="Star" size={12} className="text-warning fill-current" />
                                <span className="text-sm font-medium text-foreground">{vehicle?.rating}</span>
                              </div>
                            </td>
                          ))}
                        </tr>
                        
                        <tr className="border-b border-border">
                          <td className="p-3 text-sm text-muted-foreground font-medium">Capacity</td>
                          {vehicles?.map((vehicle) => (
                            <td key={vehicle?.id} className="p-3 text-center">
                              <span className="text-sm text-foreground">{vehicle?.capacity} seats</span>
                            </td>
                          ))}
                        </tr>
                        
                        {getAllAmenities()?.slice(0, 5)?.map((amenity) => (
                          <tr key={amenity} className="border-b border-border">
                            <td className="p-3 text-sm text-muted-foreground font-medium">{amenity}</td>
                            {vehicles?.map((vehicle) => (
                              <td key={vehicle?.id} className="p-3 text-center">
                                {vehicle?.amenities?.includes(amenity) ? (
                                  <Icon name="Check" size={16} className="text-success mx-auto" />
                                ) : (
                                  <Icon name="X" size={16} className="text-error mx-auto" />
                                )}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ComparisonPanel;