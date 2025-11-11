import React from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';

import Button from '../../../components/ui/Button';

const OverviewSection = ({ upcomingTrips, recentActivity, onQuickAction }) => {
  const quickActions = [
    { id: 'book', label: 'Book Trip', icon: 'Plus', color: 'bg-primary', action: () => onQuickAction('book') },
    { id: 'track', label: 'Track Live', icon: 'MapPin', color: 'bg-accent', action: () => onQuickAction('track') },
    { id: 'support', label: 'Get Help', icon: 'MessageCircle', color: 'bg-secondary', action: () => onQuickAction('support') },
    { id: 'rewards', label: 'My Rewards', icon: 'Gift', color: 'bg-conversion', action: () => onQuickAction('rewards') }
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-brand rounded-brand-lg p-6 text-white relative overflow-hidden"
      >
        <div className="relative z-10">
          <h1 className="text-2xl font-bold mb-2">Welcome back, Sarah!</h1>
          <p className="text-white/90 mb-4">Ready for your next adventure? Track your journeys and manage your travel preferences.</p>
          <div className="flex items-center space-x-4 text-sm">
            <div className="flex items-center space-x-2">
              <Icon name="MapPin" size={16} />
              <span>12 trips completed</span>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="Star" size={16} />
              <span>Gold Member</span>
            </div>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-8 translate-x-8"></div>
        <div className="absolute bottom-0 right-0 w-20 h-20 bg-white/5 rounded-full translate-y-4 translate-x-4"></div>
      </motion.div>
      {/* Quick Actions */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-card rounded-brand-lg p-6 border border-border"
      >
        <h2 className="text-lg font-semibold mb-4 flex items-center">
          <Icon name="Zap" size={20} className="mr-2 text-primary" />
          Quick Actions
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions?.map((action, index) => (
            <motion.button
              key={action?.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 + index * 0.05 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={action?.action}
              className="flex flex-col items-center p-4 rounded-brand border border-border hover:border-primary/50 transition-all duration-300 group"
            >
              <div className={`w-12 h-12 ${action?.color} rounded-brand flex items-center justify-center mb-3 group-hover:shadow-lg transition-all duration-300`}>
                <Icon name={action?.icon} size={20} color="white" />
              </div>
              <span className="text-sm font-medium text-foreground group-hover:text-primary transition-colors duration-300">
                {action?.label}
              </span>
            </motion.button>
          ))}
        </div>
      </motion.div>
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Upcoming Trips */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-card rounded-brand-lg p-6 border border-border"
        >
          <h2 className="text-lg font-semibold mb-4 flex items-center">
            <Icon name="Calendar" size={20} className="mr-2 text-primary" />
            Upcoming Trips
          </h2>
          <div className="space-y-4">
            {upcomingTrips?.length > 0 ? (
              upcomingTrips?.map((trip) => (
                <motion.div 
                  key={trip?.id}
                  whileHover={{ scale: 1.02 }}
                  className="flex items-center space-x-4 p-4 bg-muted/50 rounded-brand hover:bg-muted transition-colors duration-300"
                >
                  <div className="w-12 h-12 bg-primary/10 rounded-brand flex items-center justify-center">
                    <Icon name="Bus" size={20} className="text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-medium text-foreground">{trip?.route}</h3>
                    <p className="text-sm text-muted-foreground">{trip?.date} • {trip?.time}</p>
                    <p className="text-xs text-muted-foreground">Seat {trip?.seat} • {trip?.operator}</p>
                  </div>
                  <div className="text-right">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                      trip?.status === 'confirmed' ? 'bg-success/10 text-success' :
                      trip?.status === 'pending'? 'bg-warning/10 text-warning' : 'bg-muted text-muted-foreground'
                    }`}>
                      {trip?.status}
                    </span>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="text-center py-8">
                <Icon name="Calendar" size={48} className="mx-auto text-muted-foreground mb-4" />
                <p className="text-muted-foreground mb-4">No upcoming trips</p>
                <Button variant="outline" size="sm" onClick={() => onQuickAction('book')}>
                  Book Your First Trip
                </Button>
              </div>
            )}
          </div>
        </motion.div>

        {/* Recent Activity */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-card rounded-brand-lg p-6 border border-border"
        >
          <h2 className="text-lg font-semibold mb-4 flex items-center">
            <Icon name="Activity" size={20} className="mr-2 text-primary" />
            Recent Activity
          </h2>
          <div className="space-y-4">
            {recentActivity?.map((activity, index) => (
              <motion.div 
                key={activity?.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                className="flex items-start space-x-3"
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  activity?.type === 'booking' ? 'bg-success/10' :
                  activity?.type === 'payment' ? 'bg-primary/10' :
                  activity?.type === 'review'? 'bg-conversion/10' : 'bg-muted'
                }`}>
                  <Icon 
                    name={
                      activity?.type === 'booking' ? 'CheckCircle' :
                      activity?.type === 'payment' ? 'CreditCard' :
                      activity?.type === 'review'? 'Star' : 'Info'
                    } 
                    size={14} 
                    className={
                      activity?.type === 'booking' ? 'text-success' :
                      activity?.type === 'payment' ? 'text-primary' :
                      activity?.type === 'review'? 'text-conversion' : 'text-muted-foreground'
                    }
                  />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">{activity?.title}</p>
                  <p className="text-xs text-muted-foreground">{activity?.description}</p>
                  <p className="text-xs text-muted-foreground mt-1">{activity?.timestamp}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default OverviewSection;