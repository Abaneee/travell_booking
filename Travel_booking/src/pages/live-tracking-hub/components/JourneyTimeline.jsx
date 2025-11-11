import React from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';

const JourneyTimeline = ({ selectedBus, journeyStops }) => {
  if (!selectedBus) {
    return (
      <div className="flex items-center justify-center h-full text-muted-foreground">
        <div className="text-center">
          <Icon name="MapPin" size={48} className="mx-auto mb-4 opacity-50" />
          <p>Select a bus to view journey timeline</p>
        </div>
      </div>
    );
  }

  const getStopStatus = (stop, currentStop) => {
    if (stop?.order < currentStop) return 'completed';
    if (stop?.order === currentStop) return 'current';
    return 'upcoming';
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed': return 'CheckCircle2';
      case 'current': return 'MapPin';
      case 'upcoming': return 'Circle';
      default: return 'Circle';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'text-success';
      case 'current': return 'text-primary';
      case 'upcoming': return 'text-muted-foreground';
      default: return 'text-muted-foreground';
    }
  };

  return (
    <div className="h-full bg-card border border-border rounded-brand-lg p-6 overflow-y-auto">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-lg font-semibold text-foreground">Journey Timeline</h3>
          <div className={`px-3 py-1 rounded-full text-xs font-medium ${
            selectedBus?.status === 'on-time' ? 'bg-success/10 text-success' :
            selectedBus?.status === 'delayed' ? 'bg-warning/10 text-warning' :
            selectedBus?.status === 'breakdown' ? 'bg-error/10 text-error' : 'bg-primary/10 text-primary'
          }`}>
            {selectedBus?.status === 'on-time' ? 'On Time' :
             selectedBus?.status === 'delayed' ? 'Delayed' :
             selectedBus?.status === 'breakdown' ? 'Service Issue' : 'In Transit'}
          </div>
        </div>
        <div className="text-sm text-muted-foreground">
          Bus {selectedBus?.busNumber} • {selectedBus?.route}
        </div>
      </div>
      {/* Progress Overview */}
      <div className="mb-6 p-4 bg-muted/50 rounded-brand">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-foreground">Journey Progress</span>
          <span className="text-sm text-muted-foreground">
            {selectedBus?.currentStop} of {journeyStops?.length} stops
          </span>
        </div>
        <div className="w-full bg-muted rounded-full h-2">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${(selectedBus?.currentStop / journeyStops?.length) * 100}%` }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="bg-primary h-2 rounded-full"
          />
        </div>
      </div>
      {/* Timeline */}
      <div className="relative">
        {journeyStops?.map((stop, index) => {
          const status = getStopStatus(stop, selectedBus?.currentStop);
          const isLast = index === journeyStops?.length - 1;

          return (
            <motion.div
              key={stop?.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="relative flex items-start space-x-4 pb-6"
            >
              {/* Timeline Line */}
              {!isLast && (
                <div className="absolute left-6 top-12 w-0.5 h-full bg-border"></div>
              )}
              {/* Stop Icon */}
              <div className={`relative z-10 w-12 h-12 rounded-full border-2 flex items-center justify-center ${
                status === 'completed' ? 'bg-success border-success' :
                status === 'current'? 'bg-primary border-primary animate-pulse' : 'bg-background border-border'
              }`}>
                <Icon 
                  name={getStatusIcon(status)} 
                  size={20} 
                  className={status === 'completed' || status === 'current' ? 'text-white' : 'text-muted-foreground'}
                />
              </div>
              {/* Stop Details */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <h4 className={`font-medium ${
                    status === 'current' ? 'text-primary' : 'text-foreground'
                  }`}>
                    {stop?.name}
                  </h4>
                  <div className="text-right">
                    <div className={`text-sm font-medium ${getStatusColor(status)}`}>
                      {status === 'completed' ? stop?.actualTime :
                       status === 'current' ? 'Now' : stop?.estimatedTime}
                    </div>
                    {status === 'current' && selectedBus?.status === 'delayed' && (
                      <div className="text-xs text-warning">
                        +{selectedBus?.delayMinutes}min delay
                      </div>
                    )}
                  </div>
                </div>

                <div className="text-sm text-muted-foreground mb-2">
                  {stop?.address}
                </div>

                {/* Stop Status */}
                {status === 'completed' && (
                  <div className="flex items-center space-x-2 text-xs text-success">
                    <Icon name="Check" size={12} />
                    <span>Departed at {stop?.actualTime}</span>
                  </div>
                )}

                {status === 'current' && (
                  <div className="flex items-center space-x-2 text-xs text-primary">
                    <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                    <span>Currently at this stop</span>
                  </div>
                )}

                {status === 'upcoming' && (
                  <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                    <Icon name="Clock" size={12} />
                    <span>ETA: {stop?.estimatedTime}</span>
                  </div>
                )}

                {/* Passenger Count */}
                {stop?.passengerCount && (
                  <div className="mt-2 flex items-center space-x-2 text-xs text-muted-foreground">
                    <Icon name="Users" size={12} />
                    <span>{stop?.passengerCount} passengers</span>
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
      {/* Next Stop Info */}
      {selectedBus?.nextStop && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 p-4 bg-primary/5 border border-primary/20 rounded-brand"
        >
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
              <Icon name="Navigation" size={16} className="text-primary" />
            </div>
            <div>
              <div className="font-medium text-foreground">Next Stop</div>
              <div className="text-sm text-muted-foreground">{selectedBus?.nextStop?.name}</div>
              <div className="text-sm text-primary font-medium">
                ETA: {selectedBus?.nextStop?.eta} • {selectedBus?.nextStop?.distance}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default JourneyTimeline;