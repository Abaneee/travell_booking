import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const HeroSection = () => {
  const navigate = useNavigate();
  const [fromLocation, setFromLocation] = useState('');
  const [toLocation, setToLocation] = useState('');
  const [departureDate, setDepartureDate] = useState('');
  const [showFromSuggestions, setShowFromSuggestions] = useState(false);
  const [showToSuggestions, setShowToSuggestions] = useState(false);
  const [liveStats, setLiveStats] = useState({
    activeBuses: 1247,
    happyPassengers: 89432,
    routesCovered: 2156
  });

  const popularLocations = [
    { id: 1, name: "New York", state: "NY", routes: 156 },
    { id: 2, name: "Los Angeles", state: "CA", routes: 142 },
    { id: 3, name: "Chicago", state: "IL", routes: 98 },
    { id: 4, name: "Miami", state: "FL", routes: 87 },
    { id: 5, name: "Boston", state: "MA", routes: 76 }
  ];

  const recentSearches = [
    { from: "New York", to: "Boston", date: "2025-11-15" },
    { from: "Chicago", to: "Detroit", date: "2025-11-20" },
    { from: "Miami", to: "Orlando", date: "2025-11-18" }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setLiveStats(prev => ({
        activeBuses: prev?.activeBuses + Math.floor(Math.random() * 3),
        happyPassengers: prev?.happyPassengers + Math.floor(Math.random() * 5),
        routesCovered: prev?.routesCovered + (Math.random() > 0.8 ? 1 : 0)
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const handleSearch = () => {
    if (fromLocation && toLocation && departureDate) {
      navigate('/search-results', {
        state: { fromLocation, toLocation, departureDate }
      });
    }
  };

  const handleLocationSelect = (location, type) => {
    if (type === 'from') {
      setFromLocation(location?.name);
      setShowFromSuggestions(false);
    } else {
      setToLocation(location?.name);
      setShowToSuggestions(false);
    }
  };

  const handleRecentSearchSelect = (search) => {
    setFromLocation(search?.from);
    setToLocation(search?.to);
    setDepartureDate(search?.date);
    setShowFromSuggestions(false);
    setShowToSuggestions(false);
  };

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-blue-600 via-purple-600 to-blue-800 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-20 left-10 w-20 h-20 bg-white/10 rounded-full"
          animate={{
            y: [0, -20, 0],
            x: [0, 10, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute top-40 right-20 w-16 h-16 bg-yellow-400/20 rounded-full"
          animate={{
            y: [0, 15, 0],
            x: [0, -15, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-40 left-1/4 w-12 h-12 bg-green-400/15 rounded-full"
          animate={{
            y: [0, -25, 0],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>
      {/* Particle Effect */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)]?.map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-white/20 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -100, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>
      <div className="relative z-10 container mx-auto px-6 pt-32 pb-20">
        <div className="max-w-4xl mx-auto text-center">
          {/* Hero Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-12"
          >
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Your Journey,
              <span className="block bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
                Tracked & Trusted
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto">
              Experience real-time clarity for confident travel. Know exactly where you are in your journey with our next-generation tracking platform.
            </p>
          </motion.div>

          {/* Live Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
          >
            <div className="glass rounded-2xl p-6 text-center">
              <motion.div
                key={liveStats?.activeBuses}
                initial={{ scale: 1.1 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.3 }}
                className="text-3xl font-bold text-white mb-2"
              >
                {liveStats?.activeBuses?.toLocaleString()}
              </motion.div>
              <div className="text-blue-200 text-sm">Active Buses</div>
              <div className="flex items-center justify-center mt-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse mr-2"></div>
                <span className="text-green-400 text-xs">Live Now</span>
              </div>
            </div>
            <div className="glass rounded-2xl p-6 text-center">
              <motion.div
                key={liveStats?.happyPassengers}
                initial={{ scale: 1.1 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.3 }}
                className="text-3xl font-bold text-white mb-2"
              >
                {liveStats?.happyPassengers?.toLocaleString()}
              </motion.div>
              <div className="text-blue-200 text-sm">Happy Passengers</div>
              <div className="flex items-center justify-center mt-2">
                <Icon name="Heart" size={12} className="text-red-400 mr-1" />
                <span className="text-red-400 text-xs">This Month</span>
              </div>
            </div>
            <div className="glass rounded-2xl p-6 text-center">
              <motion.div
                key={liveStats?.routesCovered}
                initial={{ scale: 1.1 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.3 }}
                className="text-3xl font-bold text-white mb-2"
              >
                {liveStats?.routesCovered?.toLocaleString()}
              </motion.div>
              <div className="text-blue-200 text-sm">Routes Covered</div>
              <div className="flex items-center justify-center mt-2">
                <Icon name="MapPin" size={12} className="text-yellow-400 mr-1" />
                <span className="text-yellow-400 text-xs">Nationwide</span>
              </div>
            </div>
          </motion.div>

          {/* Search Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="glass rounded-3xl p-8 max-w-4xl mx-auto"
          >
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
              {/* From Location */}
              <div className="relative">
                <Input
                  label="From"
                  type="text"
                  placeholder="Departure city"
                  value={fromLocation}
                  onChange={(e) => {
                    setFromLocation(e?.target?.value);
                    setShowFromSuggestions(true);
                  }}
                  onFocus={() => setShowFromSuggestions(true)}
                  className="bg-white/90 border-white/20"
                />
                {showFromSuggestions && (
                  <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-xl border border-gray-200 z-50 max-h-60 overflow-y-auto">
                    {recentSearches?.length > 0 && (
                      <div className="p-3 border-b border-gray-100">
                        <div className="text-xs font-medium text-gray-500 mb-2">Recent Searches</div>
                        {recentSearches?.map((search, index) => (
                          <button
                            key={index}
                            onClick={() => handleRecentSearchSelect(search)}
                            className="flex items-center w-full p-2 hover:bg-gray-50 rounded-lg text-left"
                          >
                            <Icon name="Clock" size={14} className="text-gray-400 mr-2" />
                            <span className="text-sm text-gray-700">{search?.from} → {search?.to}</span>
                          </button>
                        ))}
                      </div>
                    )}
                    <div className="p-3">
                      <div className="text-xs font-medium text-gray-500 mb-2">Popular Cities</div>
                      {popularLocations?.map((location) => (
                        <button
                          key={location?.id}
                          onClick={() => handleLocationSelect(location, 'from')}
                          className="flex items-center justify-between w-full p-2 hover:bg-gray-50 rounded-lg text-left"
                        >
                          <div className="flex items-center">
                            <Icon name="MapPin" size={14} className="text-blue-500 mr-2" />
                            <span className="text-sm text-gray-700">{location?.name}, {location?.state}</span>
                          </div>
                          <span className="text-xs text-gray-400">{location?.routes} routes</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* To Location */}
              <div className="relative">
                <Input
                  label="To"
                  type="text"
                  placeholder="Destination city"
                  value={toLocation}
                  onChange={(e) => {
                    setToLocation(e?.target?.value);
                    setShowToSuggestions(true);
                  }}
                  onFocus={() => setShowToSuggestions(true)}
                  className="bg-white/90 border-white/20"
                />
                {showToSuggestions && (
                  <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-xl border border-gray-200 z-50 max-h-60 overflow-y-auto">
                    <div className="p-3">
                      <div className="text-xs font-medium text-gray-500 mb-2">Popular Destinations</div>
                      {popularLocations?.map((location) => (
                        <button
                          key={location?.id}
                          onClick={() => handleLocationSelect(location, 'to')}
                          className="flex items-center justify-between w-full p-2 hover:bg-gray-50 rounded-lg text-left"
                        >
                          <div className="flex items-center">
                            <Icon name="MapPin" size={14} className="text-green-500 mr-2" />
                            <span className="text-sm text-gray-700">{location?.name}, {location?.state}</span>
                          </div>
                          <span className="text-xs text-gray-400">{location?.routes} routes</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Departure Date */}
              <div>
                <Input
                  label="Departure"
                  type="date"
                  value={departureDate}
                  onChange={(e) => setDepartureDate(e?.target?.value)}
                  min={new Date()?.toISOString()?.split('T')?.[0]}
                  className="bg-white/90 border-white/20"
                />
              </div>

              {/* Search Button */}
              <div className="flex items-end">
                <Button
                  variant="default"
                  size="lg"
                  onClick={handleSearch}
                  iconName="Search"
                  iconPosition="left"
                  fullWidth
                  className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white border-0 h-12"
                >
                  Search Buses
                </Button>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="flex flex-wrap gap-3 justify-center">
              <button
                onClick={() => navigate('/live-tracking-hub')}
                className="flex items-center space-x-2 px-4 py-2 bg-white/20 hover:bg-white/30 rounded-full text-white text-sm transition-all duration-300"
              >
                <Icon name="MapPin" size={16} />
                <span>Live Tracking</span>
              </button>
              <button
                onClick={() => navigate('/user-dashboard')}
                className="flex items-center space-x-2 px-4 py-2 bg-white/20 hover:bg-white/30 rounded-full text-white text-sm transition-all duration-300"
              >
                <Icon name="User" size={16} />
                <span>My Bookings</span>
              </button>
              <button
                onClick={() => navigate('/fleet-catalog')}
                className="flex items-center space-x-2 px-4 py-2 bg-white/20 hover:bg-white/30 rounded-full text-white text-sm transition-all duration-300"
              >
                <Icon name="Truck" size={16} />
                <span>Fleet Catalog</span>
              </button>
            </div>
          </motion.div>
        </div>
      </div>
      {/* Click outside to close suggestions */}
      {(showFromSuggestions || showToSuggestions) && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => {
            setShowFromSuggestions(false);
            setShowToSuggestions(false);
          }}
        />
      )}
    </section>
  );
};

export default HeroSection;