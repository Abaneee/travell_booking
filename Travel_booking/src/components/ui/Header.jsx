import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const navigationItems = [
    { path: '/homepage', label: 'Home', icon: 'Home' },
    { path: '/search-results', label: 'Search', icon: 'Search' },
    { path: '/live-tracking-hub', label: 'Live Tracking', icon: 'MapPin' },
    { path: '/booking-flow', label: 'Book Now', icon: 'Calendar' },
    { path: '/user-dashboard', label: 'Dashboard', icon: 'User' }
  ];

  const secondaryItems = [
    { path: '/fleet-catalog', label: 'Fleet Catalog', icon: 'Truck' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigation = (path) => {
    navigate(path);
    setIsMobileMenuOpen(false);
  };

  const isActivePath = (path) => {
    return location?.pathname === path;
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-card/95 backdrop-blur-brand border-b border-border shadow-md' 
          : 'bg-card/80 backdrop-blur-brand'
      }`}
    >
      <div className="flex items-center justify-between h-16 px-6 lg:px-8">
        {/* Logo */}
        <div 
          className="flex items-center cursor-pointer group"
          onClick={() => handleNavigation('/homepage')}
        >
          <div className="flex items-center space-x-3">
            <div className="relative">
              <div className="w-10 h-10 bg-gradient-brand rounded-brand flex items-center justify-center shadow-md group-hover:shadow-lg transition-all duration-300">
                <Icon 
                  name="MapPin" 
                  size={20} 
                  color="white" 
                  className="group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-accent rounded-full animate-pulse"></div>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">
                TravelTracker
              </h1>
              <p className="text-xs font-mono text-muted-foreground -mt-1">
                Pro
              </p>
            </div>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-1">
          {navigationItems?.map((item) => (
            <button
              key={item?.path}
              onClick={() => handleNavigation(item?.path)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-brand text-sm font-medium transition-all duration-300 ${
                isActivePath(item?.path)
                  ? 'bg-primary text-primary-foreground shadow-md'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted'
              }`}
            >
              <Icon 
                name={item?.icon} 
                size={16} 
                className={isActivePath(item?.path) ? 'text-primary-foreground' : 'text-current'}
              />
              <span>{item?.label}</span>
            </button>
          ))}
          
          {/* More Menu */}
          <div className="relative group">
            <button className="flex items-center space-x-2 px-4 py-2 rounded-brand text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-all duration-300">
              <Icon name="MoreHorizontal" size={16} />
              <span>More</span>
            </button>
            
            {/* Dropdown */}
            <div className="absolute right-0 top-full mt-2 w-48 bg-card border border-border rounded-brand-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
              {secondaryItems?.map((item) => (
                <button
                  key={item?.path}
                  onClick={() => handleNavigation(item?.path)}
                  className={`flex items-center space-x-3 w-full px-4 py-3 text-sm text-left transition-colors duration-200 first:rounded-t-brand-lg last:rounded-b-brand-lg ${
                    isActivePath(item?.path)
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                  }`}
                >
                  <Icon name={item?.icon} size={16} />
                  <span>{item?.label}</span>
                </button>
              ))}
            </div>
          </div>
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center space-x-3">
          {/* Live Status Indicator */}
          <div className="hidden md:flex items-center space-x-2 px-3 py-1.5 bg-success/10 text-success rounded-full text-xs font-medium">
            <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
            <span>Live Tracking</span>
          </div>

          {/* Emergency Button */}
          <Button
            variant="outline"
            size="sm"
            iconName="Phone"
            iconPosition="left"
            className="hidden sm:flex"
          >
            Emergency
          </Button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 rounded-brand text-muted-foreground hover:text-foreground hover:bg-muted transition-colors duration-200"
          >
            <Icon 
              name={isMobileMenuOpen ? "X" : "Menu"} 
              size={20} 
            />
          </button>
        </div>
      </div>
      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-card border-t border-border shadow-lg">
          <nav className="px-6 py-4 space-y-2">
            {[...navigationItems, ...secondaryItems]?.map((item) => (
              <button
                key={item?.path}
                onClick={() => handleNavigation(item?.path)}
                className={`flex items-center space-x-3 w-full px-4 py-3 rounded-brand text-left transition-all duration-200 ${
                  isActivePath(item?.path)
                    ? 'bg-primary text-primary-foreground shadow-md'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                }`}
              >
                <Icon 
                  name={item?.icon} 
                  size={18} 
                  className={isActivePath(item?.path) ? 'text-primary-foreground' : 'text-current'}
                />
                <span className="font-medium">{item?.label}</span>
              </button>
            ))}
            
            {/* Mobile Action Buttons */}
            <div className="pt-4 mt-4 border-t border-border space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2 text-success text-sm font-medium">
                  <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
                  <span>Live Tracking Active</span>
                </div>
              </div>
              
              <Button
                variant="outline"
                size="sm"
                iconName="Phone"
                iconPosition="left"
                fullWidth
              >
                Emergency Contact
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;