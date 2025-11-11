import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const MapInterface = ({ 
  selectedBus, 
  onBusSelect, 
  isFullscreen, 
  onToggleFullscreen,
  buses,
  onEmergencyContact 
}) => {
  const mapRef = useRef(null);
  const [mapCenter, setMapCenter] = useState({ lat: 40.7128, lng: -74.0060 });
  const [zoomLevel, setZoomLevel] = useState(12);
  const [isLoading, setIsLoading] = useState(true);
  const [mapStyle, setMapStyle] = useState('standard');

  useEffect(() => {
    // Simulate map loading
    const timer = setTimeout(() => setIsLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  const handleZoomIn = () => {
    setZoomLevel(prev => Math.min(prev + 1, 18));
  };

  const handleZoomOut = () => {
    setZoomLevel(prev => Math.max(prev - 1, 8));
  };

  const handleRecenter = () => {
    if (selectedBus) {
      setMapCenter({ lat: selectedBus?.currentLocation?.lat, lng: selectedBus?.currentLocation?.lng });
      setZoomLevel(14);
    }
  };

  const mapStyles = [
    { id: 'standard', name: 'Standard', icon: 'Map' },
    { id: 'satellite', name: 'Satellite', icon: 'Satellite' },
    { id: 'terrain', name: 'Terrain', icon: 'Mountain' }
  ];

  return (
    <div className={`relative bg-card border border-border rounded-brand-lg overflow-hidden ${
      isFullscreen ? 'fixed inset-0 z-50' : 'h-full'
    }`}>
      {/* Map Loading State */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-muted flex items-center justify-center z-10"
          >
            <div className="text-center">
              <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-muted-foreground">Loading real-time map...</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Google Maps Iframe */}
      <div className="relative w-full h-full">
        <iframe
          ref={mapRef}
          width="100%"
          height="100%"
          loading="lazy"
          title="Live Bus Tracking Map"
          referrerPolicy="no-referrer-when-downgrade"
          src={`https://www.google.com/maps?q=${mapCenter?.lat},${mapCenter?.lng}&z=${zoomLevel}&output=embed`}
          className="w-full h-full"
        />

        {/* Animated Bus Markers Overlay */}
        <div className="absolute inset-0 pointer-events-none">
          {buses?.map((bus) => (
            <motion.div
              key={bus?.id}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="absolute pointer-events-auto cursor-pointer"
              style={{
                left: `${((bus?.currentLocation?.lng - mapCenter?.lng) * 100) + 50}%`,
                top: `${((mapCenter?.lat - bus?.currentLocation?.lat) * 100) + 50}%`,
                transform: 'translate(-50%, -50%)'
              }}
              onClick={() => onBusSelect(bus)}
            >
              <div className={`relative ${selectedBus?.id === bus?.id ? 'z-20' : 'z-10'}`}>
                {/* Bus Icon */}
                <motion.div
                  animate={{
                    scale: selectedBus?.id === bus?.id ? 1.2 : 1,
                    rotate: bus?.heading || 0
                  }}
                  className={`w-8 h-8 rounded-full flex items-center justify-center shadow-lg ${
                    bus?.status === 'on-time' ? 'bg-success' :
                    bus?.status === 'delayed' ? 'bg-warning' :
                    bus?.status === 'breakdown' ? 'bg-error' : 'bg-primary'
                  }`}
                >
                  <Icon name="Bus" size={16} color="white" />
                </motion.div>

                {/* Pulse Animation */}
                <motion.div
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.7, 0, 0.7]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className={`absolute inset-0 rounded-full ${
                    bus?.status === 'on-time' ? 'bg-success' :
                    bus?.status === 'delayed' ? 'bg-warning' :
                    bus?.status === 'breakdown' ? 'bg-error' : 'bg-primary'
                  }`}
                />

                {/* Bus Info Tooltip */}
                <AnimatePresence>
                  {selectedBus?.id === bus?.id && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.9 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.9 }}
                      className="absolute -top-16 left-1/2 transform -translate-x-1/2 bg-card border border-border rounded-brand px-3 py-2 shadow-xl min-w-max"
                    >
                      <div className="text-xs font-medium text-foreground">{bus?.busNumber}</div>
                      <div className="text-xs text-muted-foreground">{bus?.route}</div>
                      <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-border"></div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      {/* Map Controls */}
      <div className="absolute top-4 right-4 flex flex-col space-y-2">
        {/* Fullscreen Toggle */}
        <Button
          variant="outline"
          size="icon"
          onClick={onToggleFullscreen}
          className="bg-card/90 backdrop-blur-sm border-border/50"
        >
          <Icon name={isFullscreen ? "Minimize2" : "Maximize2"} size={16} />
        </Button>

        {/* Zoom Controls */}
        <div className="flex flex-col space-y-1">
          <Button
            variant="outline"
            size="icon"
            onClick={handleZoomIn}
            className="bg-card/90 backdrop-blur-sm border-border/50"
          >
            <Icon name="Plus" size={16} />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={handleZoomOut}
            className="bg-card/90 backdrop-blur-sm border-border/50"
          >
            <Icon name="Minus" size={16} />
          </Button>
        </div>

        {/* Recenter Button */}
        {selectedBus && (
          <Button
            variant="outline"
            size="icon"
            onClick={handleRecenter}
            className="bg-card/90 backdrop-blur-sm border-border/50"
          >
            <Icon name="Navigation" size={16} />
          </Button>
        )}
      </div>
      {/* Map Style Selector */}
      <div className="absolute top-4 left-4">
        <div className="flex space-x-1 bg-card/90 backdrop-blur-sm border border-border/50 rounded-brand p-1">
          {mapStyles?.map((style) => (
            <Button
              key={style?.id}
              variant={mapStyle === style?.id ? "default" : "ghost"}
              size="sm"
              onClick={() => setMapStyle(style?.id)}
              iconName={style?.icon}
              className="text-xs"
            >
              {style?.name}
            </Button>
          ))}
        </div>
      </div>
      {/* Emergency Button */}
      <div className="absolute bottom-4 right-4">
        <Button
          variant="destructive"
          size="lg"
          onClick={onEmergencyContact}
          iconName="Phone"
          iconPosition="left"
          className="animate-pulse"
        >
          Emergency
        </Button>
      </div>
      {/* Live Status Indicator */}
      <div className="absolute bottom-4 left-4 flex items-center space-x-2 bg-success/10 text-success px-3 py-2 rounded-full text-sm font-medium">
        <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
        <span>Live Tracking Active</span>
      </div>
    </div>
  );
};

export default MapInterface;