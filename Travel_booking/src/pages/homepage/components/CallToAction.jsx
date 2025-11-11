import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CallToAction = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: "MapPin",
      title: "Real-time Tracking",
      description: "Know exactly where your bus is at all times"
    },
    {
      icon: "Shield",
      title: "Secure Booking",
      description: "Safe and encrypted payment processing"
    },
    {
      icon: "Clock",
      title: "24/7 Support",
      description: "Round-the-clock customer assistance"
    },
    {
      icon: "Smartphone",
      title: "Mobile Optimized",
      description: "Perfect experience on any device"
    }
  ];

  const quickActions = [
    {
      title: "Book Your Journey",
      description: "Find and book the perfect bus for your trip",
      icon: "Calendar",
      action: () => navigate('/search-results'),
      color: "blue"
    },
    {
      title: "Track Live",
      description: "Monitor your bus in real-time",
      icon: "MapPin",
      action: () => navigate('/live-tracking-hub'),
      color: "green"
    },
    {
      title: "View Dashboard",
      description: "Manage your bookings and preferences",
      icon: "User",
      action: () => navigate('/user-dashboard'),
      color: "purple"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-900 via-blue-900 to-indigo-900 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-600/20 to-purple-600/20"></div>
        <motion.div
          className="absolute top-20 right-20 w-32 h-32 bg-blue-400/10 rounded-full"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-20 left-20 w-24 h-24 bg-purple-400/10 rounded-full"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.6, 0.3, 0.6],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Ready to Transform
            <span className="block bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Your Travel Experience?
            </span>
          </h2>
          <p className="text-xl md:text-2xl text-blue-100 max-w-4xl mx-auto mb-8">
            Join millions of passengers who trust TravelTracker Pro for transparent, reliable, and stress-free bus travel. Your journey starts here.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          {features?.map((feature, index) => (
            <motion.div
              key={feature?.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              className="glass rounded-2xl p-6 text-center border border-white/10"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name={feature?.icon} size={24} className="text-white" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{feature?.title}</h3>
              <p className="text-blue-200 text-sm">{feature?.description}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16"
        >
          {quickActions?.map((action, index) => (
            <motion.div
              key={action?.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02, y: -5 }}
              className="glass rounded-2xl p-8 text-center border border-white/10 cursor-pointer"
              onClick={action?.action}
            >
              <div className={`w-20 h-20 bg-gradient-to-br ${
                action?.color === 'blue' ? 'from-blue-500 to-blue-600' :
                action?.color === 'green'? 'from-green-500 to-green-600' : 'from-purple-500 to-purple-600'
              } rounded-full flex items-center justify-center mx-auto mb-6`}>
                <Icon name={action?.icon} size={28} className="text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{action?.title}</h3>
              <p className="text-blue-200 mb-6">{action?.description}</p>
              <Button
                variant="outline"
                size="sm"
                iconName="ArrowRight"
                iconPosition="right"
                className="border-white/30 text-white hover:bg-white hover:text-gray-900"
              >
                Get Started
              </Button>
            </motion.div>
          ))}
        </motion.div>

        {/* Main CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="glass rounded-3xl p-12 border border-white/10 max-w-4xl mx-auto">
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Start Your Journey Today
            </h3>
            <p className="text-xl text-blue-200 mb-8 max-w-2xl mx-auto">
              Experience the future of bus travel with real-time tracking, seamless booking, and unmatched reliability.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                variant="default"
                size="lg"
                onClick={() => navigate('/search-results')}
                iconName="Search"
                iconPosition="left"
                className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white border-0 px-8 py-4 text-lg"
              >
                Book Your First Trip
              </Button>
              
              <Button
                variant="outline"
                size="lg"
                onClick={() => navigate('/live-tracking-hub')}
                iconName="MapPin"
                iconPosition="left"
                className="border-2 border-white/30 text-white hover:bg-white hover:text-gray-900 px-8 py-4 text-lg"
              >
                Try Live Tracking
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap justify-center items-center gap-8 mt-12 pt-8 border-t border-white/10">
              <div className="flex items-center space-x-2 text-blue-200">
                <Icon name="Shield" size={16} />
                <span className="text-sm">SSL Secured</span>
              </div>
              <div className="flex items-center space-x-2 text-blue-200">
                <Icon name="Users" size={16} />
                <span className="text-sm">2M+ Happy Passengers</span>
              </div>
              <div className="flex items-center space-x-2 text-blue-200">
                <Icon name="Star" size={16} />
                <span className="text-sm">4.8/5 Rating</span>
              </div>
              <div className="flex items-center space-x-2 text-blue-200">
                <Icon name="Clock" size={16} />
                <span className="text-sm">24/7 Support</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CallToAction;