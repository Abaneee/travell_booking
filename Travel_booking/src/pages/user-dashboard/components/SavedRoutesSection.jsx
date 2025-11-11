import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const SavedRoutesSection = ({ savedRoutes, favoriteDestinations, onQuickBook, onRemoveRoute, onAddToFavorites }) => {
  const [activeTab, setActiveTab] = useState('routes');
  const [selectedRoute, setSelectedRoute] = useState(null);

  const tabs = [
    { id: 'routes', label: 'Saved Routes', icon: 'Route', count: savedRoutes?.length },
    { id: 'destinations', label: 'Favorite Destinations', icon: 'Heart', count: favoriteDestinations?.length }
  ];

  return (
    <div className="space-y-6">
      {/* Header with Tabs */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-card rounded-brand-lg p-6 border border-border"
      >
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
          <div>
            <h2 className="text-xl font-semibold mb-2 flex items-center">
              <Icon name="Bookmark" size={24} className="mr-3 text-primary" />
              Saved Routes & Destinations
            </h2>
            <p className="text-muted-foreground">Quick access to your frequently traveled routes</p>
          </div>
          <Button variant="outline" size="sm" iconName="Plus">
            Add New Route
          </Button>
        </div>

        {/* Tab Navigation */}
        <div className="flex space-x-1 bg-muted p-1 rounded-brand">
          {tabs?.map((tab) => (
            <button
              key={tab?.id}
              onClick={() => setActiveTab(tab?.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-brand text-sm font-medium transition-all duration-300 ${
                activeTab === tab?.id
                  ? 'bg-card text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Icon name={tab?.icon} size={16} />
              <span>{tab?.label}</span>
              <span className="bg-muted-foreground/20 text-xs px-2 py-0.5 rounded-full">
                {tab?.count}
              </span>
            </button>
          ))}
        </div>
      </motion.div>
      {/* Content */}
      <AnimatePresence mode="wait">
        {activeTab === 'routes' && (
          <motion.div
            key="routes"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="space-y-4"
          >
            {savedRoutes?.length > 0 ? (
              savedRoutes?.map((route, index) => (
                <motion.div
                  key={route?.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-card rounded-brand-lg border border-border p-6 hover:shadow-lg transition-all duration-300 group"
                >
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                    <div className="flex items-start space-x-4 mb-4 lg:mb-0">
                      <div className="w-16 h-16 bg-gradient-brand rounded-brand flex items-center justify-center">
                        <Icon name="MapPin" size={24} color="white" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="text-lg font-semibold text-foreground">{route?.name}</h3>
                          {route?.isFrequent && (
                            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-accent/10 text-accent">
                              <Icon name="TrendingUp" size={12} className="mr-1" />
                              Frequent
                            </span>
                          )}
                        </div>
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-2">
                          <div className="flex items-center space-x-2">
                            <Icon name="MapPin" size={14} />
                            <span>{route?.from}</span>
                          </div>
                          <Icon name="ArrowRight" size={14} />
                          <div className="flex items-center space-x-2">
                            <Icon name="MapPin" size={14} />
                            <span>{route?.to}</span>
                          </div>
                        </div>
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                          <div className="flex items-center space-x-2">
                            <Icon name="Clock" size={14} />
                            <span>{route?.duration}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Icon name="DollarSign" size={14} />
                            <span>From ${route?.priceFrom}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Icon name="Calendar" size={14} />
                            <span>Saved {route?.savedDate}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        iconName="Search"
                        onClick={() => setSelectedRoute(route)}
                      >
                        View Options
                      </Button>
                      <Button
                        variant="default"
                        size="sm"
                        iconName="Calendar"
                        onClick={() => onQuickBook(route)}
                      >
                        Quick Book
                      </Button>
                      <button
                        onClick={() => onRemoveRoute(route?.id)}
                        className="p-2 text-muted-foreground hover:text-error hover:bg-error/10 rounded-brand transition-colors duration-200"
                      >
                        <Icon name="Trash2" size={16} />
                      </button>
                    </div>
                  </div>

                  {/* Route Stats */}
                  <div className="mt-4 pt-4 border-t border-border">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-center">
                      <div>
                        <p className="text-2xl font-bold text-primary">{route?.timesBooked}</p>
                        <p className="text-xs text-muted-foreground">Times Booked</p>
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-accent">{route?.avgRating}</p>
                        <p className="text-xs text-muted-foreground">Avg Rating</p>
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-success">${route?.totalSpent}</p>
                        <p className="text-xs text-muted-foreground">Total Spent</p>
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-conversion">{route?.operators}</p>
                        <p className="text-xs text-muted-foreground">Operators</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))
            ) : (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-card rounded-brand-lg p-12 text-center border border-border"
              >
                <Icon name="Route" size={48} className="mx-auto text-muted-foreground mb-4" />
                <h3 className="text-lg font-medium text-foreground mb-2">No saved routes</h3>
                <p className="text-muted-foreground mb-6">Save your frequently traveled routes for quick booking</p>
                <Button variant="default" iconName="Plus">
                  Add Your First Route
                </Button>
              </motion.div>
            )}
          </motion.div>
        )}

        {activeTab === 'destinations' && (
          <motion.div
            key="destinations"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {favoriteDestinations?.length > 0 ? (
              favoriteDestinations?.map((destination, index) => (
                <motion.div
                  key={destination?.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-card rounded-brand-lg border border-border overflow-hidden hover:shadow-lg transition-all duration-300 group"
                >
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={destination?.image}
                      alt={destination?.imageAlt}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    <div className="absolute top-4 right-4">
                      <button
                        onClick={() => onAddToFavorites(destination?.id)}
                        className="p-2 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-colors duration-200"
                      >
                        <Icon name="Heart" size={16} className="fill-current" />
                      </button>
                    </div>
                    <div className="absolute bottom-4 left-4 text-white">
                      <h3 className="text-lg font-semibold mb-1">{destination?.name}</h3>
                      <p className="text-sm opacity-90">{destination?.location}</p>
                    </div>
                  </div>

                  <div className="p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                        <Icon name="MapPin" size={14} />
                        <span>{destination?.distance} away</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Icon name="Star" size={14} className="text-conversion fill-current" />
                        <span className="text-sm font-medium">{destination?.rating}</span>
                      </div>
                    </div>

                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                      {destination?.description}
                    </p>

                    <div className="flex items-center justify-between">
                      <div className="text-sm">
                        <span className="text-muted-foreground">From </span>
                        <span className="font-semibold text-primary">${destination?.priceFrom}</span>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        iconName="ArrowRight"
                        onClick={() => onQuickBook({ to: destination?.name })}
                      >
                        Book Now
                      </Button>
                    </div>

                    <div className="mt-3 pt-3 border-t border-border">
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span>{destination?.visitCount} visits</span>
                        <span>Last visited {destination?.lastVisit}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))
            ) : (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="col-span-full bg-card rounded-brand-lg p-12 text-center border border-border"
              >
                <Icon name="Heart" size={48} className="mx-auto text-muted-foreground mb-4" />
                <h3 className="text-lg font-medium text-foreground mb-2">No favorite destinations</h3>
                <p className="text-muted-foreground mb-6">Mark destinations as favorites for quick access</p>
                <Button variant="default" iconName="Plus">
                  Explore Destinations
                </Button>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
      {/* Route Details Modal */}
      <AnimatePresence>
        {selectedRoute && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
            onClick={() => setSelectedRoute(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-card rounded-brand-lg p-6 max-w-2xl w-full max-h-[80vh] overflow-y-auto"
              onClick={(e) => e?.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold">Route Options</h3>
                <button
                  onClick={() => setSelectedRoute(null)}
                  className="p-2 hover:bg-muted rounded-brand transition-colors duration-200"
                >
                  <Icon name="X" size={20} />
                </button>
              </div>

              <div className="space-y-4">
                <div className="bg-muted/50 rounded-brand p-4">
                  <h4 className="font-medium mb-2">{selectedRoute?.name}</h4>
                  <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                    <span>{selectedRoute?.from} → {selectedRoute?.to}</span>
                    <span>•</span>
                    <span>{selectedRoute?.duration}</span>
                  </div>
                </div>

                {selectedRoute?.availableOptions && selectedRoute?.availableOptions?.map((option, index) => (
                  <div key={index} className="border border-border rounded-brand p-4 hover:bg-muted/30 transition-colors duration-200">
                    <div className="flex items-center justify-between mb-2">
                      <h5 className="font-medium">{option?.operator}</h5>
                      <span className="text-lg font-bold text-primary">${option?.price}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm text-muted-foreground mb-3">
                      <div>Departure: {option?.departure}</div>
                      <div>Arrival: {option?.arrival}</div>
                      <div>Duration: {option?.duration}</div>
                      <div>Seats: {option?.availableSeats} available</div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Icon name="Star" size={14} className="text-conversion" />
                        <span className="text-sm">{option?.rating}</span>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          onQuickBook({ ...selectedRoute, selectedOption: option });
                          setSelectedRoute(null);
                        }}
                      >
                        Select
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SavedRoutesSection;