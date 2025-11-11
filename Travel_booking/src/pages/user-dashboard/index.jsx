import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';


// Import all components
import OverviewSection from './components/OverviewSection';
import BookingHistorySection from './components/BookingHistorySection';
import SavedRoutesSection from './components/SavedRoutesSection';
import PaymentMethodsSection from './components/PaymentMethodsSection';
import NotificationPreferencesSection from './components/NotificationPreferencesSection';
import ProfileSettingsSection from './components/ProfileSettingsSection';
import LoyaltyProgramSection from './components/LoyaltyProgramSection';

const UserDashboard = () => {
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState('overview');
  const [isLoading, setIsLoading] = useState(true);

  // Mock user data
  const userData = {
    profile: {
      name: "Sarah Johnson",
      email: "sarah.johnson@email.com",
      phone: "+1 (555) 123-4567",
      avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_11b715d60-1762273834012.png",
      avatarAlt: "Professional headshot of woman with shoulder-length brown hair wearing navy blazer",
      memberSince: "March 2022",
      dateOfBirth: "1990-05-15",
      address: "123 Main Street, San Francisco, CA 94102",
      language: "en",
      timezone: "UTC-8",
      seatPreference: "window",
      emergencyContact: "John Johnson - (555) 987-6543",
      autoSelectSeat: true,
      savePaymentMethod: true,
      enableQuickBook: false,
      twoFactorEnabled: false,
      accessibility: {
        wheelchairAccess: false,
        hearingAssistance: false,
        visualAssistance: true,
        mobilityAssistance: false
      },
      privacy: {
        shareData: true,
        marketingEmails: false,
        thirdPartySharing: false,
        locationTracking: true
      },
      accessibilityNotes: ""
    },
    upcomingTrips: [
    {
      id: 1,
      route: "San Francisco → Los Angeles",
      date: "Nov 15, 2025",
      time: "9:30 AM",
      seat: "12A",
      operator: "Pacific Express",
      status: "confirmed"
    },
    {
      id: 2,
      route: "Los Angeles → San Diego",
      date: "Nov 22, 2025",
      time: "2:15 PM",
      seat: "8B",
      operator: "Coast Cruiser",
      status: "pending"
    }],

    recentActivity: [
    {
      id: 1,
      type: "booking",
      title: "Booking Confirmed",
      description: "San Francisco to Los Angeles trip booked successfully",
      timestamp: "2 hours ago"
    },
    {
      id: 2,
      type: "payment",
      title: "Payment Processed",
      description: "Payment of $45.00 processed for booking #TT2025001",
      timestamp: "2 hours ago"
    },
    {
      id: 3,
      type: "review",
      title: "Review Submitted",
      description: "5-star review submitted for Pacific Express",
      timestamp: "1 day ago"
    }],

    bookingHistory: [
    {
      id: "TT2025001",
      route: "San Francisco → Los Angeles",
      date: "Nov 15, 2025",
      time: "9:30 AM - 4:45 PM",
      seat: "12A",
      operator: "Pacific Express",
      amount: "45.00",
      status: "completed",
      bookingId: "TT2025001",
      paymentMethod: "Visa ****1234",
      timeline: [
      { title: "Booking Confirmed", time: "Nov 10, 9:15 AM", completed: true },
      { title: "Departed", time: "Nov 15, 9:30 AM", completed: true },
      { title: "Arrived", time: "Nov 15, 4:45 PM", completed: true }],

      passengers: [
      { name: "Sarah Johnson", age: 33, gender: "Female", seat: "12A" }]

    },
    {
      id: "TT2024089",
      route: "Los Angeles → San Francisco",
      date: "Oct 28, 2025",
      time: "7:00 AM - 12:30 PM",
      seat: "15B",
      operator: "Golden Gate Express",
      amount: "42.50",
      status: "completed",
      bookingId: "TT2024089",
      paymentMethod: "Mastercard ****5678",
      timeline: [
      { title: "Booking Confirmed", time: "Oct 25, 2:30 PM", completed: true },
      { title: "Departed", time: "Oct 28, 7:00 AM", completed: true },
      { title: "Arrived", time: "Oct 28, 12:30 PM", completed: true }]

    },
    {
      id: "TT2024067",
      route: "San Francisco → Sacramento",
      date: "Sep 12, 2025",
      time: "11:15 AM - 2:45 PM",
      seat: "8A",
      operator: "Capital Connect",
      amount: "28.00",
      status: "cancelled",
      bookingId: "TT2024067",
      paymentMethod: "PayPal",
      timeline: [
      { title: "Booking Confirmed", time: "Sep 10, 4:20 PM", completed: true },
      { title: "Cancelled", time: "Sep 11, 10:30 AM", completed: true }]

    }],

    savedRoutes: [
    {
      id: 1,
      name: "Work Commute",
      from: "San Francisco",
      to: "San Jose",
      duration: "1h 45m",
      priceFrom: "25",
      savedDate: "Oct 15, 2025",
      timesBooked: 12,
      avgRating: "4.8",
      totalSpent: "340",
      operators: "3",
      isFrequent: true,
      availableOptions: [
      {
        operator: "Bay Area Express",
        price: "28.50",
        departure: "8:00 AM",
        arrival: "9:45 AM",
        duration: "1h 45m",
        availableSeats: 15,
        rating: "4.9"
      },
      {
        operator: "Silicon Valley Shuttle",
        price: "25.00",
        departure: "8:30 AM",
        arrival: "10:15 AM",
        duration: "1h 45m",
        availableSeats: 8,
        rating: "4.7"
      }]

    },
    {
      id: 2,
      name: "Weekend Getaway",
      from: "San Francisco",
      to: "Napa Valley",
      duration: "2h 15m",
      priceFrom: "35",
      savedDate: "Sep 22, 2025",
      timesBooked: 4,
      avgRating: "4.9",
      totalSpent: "156",
      operators: "2",
      isFrequent: false
    }],

    favoriteDestinations: [
    {
      id: 1,
      name: "Los Angeles",
      location: "California",
      image: "https://images.unsplash.com/photo-1649080832349-06b15253c27c",
      imageAlt: "Aerial view of Los Angeles downtown skyline with palm trees and mountains in background",
      distance: "380 miles",
      rating: "4.8",
      description: "The entertainment capital with beautiful beaches, world-class dining, and endless attractions.",
      priceFrom: "45",
      visitCount: 8,
      lastVisit: "Oct 28, 2025"
    },
    {
      id: 2,
      name: "San Diego",
      location: "California",
      image: "https://images.unsplash.com/photo-1695932427346-0674d148e61e",
      imageAlt: "San Diego harbor with boats and city skyline reflecting in calm blue water",
      distance: "500 miles",
      rating: "4.9",
      description: "Perfect weather year-round, stunning beaches, and vibrant cultural scene.",
      priceFrom: "52",
      visitCount: 3,
      lastVisit: "Aug 15, 2025"
    },
    {
      id: 3,
      name: "Sacramento",
      location: "California",
      image: "https://images.unsplash.com/photo-1720986315797-4fc9662ac04e",
      imageAlt: "Sacramento State Capitol building with golden dome surrounded by green trees and gardens",
      distance: "90 miles",
      rating: "4.6",
      description: "California's capital city with rich history, great food scene, and beautiful parks.",
      priceFrom: "28",
      visitCount: 6,
      lastVisit: "Sep 30, 2025"
    }],

    paymentMethods: [
    {
      id: 1,
      type: "Visa",
      lastFour: "1234",
      cardholderName: "Sarah Johnson",
      expiryDate: "12/26",
      isDefault: true,
      addedDate: "Mar 2022"
    },
    {
      id: 2,
      type: "Mastercard",
      lastFour: "5678",
      cardholderName: "Sarah Johnson",
      expiryDate: "08/27",
      isDefault: false,
      addedDate: "Jun 2023"
    },
    {
      id: 3,
      type: "PayPal",
      lastFour: "****",
      cardholderName: "sarah.johnson@email.com",
      expiryDate: "N/A",
      isDefault: false,
      addedDate: "Jan 2024"
    }],

    billingHistory: [
    {
      id: 1,
      description: "San Francisco to Los Angeles",
      amount: "45.00",
      date: "Nov 10, 2025",
      status: "completed",
      paymentMethod: "Visa ****1234",
      transactionId: "TXN789012345",
      type: "Booking Payment"
    },
    {
      id: 2,
      description: "Los Angeles to San Francisco",
      amount: "42.50",
      date: "Oct 25, 2025",
      status: "completed",
      paymentMethod: "Mastercard ****5678",
      transactionId: "TXN789012344",
      type: "Booking Payment"
    },
    {
      id: 3,
      description: "Refund - San Francisco to Sacramento",
      amount: "28.00",
      date: "Sep 11, 2025",
      status: "completed",
      paymentMethod: "PayPal",
      transactionId: "TXN789012343",
      type: "Refund"
    }],

    notificationPreferences: {
      deliveryMethods: {
        email: true,
        sms: true,
        push: true,
        inApp: true
      },
      booking: {
        bookingConfirmation: true,
        bookingReminders: true,
        bookingChanges: true,
        bookingCancellation: true
      },
      tracking: {
        departureAlerts: true,
        arrivalAlerts: true,
        delayAlerts: true,
        locationUpdates: false
      },
      promotional: {
        specialOffers: false,
        routeRecommendations: true,
        loyaltyUpdates: true,
        newsletter: false
      },
      account: {
        securityAlerts: true,
        paymentUpdates: true,
        profileChanges: true,
        accountActivity: false
      }
    },
    loyaltyData: {
      currentTier: "Gold",
      nextTier: "Platinum",
      totalPoints: 12450,
      availablePoints: 8750,
      currentTierPoints: 2450,
      nextTierRequirement: 5000,
      memberSince: "March 2022",
      totalTrips: 28,
      totalSpent: 1240,
      rewardsRedeemed: 6,
      recentActivity: [
      {
        type: "earned",
        description: "Trip to Los Angeles",
        points: 45,
        date: "Nov 10, 2025"
      },
      {
        type: "redeemed",
        description: "Free seat selection",
        points: 100,
        date: "Nov 8, 2025"
      },
      {
        type: "earned",
        description: "Bonus points promotion",
        points: 200,
        date: "Nov 1, 2025"
      }],

      pointsHistory: [
      {
        type: "earned",
        description: "San Francisco to Los Angeles booking",
        points: 45,
        date: "Nov 10, 2025",
        reference: "TT2025001",
        balance: 8750
      },
      {
        type: "redeemed",
        description: "Premium seat upgrade",
        points: 150,
        date: "Nov 8, 2025",
        reference: "RWD001",
        balance: 8705
      },
      {
        type: "earned",
        description: "Monthly bonus points",
        points: 200,
        date: "Nov 1, 2025",
        reference: "BONUS11",
        balance: 8855
      }]

    },
    rewards: [
    {
      id: 1,
      title: "Free Seat Selection",
      description: "Choose your preferred seat at no extra cost for your next booking",
      points: 100,
      category: "Booking",
      expiryDate: "Dec 31, 2025",
      image: "https://images.unsplash.com/photo-1592475221871-a2636a730176",
      imageAlt: "Comfortable bus interior with blue leather seats arranged in rows"
    },
    {
      id: 2,
      title: "$10 Travel Credit",
      description: "Apply $10 credit towards your next booking on any route",
      points: 500,
      category: "Credit",
      expiryDate: "Jan 31, 2026",
      image: "https://images.unsplash.com/photo-1719647350314-b344c8a78182",
      imageAlt: "Stack of dollar bills and coins representing travel credit reward"
    },
    {
      id: 3,
      title: "Priority Boarding",
      description: "Board first and get settled before other passengers",
      points: 200,
      category: "Service",
      expiryDate: "Dec 15, 2025",
      image: "https://images.unsplash.com/photo-1728668524244-fd3b1425a953",
      imageAlt: "Bus boarding area with passengers queuing to board modern coach bus"
    },
    {
      id: 4,
      title: "Free Cancellation",
      description: "Cancel any booking without fees - valid for one use",
      points: 300,
      category: "Booking",
      expiryDate: "Feb 28, 2026",
      image: "https://images.unsplash.com/photo-1688758130654-75125e734dbe",
      imageAlt: "Calendar with red X mark indicating cancellation flexibility"
    },
    {
      id: 5,
      title: "Travel Insurance",
      description: "Complimentary travel insurance for your next trip",
      points: 750,
      category: "Insurance",
      expiryDate: "Mar 31, 2026",
      image: "https://images.unsplash.com/photo-1597068312530-9fc02fbd56ad",
      imageAlt: "Insurance document with umbrella icon representing travel protection"
    },
    {
      id: 6,
      title: "VIP Lounge Access",
      description: "Access to premium waiting lounges at select stations",
      points: 1000,
      category: "Premium",
      expiryDate: "Jun 30, 2026",
      image: "https://images.unsplash.com/photo-1551965932-757e65829a52",
      imageAlt: "Luxurious lounge interior with comfortable seating and modern decor"
    }]

  };

  const navigationSections = [
  { id: 'overview', label: 'Overview', icon: 'Home', description: 'Dashboard summary' },
  { id: 'bookings', label: 'Booking History', icon: 'History', description: 'Past and current trips' },
  { id: 'routes', label: 'Saved Routes', icon: 'Bookmark', description: 'Favorite destinations' },
  { id: 'payments', label: 'Payment Methods', icon: 'CreditCard', description: 'Billing & payments' },
  { id: 'notifications', label: 'Notifications', icon: 'Bell', description: 'Alert preferences' },
  { id: 'profile', label: 'Profile Settings', icon: 'User', description: 'Account & preferences' },
  { id: 'loyalty', label: 'Rewards Program', icon: 'Gift', description: 'Points & benefits' }];


  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const handleQuickAction = (action) => {
    switch (action) {
      case 'book':navigate('/booking-flow');
        break;
      case 'track':navigate('/live-tracking-hub');
        break;
      case 'support':
        // Handle support action
        break;
      case 'rewards':setActiveSection('loyalty');
        break;
      default:
        break;
    }
  };

  const handleRebook = (booking) => {
    navigate('/booking-flow', { state: { rebookData: booking } });
  };

  const handleViewReceipt = (bookingId) => {
    // Handle receipt viewing
    console.log('View receipt for booking:', bookingId);
  };

  const handleQuickBook = (routeData) => {
    navigate('/booking-flow', { state: { quickBookData: routeData } });
  };

  const handleRemoveRoute = (routeId) => {
    // Handle route removal
    console.log('Remove route:', routeId);
  };

  const handleAddToFavorites = (destinationId) => {
    // Handle adding to favorites
    console.log('Add to favorites:', destinationId);
  };

  const handleAddPayment = (paymentData) => {
    // Handle adding payment method
    console.log('Add payment method:', paymentData);
  };

  const handleRemovePayment = (paymentId) => {
    // Handle removing payment method
    console.log('Remove payment method:', paymentId);
  };

  const handleSetDefault = (paymentId) => {
    // Handle setting default payment method
    console.log('Set default payment:', paymentId);
  };

  const handleUpdatePreferences = (preferences) => {
    // Handle updating notification preferences
    console.log('Update preferences:', preferences);
  };

  const handleUpdateProfile = (profileData) => {
    // Handle updating profile
    console.log('Update profile:', profileData);
  };

  const handleChangePassword = (passwordData) => {
    // Handle password change
    console.log('Change password:', passwordData);
  };

  const handleDeleteAccount = () => {
    // Handle account deletion
    console.log('Delete account');
  };

  const handleRedeemReward = (rewardId) => {
    // Handle reward redemption
    console.log('Redeem reward:', rewardId);
  };

  const handleViewHistory = () => {
    // Handle viewing loyalty history
    console.log('View loyalty history');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="pt-16 flex items-center justify-center min-h-screen">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center">

            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon name="User" size={32} className="text-primary animate-pulse" />
            </div>
            <h2 className="text-xl font-semibold text-foreground mb-2">Loading Dashboard</h2>
            <p className="text-muted-foreground">Preparing your travel information...</p>
          </motion.div>
        </div>
      </div>);

  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="pt-16">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="grid lg:grid-cols-5 gap-8">
            {/* Sidebar Navigation */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-1">

              <div className="bg-card rounded-brand-lg border border-border p-6 sticky top-24">
                <div className="flex items-center space-x-3 mb-6 pb-6 border-b border-border">
                  <div className="w-12 h-12 bg-gradient-brand rounded-full flex items-center justify-center">
                    <Icon name="User" size={20} color="white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{userData?.profile?.name}</h3>
                    <p className="text-sm text-muted-foreground">{userData?.loyaltyData?.currentTier} Member</p>
                  </div>
                </div>

                <nav className="space-y-2">
                  {navigationSections?.map((section) =>
                  <button
                    key={section?.id}
                    onClick={() => setActiveSection(section?.id)}
                    className={`w-full flex items-start space-x-3 px-4 py-3 rounded-brand text-left transition-all duration-300 group ${
                    activeSection === section?.id ?
                    'bg-primary text-primary-foreground shadow-md' :
                    'text-muted-foreground hover:text-foreground hover:bg-muted'}`
                    }>

                      <Icon
                      name={section?.icon}
                      size={18}
                      className={`mt-0.5 ${activeSection === section?.id ? 'text-primary-foreground' : 'group-hover:text-foreground'}`} />

                      <div>
                        <p className={`font-medium ${activeSection === section?.id ? 'text-primary-foreground' : 'group-hover:text-foreground'}`}>
                          {section?.label}
                        </p>
                        <p className={`text-xs ${activeSection === section?.id ? 'text-primary-foreground/80' : 'text-muted-foreground'}`}>
                          {section?.description}
                        </p>
                      </div>
                    </button>
                  )}
                </nav>

                {/* Quick Stats */}
                <div className="mt-6 pt-6 border-t border-border">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Available Points</span>
                      <span className="font-semibold text-primary">{userData?.loyaltyData?.availablePoints?.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Total Trips</span>
                      <span className="font-semibold text-foreground">{userData?.loyaltyData?.totalTrips}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Next Trip</span>
                      <span className="font-semibold text-foreground">Nov 15</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Main Content */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="lg:col-span-4">

              <AnimatePresence mode="wait">
                {activeSection === 'overview' &&
                <motion.div
                  key="overview"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}>

                    <OverviewSection
                    upcomingTrips={userData?.upcomingTrips}
                    recentActivity={userData?.recentActivity}
                    onQuickAction={handleQuickAction} />

                  </motion.div>
                }

                {activeSection === 'bookings' &&
                <motion.div
                  key="bookings"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}>

                    <BookingHistorySection
                    bookingHistory={userData?.bookingHistory}
                    onRebook={handleRebook}
                    onViewReceipt={handleViewReceipt} />

                  </motion.div>
                }

                {activeSection === 'routes' &&
                <motion.div
                  key="routes"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}>

                    <SavedRoutesSection
                    savedRoutes={userData?.savedRoutes}
                    favoriteDestinations={userData?.favoriteDestinations}
                    onQuickBook={handleQuickBook}
                    onRemoveRoute={handleRemoveRoute}
                    onAddToFavorites={handleAddToFavorites} />

                  </motion.div>
                }

                {activeSection === 'payments' &&
                <motion.div
                  key="payments"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}>

                    <PaymentMethodsSection
                    paymentMethods={userData?.paymentMethods}
                    billingHistory={userData?.billingHistory}
                    onAddPayment={handleAddPayment}
                    onRemovePayment={handleRemovePayment}
                    onSetDefault={handleSetDefault} />

                  </motion.div>
                }

                {activeSection === 'notifications' &&
                <motion.div
                  key="notifications"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}>

                    <NotificationPreferencesSection
                    preferences={userData?.notificationPreferences}
                    onUpdatePreferences={handleUpdatePreferences} />

                  </motion.div>
                }

                {activeSection === 'profile' &&
                <motion.div
                  key="profile"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}>

                    <ProfileSettingsSection
                    profile={userData?.profile}
                    onUpdateProfile={handleUpdateProfile}
                    onChangePassword={handleChangePassword}
                    onDeleteAccount={handleDeleteAccount} />

                  </motion.div>
                }

                {activeSection === 'loyalty' &&
                <motion.div
                  key="loyalty"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}>

                    <LoyaltyProgramSection
                    loyaltyData={userData?.loyaltyData}
                    rewards={userData?.rewards}
                    onRedeemReward={handleRedeemReward}
                    onViewHistory={handleViewHistory} />

                  </motion.div>
                }
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </div>
      {/* Footer */}
      <footer className="bg-card border-t border-border mt-16">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center space-x-3 mb-4 md:mb-0">
              <div className="w-8 h-8 bg-gradient-brand rounded-brand flex items-center justify-center">
                <Icon name="MapPin" size={16} color="white" />
              </div>
              <span className="font-semibold text-foreground">TravelTracker Pro</span>
            </div>
            <div className="flex items-center space-x-6 text-sm text-muted-foreground">
              <span>© {new Date()?.getFullYear()} TravelTracker Pro. All rights reserved.</span>
              <button className="hover:text-foreground transition-colors duration-200">Privacy</button>
              <button className="hover:text-foreground transition-colors duration-200">Terms</button>
              <button className="hover:text-foreground transition-colors duration-200">Support</button>
            </div>
          </div>
        </div>
      </footer>
    </div>);

};

export default UserDashboard;