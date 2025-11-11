import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const VehicleModal = ({ vehicle, isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  if (!vehicle) return null;

  const tabs = [
  { id: 'overview', label: 'Overview', icon: 'Eye' },
  { id: 'amenities', label: 'Amenities', icon: 'Star' },
  { id: 'reviews', label: 'Reviews', icon: 'MessageSquare' },
  { id: 'policies', label: 'Policies', icon: 'FileText' }];


  const mockReviews = [
  {
    id: 1,
    user: "Rajesh Kumar",
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1ebfa44f9-1762249100334.png",
    avatarAlt: "Professional headshot of Indian man with black hair and mustache in white shirt",
    rating: 5,
    date: "2025-11-08",
    comment: "Excellent service! The bus was clean, comfortable, and arrived on time. The driver was very professional and the journey was smooth.",
    helpful: 12,
    images: [
    {
      url: "https://images.unsplash.com/photo-1712404357897-f3d073ff6393",
      alt: "Interior view of clean bus with blue reclining seats and overhead compartments"
    }]

  },
  {
    id: 2,
    user: "Priya Sharma",
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_148cf45a7-1762249131531.png",
    avatarAlt: "Professional headshot of Indian woman with long black hair in blue blazer",
    rating: 4,
    date: "2025-11-05",
    comment: "Good experience overall. The seats were comfortable and WiFi worked well. Only minor issue was the AC was a bit too cold.",
    helpful: 8,
    images: []
  },
  {
    id: 3,
    user: "Mohammed Ali",
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1b287d492-1762249066083.png",
    avatarAlt: "Professional headshot of Middle Eastern man with beard in dark suit",
    rating: 5,
    date: "2025-11-03",
    comment: "Amazing journey! The entertainment system was great and charging ports worked perfectly. Highly recommend this operator.",
    helpful: 15,
    images: [
    {
      url: "https://images.unsplash.com/photo-1705264897518-175958dcf7d1",
      alt: "Bus entertainment screen showing movie selection interface with charging port below"
    }]

  }];


  const amenityCategories = {
    comfort: [
    { name: 'Reclining Seats', icon: 'Armchair', available: true },
    { name: 'Extra Legroom', icon: 'Maximize2', available: true },
    { name: 'Blankets & Pillows', icon: 'Shirt', available: true },
    { name: 'Reading Lights', icon: 'Lightbulb', available: true }],

    technology: [
    { name: 'WiFi', icon: 'Wifi', available: true },
    { name: 'Charging Ports', icon: 'Battery', available: true },
    { name: 'Entertainment System', icon: 'Monitor', available: true },
    { name: 'GPS Tracking', icon: 'MapPin', available: true }],

    facilities: [
    { name: 'Restroom', icon: 'Home', available: false },
    { name: 'Snack Service', icon: 'Coffee', available: true },
    { name: 'Water Bottles', icon: 'Droplets', available: true },
    { name: 'First Aid Kit', icon: 'Heart', available: true }]

  };

  const policies = [
  {
    title: "Cancellation Policy",
    icon: "XCircle",
    content: "Free cancellation up to 24 hours before departure. 50% refund for cancellations within 24 hours."
  },
  {
    title: "Baggage Policy",
    icon: "Package",
    content: "20kg checked baggage included. Additional charges apply for excess baggage."
  },
  {
    title: "Boarding Policy",
    icon: "Clock",
    content: "Passengers must arrive 30 minutes before departure. Late arrivals may forfeit their seats."
  },
  {
    title: "Child Policy",
    icon: "Baby",
    content: "Children under 5 travel free without seat. Children 5-12 get 25% discount."
  }];


  const nextImage = () => {
    setCurrentImageIndex((prev) =>
    prev === vehicle?.gallery?.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) =>
    prev === 0 ? vehicle?.gallery?.length - 1 : prev - 1
    );
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) =>
    <Icon
      key={i}
      name="Star"
      size={14}
      className={`${i < rating ? 'text-warning fill-current' : 'text-muted-foreground'}`} />

    );
  };

  return (
    <AnimatePresence>
      {isOpen &&
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose} />


          {/* Modal */}
          <motion.div
          className="relative w-full max-w-4xl max-h-[90vh] bg-card rounded-brand-lg shadow-2xl overflow-hidden"
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}>

            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-border">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-brand rounded-brand flex items-center justify-center">
                  <Icon name="Truck" size={24} color="white" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-foreground">{vehicle?.name}</h2>
                  <p className="text-sm text-muted-foreground">{vehicle?.operator}</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-1">
                  <Icon name="Star" size={16} className="text-warning fill-current" />
                  <span className="font-medium text-foreground">{vehicle?.rating}</span>
                  <span className="text-sm text-muted-foreground">({vehicle?.reviews} reviews)</span>
                </div>
                
                <button
                onClick={onClose}
                className="p-2 hover:bg-muted rounded-brand transition-colors duration-200">

                  <Icon name="X" size={20} />
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="flex h-[calc(90vh-120px)]">
              {/* Image Gallery */}
              <div className="w-1/2 relative">
                <div className="h-full relative overflow-hidden">
                  <Image
                  src={vehicle?.gallery?.[currentImageIndex]?.url}
                  alt={vehicle?.gallery?.[currentImageIndex]?.alt}
                  className="w-full h-full object-cover" />

                  
                  {/* Navigation Arrows */}
                  {vehicle?.gallery?.length > 1 &&
                <>
                      <button
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/50 hover:bg-black/70 text-white rounded-full flex items-center justify-center transition-all duration-200">

                        <Icon name="ChevronLeft" size={20} />
                      </button>
                      
                      <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/50 hover:bg-black/70 text-white rounded-full flex items-center justify-center transition-all duration-200">

                        <Icon name="ChevronRight" size={20} />
                      </button>
                    </>
                }
                  
                  {/* Image Counter */}
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/70 text-white px-3 py-1 rounded-full text-sm">
                    {currentImageIndex + 1} / {vehicle?.gallery?.length}
                  </div>
                </div>

                {/* Thumbnail Strip */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                  <div className="flex space-x-2 overflow-x-auto">
                    {vehicle?.gallery?.map((image, index) =>
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`flex-shrink-0 w-16 h-12 rounded border-2 overflow-hidden transition-all duration-200 ${
                    index === currentImageIndex ?
                    'border-white shadow-lg' :
                    'border-white/30 hover:border-white/60'}`
                    }>

                        <Image
                      src={image?.url}
                      alt={image?.alt}
                      className="w-full h-full object-cover" />

                      </button>
                  )}
                  </div>
                </div>
              </div>

              {/* Details Panel */}
              <div className="w-1/2 flex flex-col">
                {/* Tabs */}
                <div className="flex border-b border-border">
                  {tabs?.map((tab) =>
                <button
                  key={tab?.id}
                  onClick={() => setActiveTab(tab?.id)}
                  className={`flex items-center space-x-2 px-4 py-3 text-sm font-medium transition-all duration-200 ${
                  activeTab === tab?.id ?
                  'text-primary border-b-2 border-primary bg-primary/5' : 'text-muted-foreground hover:text-foreground hover:bg-muted'}`
                  }>

                      <Icon name={tab?.icon} size={16} />
                      <span>{tab?.label}</span>
                    </button>
                )}
                </div>

                {/* Tab Content */}
                <div className="flex-1 overflow-y-auto p-6">
                  {activeTab === 'overview' &&
                <div className="space-y-6">
                      {/* Basic Info */}
                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-muted p-4 rounded-brand">
                          <div className="flex items-center space-x-2 mb-2">
                            <Icon name="Users" size={16} className="text-primary" />
                            <span className="text-sm font-medium text-foreground">Capacity</span>
                          </div>
                          <span className="text-lg font-bold text-foreground">{vehicle?.capacity} seats</span>
                        </div>
                        
                        <div className="bg-muted p-4 rounded-brand">
                          <div className="flex items-center space-x-2 mb-2">
                            <Icon name="Truck" size={16} className="text-primary" />
                            <span className="text-sm font-medium text-foreground">Type</span>
                          </div>
                          <span className="text-lg font-bold text-foreground">{vehicle?.type}</span>
                        </div>
                      </div>

                      {/* Pricing */}
                      <div className="bg-gradient-to-r from-primary/10 to-accent/10 p-4 rounded-brand">
                        <div className="flex items-center justify-between">
                          <div>
                            <span className="text-2xl font-bold text-foreground">₹{vehicle?.price}</span>
                            <span className="text-sm text-muted-foreground ml-2">onwards</span>
                          </div>
                          {vehicle?.originalPrice &&
                      <div className="text-right">
                              <span className="text-sm text-muted-foreground line-through">₹{vehicle?.originalPrice}</span>
                              <div className="text-success font-medium">
                                {Math.round((vehicle?.originalPrice - vehicle?.price) / vehicle?.originalPrice * 100)}% off
                              </div>
                            </div>
                      }
                        </div>
                      </div>

                      {/* Description */}
                      <div>
                        <h4 className="font-semibold text-foreground mb-2">Description</h4>
                        <p className="text-muted-foreground leading-relaxed">
                          Experience premium comfort with our {vehicle?.name}. This {vehicle?.type} features modern amenities, 
                          spacious seating, and professional service. Perfect for long-distance travel with enhanced safety 
                          features and real-time tracking capabilities.
                        </p>
                      </div>
                    </div>
                }

                  {activeTab === 'amenities' &&
                <div className="space-y-6">
                      {Object.entries(amenityCategories)?.map(([category, amenities]) =>
                  <div key={category}>
                          <h4 className="font-semibold text-foreground mb-3 capitalize">{category}</h4>
                          <div className="grid grid-cols-2 gap-3">
                            {amenities?.map((amenity) =>
                      <div
                        key={amenity?.name}
                        className={`flex items-center space-x-3 p-3 rounded-brand border ${
                        amenity?.available ?
                        'border-success/20 bg-success/5' : 'border-muted bg-muted/50'}`
                        }>

                                <Icon
                          name={amenity?.icon}
                          size={16}
                          className={amenity?.available ? 'text-success' : 'text-muted-foreground'} />

                                <span className={`text-sm ${
                        amenity?.available ? 'text-foreground' : 'text-muted-foreground'}`
                        }>
                                  {amenity?.name}
                                </span>
                                {amenity?.available &&
                        <Icon name="Check" size={14} className="text-success ml-auto" />
                        }
                              </div>
                      )}
                          </div>
                        </div>
                  )}
                    </div>
                }

                  {activeTab === 'reviews' &&
                <div className="space-y-4">
                      {mockReviews?.map((review) =>
                  <div key={review?.id} className="border border-border rounded-brand p-4">
                          <div className="flex items-start space-x-3">
                            <Image
                        src={review?.avatar}
                        alt={review?.avatarAlt}
                        className="w-10 h-10 rounded-full object-cover" />

                            
                            <div className="flex-1">
                              <div className="flex items-center justify-between mb-2">
                                <div>
                                  <h5 className="font-medium text-foreground">{review?.user}</h5>
                                  <div className="flex items-center space-x-1">
                                    {renderStars(review?.rating)}
                                  </div>
                                </div>
                                <span className="text-xs text-muted-foreground">{review?.date}</span>
                              </div>
                              
                              <p className="text-sm text-muted-foreground mb-3">{review?.comment}</p>
                              
                              {review?.images?.length > 0 &&
                        <div className="flex space-x-2 mb-3">
                                  {review?.images?.map((image, index) =>
                          <Image
                            key={index}
                            src={image?.url}
                            alt={image?.alt}
                            className="w-16 h-16 rounded border object-cover" />

                          )}
                                </div>
                        }
                              
                              <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                                <button className="flex items-center space-x-1 hover:text-primary transition-colors duration-200">
                                  <Icon name="ThumbsUp" size={12} />
                                  <span>Helpful ({review?.helpful})</span>
                                </button>
                                <button className="hover:text-primary transition-colors duration-200">
                                  Reply
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                  )}
                    </div>
                }

                  {activeTab === 'policies' &&
                <div className="space-y-4">
                      {policies?.map((policy) =>
                  <div key={policy?.title} className="border border-border rounded-brand p-4">
                          <div className="flex items-start space-x-3">
                            <div className="w-8 h-8 bg-primary/10 rounded-brand flex items-center justify-center flex-shrink-0">
                              <Icon name={policy?.icon} size={16} className="text-primary" />
                            </div>
                            <div>
                              <h5 className="font-medium text-foreground mb-2">{policy?.title}</h5>
                              <p className="text-sm text-muted-foreground">{policy?.content}</p>
                            </div>
                          </div>
                        </div>
                  )}
                    </div>
                }
                </div>

                {/* Action Buttons */}
                <div className="p-6 border-t border-border">
                  <div className="flex space-x-3">
                    <Button
                    variant="outline"
                    className="flex-1"
                    iconName="GitCompare"
                    iconPosition="left">

                      Compare
                    </Button>
                    
                    <Button
                    variant="default"
                    className="flex-1"
                    iconName="Calendar"
                    iconPosition="left">

                      Book Now
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      }
    </AnimatePresence>);

};

export default VehicleModal;