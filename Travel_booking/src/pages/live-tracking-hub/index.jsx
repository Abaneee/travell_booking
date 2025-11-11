import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from '../../components/ui/Header';
import MapInterface from './components/MapInterface';
import JourneyTimeline from './components/JourneyTimeline';
import BusMonitoringPanel from './components/BusMonitoringPanel';
import TrafficConditions from './components/TrafficConditions';
import NotificationCenter from './components/NotificationCenter';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const LiveTrackingHub = () => {
  const [selectedBus, setSelectedBus] = useState(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [activePanel, setActivePanel] = useState('timeline');
  const [isLoading, setIsLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState(new Date());

  // Mock data for buses
  const [buses] = useState([
    {
      id: "BUS001",
      busNumber: "TT-2024-001",
      route: "New York → Boston",
      status: "on-time",
      currentLocation: { lat: 40.7589, lng: -73.9851 },
      currentLocationName: "Times Square, NYC",
      destination: "South Station, Boston",
      estimatedArrival: "2:45 PM",
      distanceToDestination: 215,
      progressPercentage: 35,
      currentPassengers: 42,
      capacity: 55,
      temperature: 22,
      currentStop: 3,
      delayMinutes: 0,
      hasEmergency: false,
      heading: 45,
      nextStop: {
        name: "Hartford Transit Center",
        eta: "1:15 PM",
        distance: "85 km"
      }
    },
    {
      id: "BUS002",
      busNumber: "TT-2024-002",
      route: "Boston → Philadelphia",
      status: "delayed",
      currentLocation: { lat: 42.3601, lng: -71.0589 },
      currentLocationName: "Back Bay Station, Boston",
      destination: "30th Street Station, Philadelphia",
      estimatedArrival: "6:20 PM",
      distanceToDestination: 305,
      progressPercentage: 15,
      currentPassengers: 38,
      capacity: 55,
      temperature: 21,
      currentStop: 1,
      delayMinutes: 25,
      hasEmergency: false,
      heading: 225,
      nextStop: {
        name: "Providence Station",
        eta: "4:45 PM",
        distance: "65 km"
      }
    },
    {
      id: "BUS003",
      busNumber: "TT-2024-003",
      route: "Washington DC → Atlanta",
      status: "breakdown",
      currentLocation: { lat: 38.9072, lng: -77.0369 },
      currentLocationName: "Union Station, DC",
      destination: "Peachtree Station, Atlanta",
      estimatedArrival: "Delayed",
      distanceToDestination: 640,
      progressPercentage: 5,
      currentPassengers: 28,
      capacity: 55,
      temperature: 23,
      currentStop: 0,
      delayMinutes: 45,
      hasEmergency: true,
      heading: 180,
      nextStop: {
        name: "Richmond Central",
        eta: "TBD",
        distance: "180 km"
      }
    }
  ]);

  // Mock journey stops data
  const journeyStops = [
    {
      id: 1,
      order: 1,
      name: "Times Square Terminal",
      address: "1560 Broadway, New York, NY 10036",
      estimatedTime: "11:00 AM",
      actualTime: "11:00 AM",
      passengerCount: 42
    },
    {
      id: 2,
      order: 2,
      name: "Newark Liberty Airport",
      address: "3 Brewster Rd, Newark, NJ 07114",
      estimatedTime: "11:45 AM",
      actualTime: "11:43 AM",
      passengerCount: 38
    },
    {
      id: 3,
      order: 3,
      name: "Princeton Junction",
      address: "Princeton Junction, NJ 08550",
      estimatedTime: "12:30 PM",
      actualTime: null,
      passengerCount: null
    },
    {
      id: 4,
      order: 4,
      name: "Hartford Transit Center",
      address: "1 Union Pl, Hartford, CT 06103",
      estimatedTime: "1:15 PM",
      actualTime: null,
      passengerCount: null
    },
    {
      id: 5,
      order: 5,
      name: "Springfield Station",
      address: "55 Frank B Murray St, Springfield, MA 01103",
      estimatedTime: "2:00 PM",
      actualTime: null,
      passengerCount: null
    },
    {
      id: 6,
      order: 6,
      name: "South Station Boston",
      address: "700 Atlantic Ave, Boston, MA 02111",
      estimatedTime: "2:45 PM",
      actualTime: null,
      passengerCount: null
    }
  ];

  // Mock traffic data
  const trafficData = {
    overall: {
      level: "moderate",
      averageSpeed: 65,
      expectedDelay: "15-20 minutes"
    },
    segments: [
      {
        id: 1,
        name: "I-95 North (NYC to Newark)",
        distance: 15,
        trafficLevel: "heavy",
        currentSpeed: 35,
        travelTime: "25 minutes",
        congestionPercentage: 85,
        incidents: [
          { type: "Accident", description: "Minor fender bender in left lane" }
        ]
      },
      {
        id: 2,
        name: "I-95 North (Newark to Princeton)",
        distance: 45,
        trafficLevel: "moderate",
        currentSpeed: 55,
        travelTime: "50 minutes",
        congestionPercentage: 60,
        incidents: []
      },
      {
        id: 3,
        name: "I-91 North (Hartford to Springfield)",
        distance: 25,
        trafficLevel: "light",
        currentSpeed: 70,
        travelTime: "22 minutes",
        congestionPercentage: 25,
        incidents: []
      }
    ],
    weather: {
      condition: "Partly Cloudy",
      temperature: 18,
      visibility: 10,
      icon: "Cloud",
      impact: "No significant impact on travel"
    },
    alternativeRoutes: [
      {
        name: "Route 1 Alternative",
        distance: "220 km",
        additionalTime: "15 minutes",
        description: "Via I-84 and I-90"
      }
    ],
    lastUpdated: "2:15 PM"
  };

  // Mock notifications
  const [notifications] = useState([
    {
      id: 1,
      type: "alerts",
      priority: "high",
      title: "Service Disruption Alert",
      message: "Bus TT-2024-003 experiencing mechanical issues. Replacement vehicle dispatched.",
      timestamp: new Date(Date.now() - 300000),
      read: false,
      busInfo: { busNumber: "TT-2024-003", route: "Washington DC → Atlanta" },
      location: "Union Station, Washington DC",
      actions: [
        { label: "View Details", primary: true, onClick: () => {} },
        { label: "Contact Support", primary: false, onClick: () => {} }
      ]
    },
    {
      id: 2,
      type: "delays",
      priority: "medium",
      title: "Traffic Delay Update",
      message: "Your bus is running 25 minutes behind schedule due to heavy traffic on I-95.",
      timestamp: new Date(Date.now() - 900000),
      read: false,
      busInfo: { busNumber: "TT-2024-002", route: "Boston → Philadelphia" },
      location: "I-95 North, Connecticut"
    },
    {
      id: 3,
      type: "updates",
      priority: "low",
      title: "Journey Progress Update",
      message: "Your bus has successfully departed from Times Square and is on schedule.",
      timestamp: new Date(Date.now() - 1800000),
      read: true,
      busInfo: { busNumber: "TT-2024-001", route: "New York → Boston" },
      location: "Times Square Terminal, NYC"
    },
    {
      id: 4,
      type: "arrival",
      priority: "medium",
      title: "Approaching Next Stop",
      message: "Bus TT-2024-001 will arrive at Hartford Transit Center in approximately 15 minutes.",
      timestamp: new Date(Date.now() - 600000),
      read: false,
      busInfo: { busNumber: "TT-2024-001", route: "New York → Boston" },
      location: "I-91 North, Connecticut"
    }
  ]);

  useEffect(() => {
    // Simulate initial loading
    const timer = setTimeout(() => {
      setIsLoading(false);
      setSelectedBus(buses?.[0]);
    }, 2000);

    return () => clearTimeout(timer);
  }, [buses]);

  useEffect(() => {
    // Auto-refresh data every 30 seconds
    const interval = setInterval(() => {
      setLastUpdated(new Date());
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const handleBusSelect = (bus) => {
    setSelectedBus(bus);
  };

  const handleToggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  const handleRefresh = () => {
    setLastUpdated(new Date());
  };

  const handleEmergencyContact = () => {
    alert("Emergency services contacted. Help is on the way.");
  };

  const handleMarkAsRead = (notificationId) => {
    // In a real app, this would update the notification status
    console.log(`Marking notification ${notificationId} as read`);
  };

  const handleClearAllNotifications = () => {
    // In a real app, this would clear all notifications
    console.log("Clearing all notifications");
  };

  const panelOptions = [
    { id: 'timeline', label: 'Timeline', icon: 'Clock' },
    { id: 'monitoring', label: 'Monitoring', icon: 'Monitor' },
    { id: 'traffic', label: 'Traffic', icon: 'Traffic' },
    { id: 'notifications', label: 'Alerts', icon: 'Bell' }
  ];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="pt-16 h-screen flex items-center justify-center">
          <div className="text-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full mx-auto mb-6"
            />
            <h2 className="text-2xl font-semibold text-foreground mb-2">
              Initializing Live Tracking
            </h2>
            <p className="text-muted-foreground">
              Connecting to real-time GPS systems...
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="pt-16 h-screen flex flex-col">
        {/* Main Content */}
        <div className="flex-1 p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Map Section */}
          <div className={`${isFullscreen ? 'col-span-3' : 'lg:col-span-2'} order-1 lg:order-1`}>
            <MapInterface
              selectedBus={selectedBus}
              onBusSelect={handleBusSelect}
              isFullscreen={isFullscreen}
              onToggleFullscreen={handleToggleFullscreen}
              buses={buses}
              onEmergencyContact={handleEmergencyContact}
            />
          </div>

          {/* Side Panel */}
          <AnimatePresence>
            {!isFullscreen && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="lg:col-span-1 order-2 lg:order-2 flex flex-col"
              >
                {/* Panel Tabs */}
                <div className="mb-4">
                  <div className="flex space-x-1 bg-muted p-1 rounded-brand">
                    {panelOptions?.map((option) => (
                      <button
                        key={option?.id}
                        onClick={() => setActivePanel(option?.id)}
                        className={`flex items-center space-x-2 px-3 py-2 rounded text-sm font-medium transition-all duration-200 flex-1 justify-center ${
                          activePanel === option?.id
                            ? 'bg-background text-foreground shadow-sm'
                            : 'text-muted-foreground hover:text-foreground'
                        }`}
                      >
                        <Icon name={option?.icon} size={14} />
                        <span className="hidden sm:inline">{option?.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Panel Content */}
                <div className="flex-1 min-h-0">
                  <AnimatePresence mode="wait">
                    {activePanel === 'timeline' && (
                      <motion.div
                        key="timeline"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="h-full"
                      >
                        <JourneyTimeline
                          selectedBus={selectedBus}
                          journeyStops={journeyStops}
                        />
                      </motion.div>
                    )}

                    {activePanel === 'monitoring' && (
                      <motion.div
                        key="monitoring"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="h-full"
                      >
                        <BusMonitoringPanel
                          buses={buses}
                          selectedBus={selectedBus}
                          onBusSelect={handleBusSelect}
                          onRefresh={handleRefresh}
                        />
                      </motion.div>
                    )}

                    {activePanel === 'traffic' && (
                      <motion.div
                        key="traffic"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="h-full"
                      >
                        <TrafficConditions
                          selectedBus={selectedBus}
                          trafficData={trafficData}
                        />
                      </motion.div>
                    )}

                    {activePanel === 'notifications' && (
                      <motion.div
                        key="notifications"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="h-full"
                      >
                        <NotificationCenter
                          notifications={notifications}
                          onMarkAsRead={handleMarkAsRead}
                          onClearAll={handleClearAllNotifications}
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Status Bar */}
        <div className="px-6 py-3 bg-card border-t border-border">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2 text-sm">
                <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
                <span className="text-muted-foreground">Live Tracking Active</span>
              </div>
              <div className="text-sm text-muted-foreground">
                Last Updated: {lastUpdated?.toLocaleTimeString()}
              </div>
              <div className="text-sm text-muted-foreground">
                {buses?.length} buses monitored
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <Button
                variant="outline"
                size="sm"
                onClick={handleRefresh}
                iconName="RefreshCw"
                iconPosition="left"
              >
                Refresh
              </Button>
              
              <Button
                variant="outline"
                size="sm"
                iconName="Settings"
                iconPosition="left"
              >
                Settings
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveTrackingHub;