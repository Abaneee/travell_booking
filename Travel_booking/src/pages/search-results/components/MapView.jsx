import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const MapView = ({ buses, selectedBus, onBusSelect, searchParams }) => {
  const [mapCenter, setMapCenter] = useState({ lat: 40.7128, lng: -74.0060 });
  const [selectedRoute, setSelectedRoute] = useState(null);

  // Mock coordinates for demonstration
  const routeCoordinates = {
    'New York': { lat: 40.7128, lng: -74.0060 },
    'Boston': { lat: 42.3601, lng: -71.0589 },
    'Philadelphia': { lat: 39.9526, lng: -75.1652 },
    'Washington DC': { lat: 38.9072, lng: -77.0369 },
    'Chicago': { lat: 41.8781, lng: -87.6298 },
    'Los Angeles': { lat: 34.0522, lng: -118.2437 }
  };

  const fromCoords = routeCoordinates?.[searchParams?.from] || routeCoordinates?.['New York'];
  const toCoords = routeCoordinates?.[searchParams?.to] || routeCoordinates?.['Boston'];

  useEffect(() => {
    // Center map between from and to locations
    const centerLat = (fromCoords?.lat + toCoords?.lat) / 2;
    const centerLng = (fromCoords?.lng + toCoords?.lng) / 2;
    setMapCenter({ lat: centerLat, lng: centerLng });
  }, [searchParams]);

  const handleBusMarkerClick = (bus) => {
    onBusSelect(bus);
    setSelectedRoute(bus?.id);
  };

  const getBusPosition = (bus, index) => {
    // Simulate bus positions along the route
    const progress = 0.2 + (index * 0.1); // Different positions for each bus
    const lat = fromCoords?.lat + (toCoords?.lat - fromCoords?.lat) * progress;
    const lng = fromCoords?.lng + (toCoords?.lng - fromCoords?.lng) * progress;
    return { lat, lng };
  };

  return (
    <div className="bg-card border border-border rounded-brand-lg overflow-hidden">
      {/* Map Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center space-x-2">
          <Icon name="Map" size={20} className="text-primary" />
          <h3 className="font-semibold text-foreground">Route Map</h3>
        </div>
        
        <div className="flex items-center space-x-2">
          <Button variant="ghost" size="sm" iconName="Maximize2">
            Fullscreen
          </Button>
          <Button variant="ghost" size="sm" iconName="RotateCcw">
            Reset View
          </Button>
        </div>
      </div>
      {/* Map Container */}
      <div className="relative h-96 bg-muted">
        {/* Google Maps Iframe */}
        <iframe
          width="100%"
          height="100%"
          loading="lazy"
          title="Bus Route Map"
          referrerPolicy="no-referrer-when-downgrade"
          src={`https://www.google.com/maps?q=${mapCenter?.lat},${mapCenter?.lng}&z=8&output=embed`}
          className="w-full h-full"
        />

        {/* Map Overlay Controls */}
        <div className="absolute top-4 left-4 space-y-2">
          <div className="bg-card/90 backdrop-blur-sm border border-border rounded-brand p-2">
            <div className="flex items-center space-x-2 text-sm">
              <div className="w-3 h-3 bg-primary rounded-full"></div>
              <span className="text-foreground font-medium">{searchParams?.from}</span>
            </div>
          </div>
          
          <div className="bg-card/90 backdrop-blur-sm border border-border rounded-brand p-2">
            <div className="flex items-center space-x-2 text-sm">
              <div className="w-3 h-3 bg-accent rounded-full"></div>
              <span className="text-foreground font-medium">{searchParams?.to}</span>
            </div>
          </div>
        </div>

        {/* Bus Markers Overlay */}
        <div className="absolute inset-0 pointer-events-none">
          {buses?.slice(0, 5)?.map((bus, index) => {
            const position = getBusPosition(bus, index);
            const isSelected = selectedBus?.id === bus?.id;
            
            return (
              <div
                key={bus?.id}
                className="absolute pointer-events-auto cursor-pointer transform -translate-x-1/2 -translate-y-1/2"
                style={{
                  left: `${30 + index * 15}%`,
                  top: `${40 + index * 10}%`
                }}
                onClick={() => handleBusMarkerClick(bus)}
              >
                {/* Bus Marker */}
                <div className={`relative transition-all duration-300 ${
                  isSelected ? 'scale-125' : 'hover:scale-110'
                }`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shadow-lg ${
                    isSelected 
                      ? 'bg-primary text-primary-foreground ring-4 ring-primary/30' 
                      : 'bg-card text-foreground border-2 border-primary'
                  }`}>
                    <Icon name="Bus" size={16} />
                  </div>
                  
                  {/* Live Tracking Indicator */}
                  {bus?.liveTracking && (
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-success rounded-full animate-pulse"></div>
                  )}
                  
                  {/* Price Tooltip */}
                  <div className={`absolute -top-8 left-1/2 transform -translate-x-1/2 bg-card border border-border rounded px-2 py-1 text-xs font-medium whitespace-nowrap transition-opacity duration-200 ${
                    isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                  }`}>
                    ${bus?.price}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Legend */}
        <div className="absolute bottom-4 right-4 bg-card/90 backdrop-blur-sm border border-border rounded-brand p-3 space-y-2">
          <h4 className="text-xs font-semibold text-foreground">Legend</h4>
          
          <div className="space-y-1 text-xs">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-primary rounded-full"></div>
              <span className="text-muted-foreground">Departure</span>
            </div>
            
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-accent rounded-full"></div>
              <span className="text-muted-foreground">Destination</span>
            </div>
            
            <div className="flex items-center space-x-2">
              <Icon name="Bus" size={12} className="text-primary" />
              <span className="text-muted-foreground">Available Bus</span>
            </div>
            
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
              <span className="text-muted-foreground">Live Tracking</span>
            </div>
          </div>
        </div>
      </div>
      {/* Selected Bus Info */}
      {selectedBus && (
        <div className="p-4 border-t border-border bg-muted/50">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary/10 rounded-brand flex items-center justify-center">
                <Icon name="Bus" size={20} className="text-primary" />
              </div>
              
              <div>
                <h4 className="font-medium text-foreground">{selectedBus?.operator?.name}</h4>
                <p className="text-sm text-muted-foreground">
                  {selectedBus?.departure?.time} → {selectedBus?.arrival?.time} • ${selectedBus?.price}
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              {selectedBus?.liveTracking && (
                <div className="flex items-center space-x-1 bg-success/10 text-success px-2 py-1 rounded-full text-xs font-medium">
                  <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
                  <span>Live</span>
                </div>
              )}
              
              <Button variant="outline" size="sm">
                View Details
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MapView;