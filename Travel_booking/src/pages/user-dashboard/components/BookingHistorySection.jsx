import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from '../../../components/AppIcon';

import Button from '../../../components/ui/Button';

const BookingHistorySection = ({ bookingHistory, onRebook, onViewReceipt }) => {
  const [selectedTrip, setSelectedTrip] = useState(null);
  const [filterStatus, setFilterStatus] = useState('all');

  const statusFilters = [
    { value: 'all', label: 'All Trips', count: bookingHistory?.length },
    { value: 'completed', label: 'Completed', count: bookingHistory?.filter(b => b?.status === 'completed')?.length },
    { value: 'cancelled', label: 'Cancelled', count: bookingHistory?.filter(b => b?.status === 'cancelled')?.length },
    { value: 'refunded', label: 'Refunded', count: bookingHistory?.filter(b => b?.status === 'refunded')?.length }
  ];

  const filteredBookings = filterStatus === 'all' 
    ? bookingHistory 
    : bookingHistory?.filter(booking => booking?.status === filterStatus);

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'bg-success/10 text-success';
      case 'cancelled': return 'bg-error/10 text-error';
      case 'refunded': return 'bg-warning/10 text-warning';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header with Filters */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-card rounded-brand-lg p-6 border border-border"
      >
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
          <div>
            <h2 className="text-xl font-semibold mb-2 flex items-center">
              <Icon name="History" size={24} className="mr-3 text-primary" />
              Booking History
            </h2>
            <p className="text-muted-foreground">Track all your past and current bookings</p>
          </div>
          <div className="mt-4 lg:mt-0">
            <Button variant="outline" size="sm" iconName="Download">
              Export History
            </Button>
          </div>
        </div>

        {/* Status Filters */}
        <div className="flex flex-wrap gap-2">
          {statusFilters?.map((filter) => (
            <button
              key={filter?.value}
              onClick={() => setFilterStatus(filter?.value)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                filterStatus === filter?.value
                  ? 'bg-primary text-primary-foreground shadow-md'
                  : 'bg-muted text-muted-foreground hover:bg-muted/80'
              }`}
            >
              {filter?.label} ({filter?.count})
            </button>
          ))}
        </div>
      </motion.div>
      {/* Booking List */}
      <div className="space-y-4">
        <AnimatePresence>
          {filteredBookings?.map((booking, index) => (
            <motion.div
              key={booking?.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ delay: index * 0.1 }}
              className="bg-card rounded-brand-lg border border-border overflow-hidden hover:shadow-lg transition-all duration-300"
            >
              <div className="p-6">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                  <div className="flex items-start space-x-4 mb-4 lg:mb-0">
                    <div className="w-16 h-16 bg-primary/10 rounded-brand flex items-center justify-center">
                      <Icon name="Bus" size={24} className="text-primary" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="text-lg font-semibold text-foreground">{booking?.route}</h3>
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(booking?.status)}`}>
                          {booking?.status}
                        </span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 text-sm text-muted-foreground">
                        <div className="flex items-center space-x-2">
                          <Icon name="Calendar" size={14} />
                          <span>{booking?.date}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Icon name="Clock" size={14} />
                          <span>{booking?.time}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Icon name="MapPin" size={14} />
                          <span>Seat {booking?.seat}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Icon name="DollarSign" size={14} />
                          <span>${booking?.amount}</span>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground mt-2">
                        Booking ID: {booking?.bookingId} • {booking?.operator}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      iconName="Eye"
                      onClick={() => setSelectedTrip(booking)}
                    >
                      View Details
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      iconName="Receipt"
                      onClick={() => onViewReceipt(booking?.id)}
                    >
                      Receipt
                    </Button>
                    {booking?.status === 'completed' && (
                      <Button
                        variant="default"
                        size="sm"
                        iconName="Repeat"
                        onClick={() => onRebook(booking)}
                      >
                        Rebook
                      </Button>
                    )}
                  </div>
                </div>

                {/* Trip Timeline */}
                {booking?.timeline && (
                  <div className="mt-6 pt-6 border-t border-border">
                    <h4 className="text-sm font-medium text-foreground mb-4">Trip Timeline</h4>
                    <div className="flex items-center space-x-4 overflow-x-auto pb-2">
                      {booking?.timeline?.map((event, eventIndex) => (
                        <div key={eventIndex} className="flex items-center space-x-2 min-w-max">
                          <div className={`w-3 h-3 rounded-full ${
                            event?.completed ? 'bg-success' : 'bg-muted'
                          }`}></div>
                          <div className="text-xs">
                            <p className={`font-medium ${event?.completed ? 'text-foreground' : 'text-muted-foreground'}`}>
                              {event?.title}
                            </p>
                            <p className="text-muted-foreground">{event?.time}</p>
                          </div>
                          {eventIndex < booking?.timeline?.length - 1 && (
                            <div className="w-8 h-px bg-border"></div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {filteredBookings?.length === 0 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-card rounded-brand-lg p-12 text-center border border-border"
          >
            <Icon name="Search" size={48} className="mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium text-foreground mb-2">No bookings found</h3>
            <p className="text-muted-foreground mb-6">
              {filterStatus === 'all' ? "You haven't made any bookings yet." 
                : `No ${filterStatus} bookings found.`}
            </p>
            <Button variant="default" onClick={() => setFilterStatus('all')}>
              {filterStatus === 'all' ? 'Book Your First Trip' : 'View All Bookings'}
            </Button>
          </motion.div>
        )}
      </div>
      {/* Trip Details Modal */}
      <AnimatePresence>
        {selectedTrip && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
            onClick={() => setSelectedTrip(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-card rounded-brand-lg p-6 max-w-2xl w-full max-h-[80vh] overflow-y-auto"
              onClick={(e) => e?.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold">Trip Details</h3>
                <button
                  onClick={() => setSelectedTrip(null)}
                  className="p-2 hover:bg-muted rounded-brand transition-colors duration-200"
                >
                  <Icon name="X" size={20} />
                </button>
              </div>

              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-medium mb-3">Journey Information</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Route:</span>
                        <span className="font-medium">{selectedTrip?.route}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Date:</span>
                        <span>{selectedTrip?.date}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Time:</span>
                        <span>{selectedTrip?.time}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Seat:</span>
                        <span>{selectedTrip?.seat}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Operator:</span>
                        <span>{selectedTrip?.operator}</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium mb-3">Booking Information</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Booking ID:</span>
                        <span className="font-mono">{selectedTrip?.bookingId}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Amount:</span>
                        <span className="font-medium">${selectedTrip?.amount}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Payment:</span>
                        <span>{selectedTrip?.paymentMethod}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Status:</span>
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(selectedTrip?.status)}`}>
                          {selectedTrip?.status}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {selectedTrip?.passengers && (
                  <div>
                    <h4 className="font-medium mb-3">Passenger Details</h4>
                    <div className="space-y-2">
                      {selectedTrip?.passengers?.map((passenger, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-brand">
                          <div>
                            <p className="font-medium">{passenger?.name}</p>
                            <p className="text-sm text-muted-foreground">{passenger?.age} years • {passenger?.gender}</p>
                          </div>
                          <span className="text-sm text-muted-foreground">Seat {passenger?.seat}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-border">
                  <Button
                    variant="outline"
                    fullWidth
                    iconName="Receipt"
                    onClick={() => onViewReceipt(selectedTrip?.id)}
                  >
                    Download Receipt
                  </Button>
                  {selectedTrip?.status === 'completed' && (
                    <Button
                      variant="default"
                      fullWidth
                      iconName="Repeat"
                      onClick={() => {
                        onRebook(selectedTrip);
                        setSelectedTrip(null);
                      }}
                    >
                      Book Again
                    </Button>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default BookingHistorySection;