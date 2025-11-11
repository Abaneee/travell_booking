import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const FeaturedRoutes = () => {
  const navigate = useNavigate();
  const [activeRoute, setActiveRoute] = useState(0);

  const featuredRoutes = [
  {
    id: 1,
    from: "New York",
    to: "Boston",
    duration: "4h 30m",
    price: 45,
    discount: 15,
    image: "https://images.unsplash.com/photo-1592475221871-a2636a730176",
    imageAlt: "Modern luxury bus interior with comfortable blue leather seats and large windows showing city skyline",
    operator: "Premium Express",
    rating: 4.8,
    amenities: ["WiFi", "AC", "Charging", "Snacks"],
    nextDeparture: "2025-11-10T14:30:00",
    seatsAvailable: 12,
    isPopular: true
  },
  {
    id: 2,
    from: "Los Angeles",
    to: "San Francisco",
    duration: "6h 15m",
    price: 65,
    discount: 20,
    image: "https://images.unsplash.com/photo-1587412266826-dd9d4cb0c0fd",
    imageAlt: "Sleek white bus driving on coastal highway with ocean view and mountains in background",
    operator: "Coast Cruiser",
    rating: 4.9,
    amenities: ["WiFi", "AC", "Reclining Seats", "Entertainment"],
    nextDeparture: "2025-11-10T16:00:00",
    seatsAvailable: 8,
    isPopular: true
  },
  {
    id: 3,
    from: "Chicago",
    to: "Detroit",
    duration: "5h 45m",
    price: 55,
    discount: 10,
    image: "https://images.unsplash.com/photo-1705142254394-2b2044c93060",
    imageAlt: "Red and white tour bus parked at modern bus terminal with glass architecture",
    operator: "Midwest Connect",
    rating: 4.7,
    amenities: ["WiFi", "AC", "USB Ports", "Restroom"],
    nextDeparture: "2025-11-10T18:15:00",
    seatsAvailable: 15,
    isPopular: false
  },
  {
    id: 4,
    from: "Miami",
    to: "Orlando",
    duration: "3h 20m",
    price: 35,
    discount: 25,
    image: "https://images.unsplash.com/photo-1731763665375-9f68772e7cfb",
    imageAlt: "Tropical themed bus with palm tree graphics driving through sunny Florida landscape",
    operator: "Sunshine Tours",
    rating: 4.6,
    amenities: ["WiFi", "AC", "Snacks", "Movies"],
    nextDeparture: "2025-11-10T12:45:00",
    seatsAvailable: 6,
    isPopular: true
  }];


  useEffect(() => {
    const interval = setInterval(() => {
      setActiveRoute((prev) => (prev + 1) % featuredRoutes?.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [featuredRoutes?.length]);

  const handleRouteSelect = (route) => {
    navigate('/search-results', {
      state: {
        fromLocation: route?.from,
        toLocation: route?.to,
        departureDate: new Date()?.toISOString()?.split('T')?.[0]
      }
    });
  };

  const formatTime = (timeString) => {
    return new Date(timeString)?.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  const getDiscountedPrice = (price, discount) => {
    return Math.round(price * (1 - discount / 100));
  };

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16">

          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Popular Routes
            <span className="block text-2xl md:text-3xl text-blue-600 font-normal mt-2">
              Trending destinations this week
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover the most loved routes by our passengers. Book now and enjoy exclusive discounts on these popular destinations.
          </p>
        </motion.div>

        {/* Route Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {featuredRoutes?.map((route, index) =>
          <motion.div
            key={route?.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            viewport={{ once: true }}
            whileHover={{
              y: -8,
              scale: 1.02,
              boxShadow: "0 20px 40px rgba(0,0,0,0.1)"
            }}
            className={`bg-white rounded-2xl overflow-hidden shadow-lg cursor-pointer transition-all duration-300 ${
            activeRoute === index ? 'ring-2 ring-blue-500 ring-offset-2' : ''}`
            }
            onClick={() => handleRouteSelect(route)}>

              {/* Route Image */}
              <div className="relative h-48 overflow-hidden">
                <Image
                src={route?.image}
                alt={route?.imageAlt}
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-110" />

                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                
                {/* Popular Badge */}
                {route?.isPopular &&
              <div className="absolute top-4 left-4 bg-orange-500 text-white px-3 py-1 rounded-full text-xs font-medium flex items-center">
                    <Icon name="TrendingUp" size={12} className="mr-1" />
                    Popular
                  </div>
              }

                {/* Discount Badge */}
                {route?.discount > 0 &&
              <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                    {route?.discount}% OFF
                  </div>
              }

                {/* Route Info Overlay */}
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex items-center justify-between text-white">
                    <div>
                      <h3 className="font-bold text-lg">{route?.from}</h3>
                      <div className="flex items-center text-sm opacity-90">
                        <Icon name="ArrowRight" size={14} className="mx-2" />
                        <span>{route?.to}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm opacity-90">Duration</div>
                      <div className="font-medium">{route?.duration}</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Route Details */}
              <div className="p-6">
                {/* Operator & Rating */}
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h4 className="font-semibold text-gray-900">{route?.operator}</h4>
                    <div className="flex items-center mt-1">
                      <Icon name="Star" size={14} className="text-yellow-400 fill-current" />
                      <span className="text-sm text-gray-600 ml-1">{route?.rating}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-gray-500">Next departure</div>
                    <div className="font-medium text-gray-900">{formatTime(route?.nextDeparture)}</div>
                  </div>
                </div>

                {/* Amenities */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {route?.amenities?.slice(0, 3)?.map((amenity, idx) =>
                <span
                  key={idx}
                  className="px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded-full">

                      {amenity}
                    </span>
                )}
                  {route?.amenities?.length > 3 &&
                <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                      +{route?.amenities?.length - 3} more
                    </span>
                }
                </div>

                {/* Seats Available */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center text-sm">
                    <Icon name="Users" size={14} className="text-green-500 mr-1" />
                    <span className="text-green-600 font-medium">{route?.seatsAvailable} seats left</span>
                  </div>
                  <div className={`w-2 h-2 rounded-full ${
                route?.seatsAvailable > 10 ? 'bg-green-400' :
                route?.seatsAvailable > 5 ? 'bg-yellow-400' : 'bg-red-400'} animate-pulse`
                } />
                </div>

                {/* Price & Book Button */}
                <div className="flex items-center justify-between">
                  <div>
                    {route?.discount > 0 ?
                  <div className="flex items-center space-x-2">
                        <span className="text-2xl font-bold text-gray-900">
                          ${getDiscountedPrice(route?.price, route?.discount)}
                        </span>
                        <span className="text-sm text-gray-500 line-through">
                          ${route?.price}
                        </span>
                      </div> :

                  <span className="text-2xl font-bold text-gray-900">
                        ${route?.price}
                      </span>
                  }
                    <div className="text-xs text-gray-500">per person</div>
                  </div>
                  <Button
                  variant="default"
                  size="sm"
                  iconName="ArrowRight"
                  iconPosition="right"
                  className="bg-blue-600 hover:bg-blue-700">

                    Book Now
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </div>

        {/* View All Routes Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center">

          <Button
            variant="outline"
            size="lg"
            onClick={() => navigate('/search-results')}
            iconName="MapPin"
            iconPosition="left"
            className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white">

            Explore All Routes
          </Button>
        </motion.div>
      </div>
    </section>);

};

export default FeaturedRoutes;