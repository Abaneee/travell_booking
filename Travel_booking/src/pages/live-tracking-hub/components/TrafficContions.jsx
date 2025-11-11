import React from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';

const TrafficConditions = ({ selectedBus, trafficData }) => {
  if (!selectedBus) {
    return (
      <div className="h-full bg-card border border-border rounded-brand-lg p-6 flex items-center justify-center">
        <div className="text-center text-muted-foreground">
          <Icon name="Traffic" size={48} className="mx-auto mb-4 opacity-50" />
          <p>Select a bus to view traffic conditions</p>
        </div>
      </div>
    );
  }

  const getTrafficColor = (level) => {
    switch (level) {
      case 'light': return 'text-success bg-success/10 border-success/20';
      case 'moderate': return 'text-warning bg-warning/10 border-warning/20';
      case 'heavy': return 'text-error bg-error/10 border-error/20';
      default: return 'text-muted-foreground bg-muted/10 border-border';
    }
  };

  const getTrafficIcon = (level) => {
    switch (level) {
      case 'light': return 'CheckCircle2';
      case 'moderate': return 'AlertCircle';
      case 'heavy': return 'AlertTriangle';
      default: return 'Circle';
    }
  };

  return (
    <div className="h-full bg-card border border-border rounded-brand-lg p-6 overflow-y-auto">
      {/* Header */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-foreground mb-2">Traffic Conditions</h3>
        <div className="text-sm text-muted-foreground">
          Route: {selectedBus?.route}
        </div>
      </div>
      {/* Overall Traffic Status */}
      <div className="mb-6 p-4 bg-muted/50 rounded-brand">
        <div className="flex items-center justify-between mb-3">
          <span className="font-medium text-foreground">Overall Route Status</span>
          <div className={`flex items-center space-x-1 px-2 py-1 rounded-full border text-xs font-medium ${getTrafficColor(trafficData?.overall?.level)}`}>
            <Icon name={getTrafficIcon(trafficData?.overall?.level)} size={12} />
            <span className="capitalize">{trafficData?.overall?.level} Traffic</span>
          </div>
        </div>
        <div className="text-sm text-muted-foreground mb-2">
          Average Speed: {trafficData?.overall?.averageSpeed} km/h
        </div>
        <div className="text-sm text-muted-foreground">
          Expected Delay: {trafficData?.overall?.expectedDelay}
        </div>
      </div>
      {/* Route Segments */}
      <div className="space-y-4">
        <h4 className="font-medium text-foreground">Route Segments</h4>
        
        {trafficData?.segments?.map((segment, index) => (
          <motion.div
            key={segment?.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="border border-border rounded-brand p-4"
          >
            {/* Segment Header */}
            <div className="flex items-center justify-between mb-3">
              <div>
                <div className="font-medium text-foreground">{segment?.name}</div>
                <div className="text-sm text-muted-foreground">{segment?.distance} km</div>
              </div>
              <div className={`flex items-center space-x-1 px-2 py-1 rounded-full border text-xs font-medium ${getTrafficColor(segment?.trafficLevel)}`}>
                <Icon name={getTrafficIcon(segment?.trafficLevel)} size={12} />
                <span className="capitalize">{segment?.trafficLevel}</span>
              </div>
            </div>

            {/* Traffic Details */}
            <div className="grid grid-cols-2 gap-4 mb-3">
              <div>
                <div className="text-xs text-muted-foreground mb-1">Current Speed</div>
                <div className="text-sm font-medium text-foreground">{segment?.currentSpeed} km/h</div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground mb-1">Travel Time</div>
                <div className="text-sm font-medium text-foreground">{segment?.travelTime}</div>
              </div>
            </div>

            {/* Incidents */}
            {segment?.incidents && segment?.incidents?.length > 0 && (
              <div className="mt-3 pt-3 border-t border-border/50">
                <div className="text-xs font-medium text-foreground mb-2">Active Incidents:</div>
                {segment?.incidents?.map((incident, idx) => (
                  <div key={idx} className="flex items-center space-x-2 text-xs text-warning mb-1">
                    <Icon name="AlertTriangle" size={12} />
                    <span>{incident?.type}: {incident?.description}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Progress Bar */}
            <div className="mt-3">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-muted-foreground">Congestion Level</span>
                <span className="text-xs font-medium text-foreground">{segment?.congestionPercentage}%</span>
              </div>
              <div className="w-full bg-muted rounded-full h-1.5">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${segment?.congestionPercentage}%` }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  className={`h-1.5 rounded-full ${
                    segment?.trafficLevel === 'light' ? 'bg-success' :
                    segment?.trafficLevel === 'moderate'? 'bg-warning' : 'bg-error'
                  }`}
                />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      {/* Weather Impact */}
      {trafficData?.weather && (
        <div className="mt-6 p-4 bg-muted/50 rounded-brand">
          <h4 className="font-medium text-foreground mb-3">Weather Impact</h4>
          <div className="flex items-center space-x-3 mb-2">
            <Icon name={trafficData?.weather?.icon} size={16} className="text-muted-foreground" />
            <span className="text-sm text-foreground">{trafficData?.weather?.condition}</span>
          </div>
          <div className="text-sm text-muted-foreground mb-1">
            Temperature: {trafficData?.weather?.temperature}°C
          </div>
          <div className="text-sm text-muted-foreground">
            Visibility: {trafficData?.weather?.visibility} km
          </div>
          {trafficData?.weather?.impact && (
            <div className="mt-2 text-xs text-warning">
              Impact: {trafficData?.weather?.impact}
            </div>
          )}
        </div>
      )}
      {/* Alternative Routes */}
      {trafficData?.alternativeRoutes && trafficData?.alternativeRoutes?.length > 0 && (
        <div className="mt-6">
          <h4 className="font-medium text-foreground mb-3">Alternative Routes</h4>
          <div className="space-y-2">
            {trafficData?.alternativeRoutes?.map((route, index) => (
              <div key={index} className="p-3 border border-border rounded-brand">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium text-foreground">{route?.name}</span>
                  <span className="text-xs text-muted-foreground">+{route?.additionalTime}</span>
                </div>
                <div className="text-xs text-muted-foreground">
                  {route?.distance} km • {route?.description}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      {/* Last Updated */}
      <div className="mt-6 pt-4 border-t border-border text-center">
        <div className="flex items-center justify-center space-x-2 text-xs text-muted-foreground">
          <Icon name="RefreshCw" size={12} />
          <span>Last updated: {trafficData?.lastUpdated}</span>
        </div>
      </div>
    </div>
  );
};

export default TrafficConditions;