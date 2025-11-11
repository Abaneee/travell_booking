import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const OperatorProfile = ({ operator, onClose }) => {
  const [activeTab, setActiveTab] = useState('overview');

  const tabs = [
  { id: 'overview', label: 'Overview', icon: 'Building' },
  { id: 'fleet', label: 'Fleet', icon: 'Truck' },
  { id: 'safety', label: 'Safety', icon: 'Shield' },
  { id: 'reviews', label: 'Reviews', icon: 'MessageSquare' }];


  const mockFleet = [
  {
    id: 1,
    name: "Luxury Sleeper AC",
    type: "AC Sleeper",
    capacity: 40,
    count: 12,
    image: "https://images.unsplash.com/photo-1592475221871-a2636a730176",
    imageAlt: "Modern luxury bus with sleeper berths and AC system"
  },
  {
    id: 2,
    name: "Premium Seater",
    type: "AC Seater",
    capacity: 45,
    count: 8,
    image: "https://images.unsplash.com/photo-1650865430016-ef406e319a28",
    imageAlt: "Premium seater bus with comfortable reclining seats"
  },
  {
    id: 3,
    name: "Economy Plus",
    type: "Non-AC Seater",
    capacity: 50,
    count: 5,
    image: "https://images.unsplash.com/photo-1570125910130-67cb59733d1d",
    imageAlt: "Economy bus with standard seating configuration"
  }];


  const safetyFeatures = [
  { name: 'GPS Tracking', icon: 'MapPin', status: 'active' },
  { name: 'Speed Monitoring', icon: 'Gauge', status: 'active' },
  { name: 'Driver Training', icon: 'GraduationCap', status: 'certified' },
  { name: 'Emergency Response', icon: 'Phone', status: 'active' },
  { name: 'Vehicle Maintenance', icon: 'Wrench', status: 'scheduled' },
  { name: 'Insurance Coverage', icon: 'Shield', status: 'comprehensive' }];


  const certifications = [
  { name: 'ISO 9001:2015', icon: 'Award', year: '2023' },
  { name: 'Safety Excellence', icon: 'Shield', year: '2024' },
  { name: 'Environmental Compliance', icon: 'Leaf', year: '2023' },
  { name: 'Customer Service', icon: 'Heart', year: '2024' }];


  const mockReviews = [
  {
    id: 1,
    user: "Amit Patel",
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1ebfa44f9-1762249100334.png",
    avatarAlt: "Professional headshot of Indian man with black hair and mustache in white shirt",
    rating: 5,
    date: "2025-11-08",
    comment: "Excellent operator! Always on time, clean buses, and professional drivers. Highly recommend for long-distance travel.",
    route: "Mumbai to Pune"
  },
  {
    id: 2,
    user: "Sneha Reddy",
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_148cf45a7-1762249131531.png",
    avatarAlt: "Professional headshot of Indian woman with long black hair in blue blazer",
    rating: 4,
    date: "2025-11-05",
    comment: "Good service overall. The bus was comfortable and the journey was smooth. Minor delay but they kept us informed.",
    route: "Bangalore to Chennai"
  }];


  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) =>
    <Icon
      key={i}
      name="Star"
      size={14}
      className={`${i < rating ? 'text-warning fill-current' : 'text-muted-foreground'}`} />

    );
  };

  const getStatusColor = (status) => {
    const colors = {
      active: 'text-success',
      certified: 'text-primary',
      scheduled: 'text-warning',
      comprehensive: 'text-accent'
    };
    return colors?.[status] || 'text-muted-foreground';
  };

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}>

      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose} />

      {/* Modal */}
      <motion.div
        className="relative w-full max-w-4xl max-h-[90vh] bg-card rounded-brand-lg shadow-2xl overflow-hidden"
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}>

        {/* Header */}
        <div className="relative h-32 bg-gradient-brand overflow-hidden">
          <div className="absolute inset-0 bg-black/20" />
          <div className="relative p-6 h-full flex items-end">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-white rounded-brand flex items-center justify-center shadow-lg">
                <Image
                  src={operator?.logo}
                  alt={operator?.logoAlt}
                  className="w-12 h-12 object-contain" />

              </div>
              
              <div className="text-white">
                <h2 className="text-2xl font-bold">{operator?.name}</h2>
                <p className="text-white/80">{operator?.tagline}</p>
                <div className="flex items-center space-x-4 mt-2">
                  <div className="flex items-center space-x-1">
                    <Icon name="Star" size={16} className="text-warning fill-current" />
                    <span className="font-medium">{operator?.rating}</span>
                    <span className="text-white/80">({operator?.totalReviews} reviews)</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Icon name="Calendar" size={14} className="text-white/80" />
                    <span className="text-white/80">Since {operator?.establishedYear}</span>
                  </div>
                </div>
              </div>
            </div>
            
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 bg-white/20 hover:bg-white/30 text-white rounded-brand transition-colors duration-200">

              <Icon name="X" size={20} />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex h-[calc(90vh-200px)]">
          {/* Tabs */}
          <div className="w-64 border-r border-border bg-muted/30">
            <div className="p-4">
              <div className="space-y-2">
                {tabs?.map((tab) =>
                <button
                  key={tab?.id}
                  onClick={() => setActiveTab(tab?.id)}
                  className={`flex items-center space-x-3 w-full px-4 py-3 rounded-brand text-left transition-all duration-200 ${
                  activeTab === tab?.id ?
                  'bg-primary text-white shadow-md' :
                  'text-muted-foreground hover:text-foreground hover:bg-muted'}`
                  }>

                    <Icon name={tab?.icon} size={18} />
                    <span className="font-medium">{tab?.label}</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Tab Content */}
          <div className="flex-1 overflow-y-auto p-6">
            {activeTab === 'overview' &&
            <div className="space-y-6">
                {/* Stats Grid */}
                <div className="grid grid-cols-3 gap-4">
                  <div className="bg-muted p-4 rounded-brand text-center">
                    <div className="text-2xl font-bold text-primary">{operator?.totalVehicles}</div>
                    <div className="text-sm text-muted-foreground">Total Vehicles</div>
                  </div>
                  
                  <div className="bg-muted p-4 rounded-brand text-center">
                    <div className="text-2xl font-bold text-success">{operator?.routesCovered}</div>
                    <div className="text-sm text-muted-foreground">Routes Covered</div>
                  </div>
                  
                  <div className="bg-muted p-4 rounded-brand text-center">
                    <div className="text-2xl font-bold text-accent">{operator?.dailyTrips}</div>
                    <div className="text-sm text-muted-foreground">Daily Trips</div>
                  </div>
                </div>

                {/* About */}
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">About {operator?.name}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {operator?.description}
                  </p>
                </div>

                {/* Services */}
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">Services</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {operator?.services?.map((service, index) =>
                  <div key={index} className="flex items-center space-x-2 p-3 bg-muted rounded-brand">
                        <Icon name="Check" size={16} className="text-success" />
                        <span className="text-foreground">{service}</span>
                      </div>
                  )}
                  </div>
                </div>

                {/* Contact Info */}
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">Contact Information</h3>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <Icon name="Phone" size={16} className="text-primary" />
                      <span className="text-foreground">{operator?.phone}</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Icon name="Mail" size={16} className="text-primary" />
                      <span className="text-foreground">{operator?.email}</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Icon name="MapPin" size={16} className="text-primary" />
                      <span className="text-foreground">{operator?.address}</span>
                    </div>
                  </div>
                </div>
              </div>
            }

            {activeTab === 'fleet' &&
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-foreground">Fleet Overview</h3>
                  <div className="text-sm text-muted-foreground">
                    Total: {mockFleet?.reduce((sum, vehicle) => sum + vehicle?.count, 0)} vehicles
                  </div>
                </div>

                <div className="grid gap-4">
                  {mockFleet?.map((vehicle) =>
                <div key={vehicle?.id} className="border border-border rounded-brand p-4">
                      <div className="flex items-center space-x-4">
                        <Image
                      src={vehicle?.image}
                      alt={vehicle?.imageAlt}
                      className="w-20 h-16 object-cover rounded-brand" />

                        
                        <div className="flex-1">
                          <h4 className="font-semibold text-foreground">{vehicle?.name}</h4>
                          <p className="text-sm text-muted-foreground">{vehicle?.type}</p>
                          <div className="flex items-center space-x-4 mt-2 text-sm">
                            <div className="flex items-center space-x-1">
                              <Icon name="Users" size={14} className="text-primary" />
                              <span className="text-muted-foreground">{vehicle?.capacity} seats</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Icon name="Truck" size={14} className="text-primary" />
                              <span className="text-muted-foreground">{vehicle?.count} vehicles</span>
                            </div>
                          </div>
                        </div>
                        
                        <Button
                      variant="outline"
                      size="sm"
                      iconName="Eye"
                      iconPosition="left">

                          View Details
                        </Button>
                      </div>
                    </div>
                )}
                </div>
              </div>
            }

            {activeTab === 'safety' &&
            <div className="space-y-6">
                {/* Safety Features */}
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-4">Safety Features</h3>
                  <div className="grid grid-cols-2 gap-4">
                    {safetyFeatures?.map((feature, index) =>
                  <div key={index} className="flex items-center space-x-3 p-4 border border-border rounded-brand">
                        <div className="w-10 h-10 bg-success/10 rounded-brand flex items-center justify-center">
                          <Icon name={feature?.icon} size={18} className="text-success" />
                        </div>
                        <div>
                          <div className="font-medium text-foreground">{feature?.name}</div>
                          <div className={`text-sm capitalize ${getStatusColor(feature?.status)}`}>
                            {feature?.status}
                          </div>
                        </div>
                      </div>
                  )}
                  </div>
                </div>

                {/* Certifications */}
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-4">Certifications</h3>
                  <div className="grid grid-cols-2 gap-4">
                    {certifications?.map((cert, index) =>
                  <div key={index} className="flex items-center space-x-3 p-4 bg-muted rounded-brand">
                        <div className="w-10 h-10 bg-primary/10 rounded-brand flex items-center justify-center">
                          <Icon name={cert?.icon} size={18} className="text-primary" />
                        </div>
                        <div>
                          <div className="font-medium text-foreground">{cert?.name}</div>
                          <div className="text-sm text-muted-foreground">Certified {cert?.year}</div>
                        </div>
                      </div>
                  )}
                  </div>
                </div>

                {/* Safety Score */}
                <div className="bg-gradient-to-r from-success/10 to-primary/10 p-6 rounded-brand-lg">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-success mb-2">{operator?.safetyScore}/100</div>
                    <div className="text-lg font-semibold text-foreground mb-2">Safety Score</div>
                    <div className="text-sm text-muted-foreground">
                      Based on safety features, driver training, and incident records
                    </div>
                  </div>
                </div>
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
                    className="w-12 h-12 rounded-full object-cover" />

                      
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <div>
                            <h5 className="font-medium text-foreground">{review?.user}</h5>
                            <div className="flex items-center space-x-1">
                              {renderStars(review?.rating)}
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-xs text-muted-foreground">{review?.date}</div>
                            <div className="text-xs text-primary">{review?.route}</div>
                          </div>
                        </div>
                        
                        <p className="text-sm text-muted-foreground">{review?.comment}</p>
                      </div>
                    </div>
                  </div>
              )}
              </div>
            }
          </div>
        </div>
      </motion.div>
    </motion.div>);

};

export default OperatorProfile;