import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const NotificationCenter = ({ notifications, onMarkAsRead, onClearAll }) => {
  const [filter, setFilter] = useState('all');

  const filterOptions = [
    { id: 'all', label: 'All', icon: 'Bell' },
    { id: 'alerts', label: 'Alerts', icon: 'AlertTriangle' },
    { id: 'updates', label: 'Updates', icon: 'Info' },
    { id: 'delays', label: 'Delays', icon: 'Clock' }
  ];

  const filteredNotifications = notifications?.filter(notification => {
    if (filter === 'all') return true;
    return notification?.type === filter;
  });

  const unreadCount = notifications?.filter(n => !n?.read)?.length;

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'alerts': return 'AlertTriangle';
      case 'updates': return 'Info';
      case 'delays': return 'Clock';
      case 'arrival': return 'MapPin';
      case 'departure': return 'Play';
      default: return 'Bell';
    }
  };

  const getNotificationColor = (type, priority) => {
    if (priority === 'high') return 'text-error bg-error/10 border-error/20';
    
    switch (type) {
      case 'alerts': return 'text-warning bg-warning/10 border-warning/20';
      case 'updates': return 'text-primary bg-primary/10 border-primary/20';
      case 'delays': return 'text-warning bg-warning/10 border-warning/20';
      case 'arrival': return 'text-success bg-success/10 border-success/20';
      case 'departure': return 'text-primary bg-primary/10 border-primary/20';
      default: return 'text-muted-foreground bg-muted/10 border-border';
    }
  };

  const formatTime = (timestamp) => {
    const now = new Date();
    const time = new Date(timestamp);
    const diffInMinutes = Math.floor((now - time) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return time?.toLocaleDateString();
  };

  return (
    <div className="h-full bg-card border border-border rounded-brand-lg flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <h3 className="text-lg font-semibold text-foreground">Notifications</h3>
            {unreadCount > 0 && (
              <div className="w-6 h-6 bg-error text-error-foreground rounded-full flex items-center justify-center text-xs font-medium">
                {unreadCount}
              </div>
            )}
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={onClearAll}
            iconName="X"
            iconPosition="left"
          >
            Clear All
          </Button>
        </div>

        {/* Filter Tabs */}
        <div className="flex space-x-1 bg-muted p-1 rounded-brand">
          {filterOptions?.map((option) => (
            <button
              key={option?.id}
              onClick={() => setFilter(option?.id)}
              className={`flex items-center space-x-2 px-3 py-1.5 rounded text-sm font-medium transition-all duration-200 ${
                filter === option?.id
                  ? 'bg-background text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Icon name={option?.icon} size={14} />
              <span>{option?.label}</span>
            </button>
          ))}
        </div>
      </div>
      {/* Notifications List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        <AnimatePresence>
          {filteredNotifications?.map((notification, index) => (
            <motion.div
              key={notification?.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => onMarkAsRead(notification?.id)}
              className={`p-4 border rounded-brand cursor-pointer transition-all duration-200 hover:shadow-md ${
                notification?.read
                  ? 'border-border bg-background opacity-75' :'border-primary/20 bg-primary/5 shadow-sm'
              }`}
            >
              <div className="flex items-start space-x-3">
                {/* Notification Icon */}
                <div className={`w-10 h-10 rounded-full border flex items-center justify-center flex-shrink-0 ${getNotificationColor(notification?.type, notification?.priority)}`}>
                  <Icon name={getNotificationIcon(notification?.type)} size={16} />
                </div>

                {/* Notification Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-1">
                    <h4 className={`font-medium ${notification?.read ? 'text-muted-foreground' : 'text-foreground'}`}>
                      {notification?.title}
                    </h4>
                    <div className="flex items-center space-x-2 flex-shrink-0 ml-2">
                      {notification?.priority === 'high' && (
                        <div className="w-2 h-2 bg-error rounded-full animate-pulse"></div>
                      )}
                      <span className="text-xs text-muted-foreground">
                        {formatTime(notification?.timestamp)}
                      </span>
                    </div>
                  </div>

                  <p className={`text-sm mb-2 ${notification?.read ? 'text-muted-foreground' : 'text-foreground'}`}>
                    {notification?.message}
                  </p>

                  {/* Bus/Route Info */}
                  {notification?.busInfo && (
                    <div className="flex items-center space-x-4 text-xs text-muted-foreground mb-2">
                      <div className="flex items-center space-x-1">
                        <Icon name="Bus" size={12} />
                        <span>{notification?.busInfo?.busNumber}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Icon name="Route" size={12} />
                        <span>{notification?.busInfo?.route}</span>
                      </div>
                    </div>
                  )}

                  {/* Action Buttons */}
                  {notification?.actions && notification?.actions?.length > 0 && (
                    <div className="flex space-x-2 mt-3">
                      {notification?.actions?.map((action, idx) => (
                        <Button
                          key={idx}
                          variant={action?.primary ? "default" : "outline"}
                          size="xs"
                          onClick={(e) => {
                            e?.stopPropagation();
                            action?.onClick();
                          }}
                        >
                          {action?.label}
                        </Button>
                      ))}
                    </div>
                  )}

                  {/* Location Info */}
                  {notification?.location && (
                    <div className="mt-2 p-2 bg-muted/50 rounded text-xs">
                      <div className="flex items-center space-x-1 text-muted-foreground">
                        <Icon name="MapPin" size={12} />
                        <span>{notification?.location}</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Unread Indicator */}
                {!notification?.read && (
                  <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0 mt-2"></div>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {filteredNotifications?.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            <Icon name="Bell" size={48} className="mx-auto mb-4 opacity-50" />
            <p>No notifications found</p>
            <p className="text-sm mt-1">You're all caught up!</p>
          </div>
        )}
      </div>
      {/* Quick Actions */}
      <div className="p-4 border-t border-border">
        <div className="grid grid-cols-2 gap-2">
          <Button
            variant="outline"
            size="sm"
            iconName="Settings"
            iconPosition="left"
            fullWidth
          >
            Settings
          </Button>
          <Button
            variant="outline"
            size="sm"
            iconName="Volume2"
            iconPosition="left"
            fullWidth
          >
            Sound
          </Button>
        </div>
      </div>
    </div>
  );
};

export default NotificationCenter;