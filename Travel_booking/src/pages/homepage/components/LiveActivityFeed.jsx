import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const LiveActivityFeed = () => {
  const [activities, setActivities] = useState([]);
  const [currentTime, setCurrentTime] = useState(new Date());

  const activityTemplates = [
    {
      type: 'booking',
      icon: 'Calendar',
      color: 'blue',
      templates: [
        "just booked New York → Boston",
        "secured a seat on Chicago → Detroit",
        "booked Miami → Orlando express",
        "reserved Los Angeles → San Francisco"
      ]
    },
    {
      type: 'tracking',
      icon: 'MapPin',
      color: 'green',
      templates: [
        "is tracking bus #BX-2847 live",
        "started live tracking their journey",
        "is monitoring arrival time",
        "activated real-time updates"
      ]
    },
    {
      type: 'arrival',
      icon: 'CheckCircle',
      color: 'emerald',
      templates: [
        "arrived safely in Boston",
        "reached destination on time",
        "completed journey successfully",
        "arrived 5 minutes early"
      ]
    },
    {
      type: 'review',
      icon: 'Star',
      color: 'yellow',
      templates: [
        "rated their journey 5 stars",
        "left a positive review",
        "recommended Premium Express",
        "praised the comfort and service"
      ]
    }
  ];

  const passengerNames = [
    "Sarah M.", "Michael R.", "Emily C.", "David L.", "Jessica W.",
    "Robert K.", "Amanda T.", "Christopher B.", "Lisa H.", "Daniel S.",
    "Maria G.", "James P.", "Ashley N.", "Ryan F.", "Nicole V."
  ];

  const locations = [
    "New York", "Boston", "Chicago", "Detroit", "Miami", "Orlando",
    "Los Angeles", "San Francisco", "Philadelphia", "Washington DC",
    "Atlanta", "Dallas", "Houston", "Phoenix", "Seattle"
  ];

  const generateActivity = () => {
    const template = activityTemplates?.[Math.floor(Math.random() * activityTemplates?.length)];
    const name = passengerNames?.[Math.floor(Math.random() * passengerNames?.length)];
    const action = template?.templates?.[Math.floor(Math.random() * template?.templates?.length)];
    const location = locations?.[Math.floor(Math.random() * locations?.length)];
    
    return {
      id: Date.now() + Math.random(),
      type: template?.type,
      icon: template?.icon,
      color: template?.color,
      name,
      action,
      location,
      timestamp: new Date(),
      avatar: `https://randomuser.me/api/portraits/${Math.random() > 0.5 ? 'men' : 'women'}/${Math.floor(Math.random() * 50) + 1}.jpg`,
      avatarAlt: `Profile photo of ${name?.split(' ')?.[0]} showing friendly smile`
    };
  };

  useEffect(() => {
    // Initialize with some activities
    const initialActivities = Array.from({ length: 5 }, () => generateActivity());
    setActivities(initialActivities);

    // Add new activity every 3-8 seconds
    const interval = setInterval(() => {
      const newActivity = generateActivity();
      setActivities(prev => [newActivity, ...prev?.slice(0, 9)]); // Keep only 10 activities
    }, Math.random() * 5000 + 3000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const timeInterval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timeInterval);
  }, []);

  const getTimeAgo = (timestamp) => {
    const diff = Math.floor((currentTime - timestamp) / 1000);
    if (diff < 60) return `${diff}s ago`;
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    return `${Math.floor(diff / 3600)}h ago`;
  };

  const getColorClasses = (color) => {
    const colors = {
      blue: 'bg-blue-100 text-blue-600 border-blue-200',
      green: 'bg-green-100 text-green-600 border-green-200',
      emerald: 'bg-emerald-100 text-emerald-600 border-emerald-200',
      yellow: 'bg-yellow-100 text-yellow-600 border-yellow-200'
    };
    return colors?.[color] || colors?.blue;
  };

  const liveStats = [
    { label: "Active Bookings", value: "1,247", icon: "Calendar", trend: "+12" },
    { label: "Buses Tracked", value: "892", icon: "MapPin", trend: "+8" },
    { label: "Happy Arrivals", value: "156", icon: "CheckCircle", trend: "+23" },
    { label: "Live Reviews", value: "89", icon: "Star", trend: "+5" }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Live Activity
            <span className="block text-2xl md:text-3xl text-blue-600 font-normal mt-2">
              See what's happening right now
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Join thousands of passengers who trust TravelTracker Pro for their journeys. Watch real-time bookings, tracking, and arrivals happening across our network.
          </p>
        </motion.div>

        {/* Live Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12"
        >
          {liveStats?.map((stat, index) => (
            <motion.div
              key={stat?.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 text-center border border-white/20 shadow-lg"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name={stat?.icon} size={20} className="text-white" />
              </div>
              <div className="text-2xl font-bold text-gray-900 mb-1">{stat?.value}</div>
              <div className="text-sm text-gray-600 mb-2">{stat?.label}</div>
              <div className="flex items-center justify-center">
                <Icon name="TrendingUp" size={12} className="text-green-500 mr-1" />
                <span className="text-green-500 text-xs font-medium">{stat?.trend} today</span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Live Activity Feed */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
            className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 border border-white/20 shadow-lg"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-gray-900">Real-Time Activity</h3>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-green-600 text-sm font-medium">Live</span>
              </div>
            </div>

            <div className="space-y-4 max-h-96 overflow-y-auto">
              <AnimatePresence>
                {activities?.map((activity) => (
                  <motion.div
                    key={activity?.id}
                    initial={{ opacity: 0, y: 20, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -20, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    className="flex items-start space-x-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors duration-200"
                  >
                    <div className="flex-shrink-0">
                      <div className="w-10 h-10 rounded-full overflow-hidden">
                        <Image
                          src={activity?.avatar}
                          alt={activity?.avatarAlt}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-2 mb-1">
                        <span className="font-semibold text-gray-900">{activity?.name}</span>
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center border ${getColorClasses(activity?.color)}`}>
                          <Icon name={activity?.icon} size={12} />
                        </div>
                      </div>
                      <p className="text-gray-700 text-sm">{activity?.action}</p>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-xs text-gray-500">{getTimeAgo(activity?.timestamp)}</span>
                        <span className="text-xs text-blue-600 font-medium">{activity?.location}</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Live Tracking Demo */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 border border-white/20 shadow-lg"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-gray-900">Live Tracking Demo</h3>
              <div className="flex items-center space-x-2">
                <Icon name="MapPin" size={16} className="text-blue-600" />
                <span className="text-blue-600 text-sm font-medium">Real-time</span>
              </div>
            </div>

            {/* Mock Map Interface */}
            <div className="bg-gradient-to-br from-blue-100 to-indigo-100 rounded-xl p-6 mb-6 relative overflow-hidden">
              <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-sm font-medium text-gray-700">Bus #BX-2847</span>
                  </div>
                  <span className="text-xs text-gray-500">Updated 2s ago</span>
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Route:</span>
                    <span className="text-sm font-medium text-gray-900">New York → Boston</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Current Location:</span>
                    <span className="text-sm font-medium text-gray-900">Hartford, CT</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">ETA:</span>
                    <span className="text-sm font-medium text-green-600">2h 15m</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Speed:</span>
                    <span className="text-sm font-medium text-gray-900">65 mph</span>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="mt-4">
                  <div className="flex items-center justify-between text-xs text-gray-500 mb-2">
                    <span>New York</span>
                    <span>65% Complete</span>
                    <span>Boston</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <motion.div
                      className="bg-gradient-to-r from-blue-500 to-green-500 h-2 rounded-full"
                      initial={{ width: "0%" }}
                      animate={{ width: "65%" }}
                      transition={{ duration: 2, ease: "easeOut" }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Tracking Features */}
            <div className="space-y-4">
              <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
                <Icon name="CheckCircle" size={20} className="text-green-600" />
                <div>
                  <div className="font-medium text-gray-900">Real-time GPS Tracking</div>
                  <div className="text-sm text-gray-600">Live location updates every 30 seconds</div>
                </div>
              </div>
              <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg">
                <Icon name="Bell" size={20} className="text-blue-600" />
                <div>
                  <div className="font-medium text-gray-900">Smart Notifications</div>
                  <div className="text-sm text-gray-600">Arrival alerts and delay updates</div>
                </div>
              </div>
              <div className="flex items-center space-x-3 p-3 bg-purple-50 rounded-lg">
                <Icon name="Share2" size={20} className="text-purple-600" />
                <div>
                  <div className="font-medium text-gray-900">Share Journey</div>
                  <div className="text-sm text-gray-600">Let family track your progress</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default LiveActivityFeed;