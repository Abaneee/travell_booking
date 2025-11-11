import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const BusMonitoringPanel = ({ buses, selectedBus, onBusSelect, onRefresh }) => {
  const [filterStatus, setFilterStatus] = useState('all');
  const [sortBy, setSortBy] = useState('eta');

  const statusFilters = [
    { id: 'all', label: 'All Buses', count: buses?.length },
    { id: 'on-time', label: 'On Time', count: buses?.filter(b => b?.status === 'on-time')?.length },
    { id: 'delayed', label: 'Delayed', count: buses?.filter(b => b?.status === 'delayed')?.length },
    { id: 'breakdown', label: 'Issues', count: buses?.filter(b => b?.status === 'breakdown')?.length }
  ];

  const sortOptions = [
    { id: 'eta', label: 'ETA', icon: 'Clock' },
    { id: 'distance', label: 'Distance', icon: 'Navigation' },
    { id: 'status', label: 'Status', icon: 'AlertCircle' }
  ];

  const filteredBuses = buses?.filter(bus => filterStatus === 'all' || bus?.status === filterStatus)?.sort((a, b) => {
      switch (sortBy) {
        case 'eta':
          return new Date(a.estimatedArrival) - new Date(b.estimatedArrival);
        case 'distance':
          return a?.distanceToDestination - b?.distanceToDestination;
        case 'status':
          const statusOrder = { 'breakdown': 0, 'delayed': 1, 'on-time': 2 };
          return statusOrder?.[a?.status] - statusOrder?.[b?.status];
        default:
          return 0;
      }
    });

  const getStatusColor = (status) => {
    switch (status) {
      case 'on-time': return 'text-success bg-success/10 border-success/20';
      case 'delayed': return 'text-warning bg-warning/10 border-warning/20';
      case 'breakdown': return 'text-error bg-error/10 border-error/20';
      default: return 'text-muted-foreground bg-muted/10 border-border';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'on-time': return 'CheckCircle2';
      case 'delayed': return 'Clock';
      case 'breakdown': return 'AlertTriangle';
      default: return 'Circle';
    }
  };

  return (
    <div className="h-full bg-card border border-border rounded-brand-lg flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-foreground">Live Bus Monitoring</h3>
          <Button
            variant="outline"
            size="sm"
            onClick={onRefresh}
            iconName="RefreshCw"
            iconPosition="left"
          >
            Refresh
          </Button>
        </div>

        {/* Status Filters */}
        <div className="flex flex-wrap gap-2 mb-4">
          {statusFilters?.map((filter) => (
            <button
              key={filter?.id}
              onClick={() => setFilterStatus(filter?.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
                filterStatus === filter?.id
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground hover:bg-muted/80'
              }`}
            >
              {filter?.label} ({filter?.count})
            </button>
          ))}
        </div>

        {/* Sort Options */}
        <div className="flex items-center space-x-2">
          <span className="text-sm text-muted-foreground">Sort by:</span>
          <div className="flex space-x-1">
            {sortOptions?.map((option) => (
              <button
                key={option?.id}
                onClick={() => setSortBy(option?.id)}
                className={`flex items-center space-x-1 px-2 py-1 rounded text-xs transition-colors duration-200 ${
                  sortBy === option?.id
                    ? 'bg-primary/10 text-primary' :'text-muted-foreground hover:text-foreground'
                }`}
              >
                <Icon name={option?.icon} size={12} />
                <span>{option?.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
      {/* Bus List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        <AnimatePresence>
          {filteredBuses?.map((bus, index) => (
            <motion.div
              key={bus?.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => onBusSelect(bus)}
              className={`p-4 border rounded-brand cursor-pointer transition-all duration-200 hover:shadow-md ${
                selectedBus?.id === bus?.id
                  ? 'border-primary bg-primary/5 shadow-md'
                  : 'border-border bg-background hover:border-border/60'
              }`}
            >
              {/* Bus Header */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <Icon name="Bus" size={16} className="text-primary" />
                  </div>
                  <div>
                    <div className="font-medium text-foreground">{bus?.busNumber}</div>
                    <div className="text-sm text-muted-foreground">{bus?.route}</div>
                  </div>
                </div>
                <div className={`flex items-center space-x-1 px-2 py-1 rounded-full border text-xs font-medium ${getStatusColor(bus?.status)}`}>
                  <Icon name={getStatusIcon(bus?.status)} size={12} />
                  <span className="capitalize">{bus?.status?.replace('-', ' ')}</span>
                </div>
              </div>

              {/* Journey Info */}
              <div className="grid grid-cols-2 gap-4 mb-3">
                <div>
                  <div className="text-xs text-muted-foreground mb-1">Current Location</div>
                  <div className="text-sm font-medium text-foreground">{bus?.currentLocationName}</div>
                </div>
                <div>
                  <div className="text-xs text-muted-foreground mb-1">Destination</div>
                  <div className="text-sm font-medium text-foreground">{bus?.destination}</div>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mb-3">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs text-muted-foreground">Progress</span>
                  <span className="text-xs font-medium text-foreground">{bus?.progressPercentage}%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-1.5">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${bus?.progressPercentage}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className={`h-1.5 rounded-full ${
                      bus?.status === 'on-time' ? 'bg-success' :
                      bus?.status === 'delayed' ? 'bg-warning' :
                      bus?.status === 'breakdown' ? 'bg-error' : 'bg-primary'
                    }`}
                  />
                </div>
              </div>

              {/* ETA and Details */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                    <Icon name="Clock" size={12} />
                    <span>ETA: {bus?.estimatedArrival}</span>
                  </div>
                  <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                    <Icon name="Navigation" size={12} />
                    <span>{bus?.distanceToDestination} km</span>
                  </div>
                </div>
                
                {bus?.status === 'delayed' && (
                  <div className="text-xs text-warning font-medium">
                    +{bus?.delayMinutes}min
                  </div>
                )}
              </div>

              {/* Passenger Info */}
              <div className="mt-3 pt-3 border-t border-border/50">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                    <Icon name="Users" size={12} />
                    <span>{bus?.currentPassengers}/{bus?.capacity} passengers</span>
                  </div>
                  <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                    <Icon name="Thermometer" size={12} />
                    <span>{bus?.temperature}°C</span>
                  </div>
                </div>
              </div>

              {/* Emergency Indicator */}
              {bus?.hasEmergency && (
                <motion.div
                  animate={{ opacity: [1, 0.5, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                  className="mt-3 flex items-center space-x-2 text-error text-xs font-medium"
                >
                  <Icon name="AlertTriangle" size={12} />
                  <span>Emergency Alert Active</span>
                </motion.div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>

        {filteredBuses?.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            <Icon name="Search" size={48} className="mx-auto mb-4 opacity-50" />
            <p>No buses found matching your filters</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default BusMonitoringPanel;