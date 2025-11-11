import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const VehicleCard = ({ vehicle, onViewDetails, onCompare, isComparing }) => {
  const [isHovered, setIsHovered] = useState(false);

  const getRatingColor = (rating) => {
    if (rating >= 4.5) return 'text-success';
    if (rating >= 4.0) return 'text-accent';
    if (rating >= 3.5) return 'text-warning';
    return 'text-error';
  };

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

  return (
    <motion.div
      className="bg-card border border-border rounded-brand-lg overflow-hidden shadow-md hover:shadow-brand transition-all duration-500 cursor-pointer group"
      whileHover={{ 
        y: -8, 
        scale: 1.02,
        rotateY: 2,
        rotateX: 1
      }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      style={{ transformStyle: 'preserve-3d' }}
    >
      {/* Vehicle Image */}
      <div className="relative h-48 overflow-hidden">
        <Image
          src={vehicle?.image}
          alt={vehicle?.imageAlt}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        
        {/* Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Premium Badge */}
        {vehicle?.isPremium && (
          <motion.div
            className="absolute top-3 left-3 bg-gradient-brand text-white px-3 py-1 rounded-full text-xs font-medium shadow-lg"
            initial={{ scale: 0, rotate: -10 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Icon name="Crown" size={12} className="inline mr-1" />
            Premium
          </motion.div>
        )}

        {/* Live Status */}
        <div className="absolute top-3 right-3 flex items-center space-x-1 bg-success/90 text-white px-2 py-1 rounded-full text-xs font-medium">
          <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
          <span>Live</span>
        </div>

        {/* Quick Actions */}
        <motion.div
          className="absolute bottom-3 right-3 flex space-x-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 20 }}
          transition={{ duration: 0.3 }}
        >
          <button
            onClick={(e) => {
              e?.stopPropagation();
              onCompare(vehicle?.id);
            }}
            className={`p-2 rounded-full backdrop-blur-md transition-all duration-200 ${
              isComparing 
                ? 'bg-primary text-white shadow-lg' 
                : 'bg-white/20 text-white hover:bg-white/30'
            }`}
          >
            <Icon name="GitCompare" size={16} />
          </button>
          
          <button className="p-2 bg-white/20 backdrop-blur-md text-white rounded-full hover:bg-white/30 transition-all duration-200">
            <Icon name="Heart" size={16} />
          </button>
        </motion.div>
      </div>
      {/* Vehicle Details */}
      <div className="p-4">
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div>
            <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors duration-300">
              {vehicle?.name}
            </h3>
            <p className="text-sm text-muted-foreground">{vehicle?.operator}</p>
          </div>
          
          <div className="text-right">
            <div className="flex items-center space-x-1">
              <Icon name="Star" size={14} className={`${getRatingColor(vehicle?.rating)} fill-current`} />
              <span className={`text-sm font-medium ${getRatingColor(vehicle?.rating)}`}>
                {vehicle?.rating}
              </span>
            </div>
            <p className="text-xs text-muted-foreground">({vehicle?.reviews} reviews)</p>
          </div>
        </div>

        {/* Vehicle Type & Capacity */}
        <div className="flex items-center justify-between mb-3 text-sm">
          <div className="flex items-center space-x-2">
            <Icon name="Users" size={14} className="text-muted-foreground" />
            <span className="text-muted-foreground">{vehicle?.capacity} seats</span>
          </div>
          <div className="flex items-center space-x-2">
            <Icon name="Truck" size={14} className="text-muted-foreground" />
            <span className="text-muted-foreground">{vehicle?.type}</span>
          </div>
        </div>

        {/* Amenities */}
        <div className="mb-4">
          <div className="flex flex-wrap gap-2">
            {vehicle?.amenities?.slice(0, 4)?.map((amenity, index) => (
              <motion.div
                key={amenity}
                className="flex items-center space-x-1 bg-muted px-2 py-1 rounded-full text-xs"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
              >
                <Icon name={getAmenityIcon(amenity)} size={10} className="text-primary" />
                <span className="text-muted-foreground">{amenity}</span>
              </motion.div>
            ))}
            {vehicle?.amenities?.length > 4 && (
              <div className="flex items-center space-x-1 bg-primary/10 text-primary px-2 py-1 rounded-full text-xs font-medium">
                +{vehicle?.amenities?.length - 4} more
              </div>
            )}
          </div>
        </div>

        {/* Pricing */}
        <div className="flex items-center justify-between mb-4">
          <div>
            <span className="text-lg font-bold text-foreground">₹{vehicle?.price}</span>
            <span className="text-sm text-muted-foreground ml-1">onwards</span>
          </div>
          {vehicle?.originalPrice && (
            <div className="text-right">
              <span className="text-sm text-muted-foreground line-through">₹{vehicle?.originalPrice}</span>
              <span className="text-sm text-success font-medium ml-2">
                {Math.round(((vehicle?.originalPrice - vehicle?.price) / vehicle?.originalPrice) * 100)}% off
              </span>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onViewDetails(vehicle)}
            className="flex-1"
            iconName="Eye"
            iconPosition="left"
          >
            View Details
          </Button>
          
          <Button
            variant="default"
            size="sm"
            className="flex-1"
            iconName="Calendar"
            iconPosition="left"
          >
            Book Now
          </Button>
        </div>

        {/* Safety Badge */}
        {vehicle?.safetyRating >= 4.5 && (
          <motion.div
            className="flex items-center justify-center space-x-2 mt-3 p-2 bg-success/10 text-success rounded-brand text-xs font-medium"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <Icon name="Shield" size={12} />
            <span>Safety Certified</span>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default VehicleCard;