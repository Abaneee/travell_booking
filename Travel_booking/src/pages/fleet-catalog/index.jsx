import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import VehicleCard from './components/VehicleCard';
import FilterSidebar from './components/FilterSidebar';
import VehicleModal from './components/VehicleModal';
import ComparisonPanel from './components/ComparisonPanel';
import OperatorProfile from './components/OperatorProfile';

const FleetCatalog = () => {
  const [filters, setFilters] = useState({
    search: '',
    vehicleTypes: [],
    amenities: [],
    operators: [],
    priceRange: { min: '', max: '' },
    ratings: []
  });

  const [sortBy, setSortBy] = useState('popularity');
  const [viewMode, setViewMode] = useState('grid');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [comparisonVehicles, setComparisonVehicles] = useState([]);
  const [isComparisonOpen, setIsComparisonOpen] = useState(false);
  const [selectedOperator, setSelectedOperator] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);

  const vehiclesPerPage = 12;

  // Mock vehicle data
  const mockVehicles = [
  {
    id: 1,
    name: "Luxury Express AC Sleeper",
    operator: "RedBus Express",
    type: "AC Sleeper",
    capacity: 40,
    rating: 4.8,
    reviews: 245,
    price: 1250,
    originalPrice: 1500,
    isPremium: true,
    safetyRating: 4.9,
    image: "https://images.unsplash.com/photo-1570125910130-67cb59733d1d",
    imageAlt: "Modern luxury bus with sleeper berths and premium AC system",
    amenities: ["WiFi", "AC", "Reclining Seats", "Entertainment", "Charging Ports", "Blankets", "Reading Lights", "GPS Tracking"],
    gallery: [
    {
      url: "https://images.unsplash.com/photo-1592475221871-a2636a730176",
      alt: "Exterior view of luxury express bus with modern design"
    },
    {
      url: "https://images.unsplash.com/photo-1717000192918-c8223ae05b78",
      alt: "Interior view showing comfortable sleeper berths with privacy curtains"
    },
    {
      url: "https://images.unsplash.com/photo-1610814997146-9b17c772f836",
      alt: "Entertainment system and charging ports in each berth"
    }]

  },
  {
    id: 2,
    name: "Premium Seater Deluxe",
    operator: "Travels Plus",
    type: "AC Seater",
    capacity: 45,
    rating: 4.6,
    reviews: 189,
    price: 850,
    originalPrice: 1000,
    isPremium: false,
    safetyRating: 4.7,
    image: "https://images.unsplash.com/photo-1650865430016-ef406e319a28",
    imageAlt: "Premium seater bus with comfortable reclining seats and AC",
    amenities: ["WiFi", "AC", "Reclining Seats", "Charging Ports", "Reading Lights", "Snacks", "GPS Tracking"],
    gallery: [
    {
      url: "https://images.unsplash.com/photo-1621940816829-ee5fb6dcbdc2",
      alt: "Interior showing premium reclining seats with extra legroom"
    },
    {
      url: "https://images.unsplash.com/photo-1711436977395-b5436517e5f8",
      alt: "Modern dashboard and driver area with safety equipment"
    }]

  },
  {
    id: 3,
    name: "Comfort Ride Standard",
    operator: "Comfort Rides",
    type: "Non-AC Sleeper",
    capacity: 42,
    rating: 4.2,
    reviews: 156,
    price: 650,
    originalPrice: null,
    isPremium: false,
    safetyRating: 4.3,
    image: "https://images.unsplash.com/photo-1686606654416-c54c0a96c0c3",
    imageAlt: "Standard comfort bus with sleeper configuration and basic amenities",
    amenities: ["Reclining Seats", "Charging Ports", "Reading Lights", "GPS Tracking"],
    gallery: [
    {
      url: "https://images.unsplash.com/photo-1561662030-61b8cf442571",
      alt: "Clean interior with standard sleeper berths"
    }]

  },
  {
    id: 4,
    name: "Executive Class Volvo",
    operator: "Premium Transport",
    type: "Volvo AC",
    capacity: 38,
    rating: 4.9,
    reviews: 312,
    price: 1800,
    originalPrice: 2200,
    isPremium: true,
    safetyRating: 5.0,
    image: "https://images.unsplash.com/photo-1570125910130-67cb59733d1d",
    imageAlt: "Executive Volvo bus with premium exterior design and luxury features",
    amenities: ["WiFi", "AC", "Reclining Seats", "Entertainment", "Charging Ports", "Restroom", "Blankets", "Snacks", "GPS Tracking"],
    gallery: [
    {
      url: "https://images.unsplash.com/photo-1664047352382-a20aa421d1f8",
      alt: "Luxury Volvo bus exterior with premium branding"
    },
    {
      url: "https://images.unsplash.com/photo-1617992876705-d6a9c3245557",
      alt: "Executive interior with leather seats and premium amenities"
    }]

  },
  {
    id: 5,
    name: "Safe Journey Express",
    operator: "Safe Journey",
    type: "AC Seater",
    capacity: 48,
    rating: 4.4,
    reviews: 98,
    price: 750,
    originalPrice: 900,
    isPremium: false,
    safetyRating: 4.6,
    image: "https://images.unsplash.com/photo-1610387507210-849030e7d57a",
    imageAlt: "Safe Journey express bus with modern safety features and comfortable seating",
    amenities: ["WiFi", "AC", "Charging Ports", "Reading Lights", "GPS Tracking"],
    gallery: [
    {
      url: "https://images.unsplash.com/photo-1500844861738-30de46b860f9",
      alt: "Modern express bus with safety-focused design"
    }]

  },
  {
    id: 6,
    name: "Budget Traveler",
    operator: "Economy Express",
    type: "Non-AC Seater",
    capacity: 52,
    rating: 3.8,
    reviews: 67,
    price: 450,
    originalPrice: null,
    isPremium: false,
    safetyRating: 4.0,
    image: "https://images.unsplash.com/photo-1610387507210-849030e7d57a",
    imageAlt: "Budget-friendly bus with basic amenities and standard seating",
    amenities: ["Charging Ports", "GPS Tracking"],
    gallery: [
    {
      url: "https://images.unsplash.com/photo-1603765334728-26c610219b44",
      alt: "Simple interior with basic seating arrangement"
    }]

  }];


  // Mock operator data
  const mockOperators = {
    "RedBus Express": {
      name: "RedBus Express",
      tagline: "Your Journey, Our Priority",
      rating: 4.7,
      totalReviews: 1250,
      establishedYear: 2010,
      totalVehicles: 85,
      routesCovered: 150,
      dailyTrips: 200,
      safetyScore: 95,
      logo: "https://img.rocket.new/generatedImages/rocket_gen_img_155f38ae4-1762765603179.png",
      logoAlt: "RedBus Express company logo with red and white design",
      description: `RedBus Express has been a leading name in intercity bus transportation for over a decade. 
      We pride ourselves on punctuality, safety, and passenger comfort. Our modern fleet is equipped with 
      the latest safety features and amenities to ensure a pleasant journey for all our passengers.`,
      services: [
      "24/7 Customer Support",
      "Real-time GPS Tracking",
      "Online Booking",
      "Mobile App",
      "Flexible Cancellation",
      "Insurance Coverage"],

      phone: "+91 98765 43210",
      email: "support@redbusexpress.com",
      address: "123 Transport Hub, Mumbai, Maharashtra 400001"
    }
  };

  const sortOptions = [
  { value: 'popularity', label: 'Most Popular' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
  { value: 'rating', label: 'Highest Rated' },
  { value: 'departure', label: 'Departure Time' }];


  // Filter and sort vehicles
  const filteredVehicles = mockVehicles?.filter((vehicle) => {
    // Search filter
    if (filters?.search && !vehicle?.name?.toLowerCase()?.includes(filters?.search?.toLowerCase()) &&
    !vehicle?.operator?.toLowerCase()?.includes(filters?.search?.toLowerCase())) {
      return false;
    }

    // Vehicle type filter
    if (filters?.vehicleTypes?.length > 0) {
      const typeMap = {
        'ac-sleeper': 'AC Sleeper',
        'ac-seater': 'AC Seater',
        'non-ac-sleeper': 'Non-AC Sleeper',
        'non-ac-seater': 'Non-AC Seater',
        'volvo': 'Volvo AC',
        'mercedes': 'Mercedes'
      };

      const matchesType = filters?.vehicleTypes?.some((type) =>
      vehicle?.type === typeMap?.[type]
      );

      if (!matchesType) return false;
    }

    // Amenities filter
    if (filters?.amenities?.length > 0) {
      const amenityMap = {
        'wifi': 'WiFi',
        'charging': 'Charging Ports',
        'entertainment': 'Entertainment',
        'blankets': 'Blankets',
        'reading-lights': 'Reading Lights',
        'restroom': 'Restroom',
        'snacks': 'Snacks',
        'gps': 'GPS Tracking'
      };

      const hasAmenities = filters?.amenities?.every((amenity) =>
      vehicle?.amenities?.includes(amenityMap?.[amenity])
      );

      if (!hasAmenities) return false;
    }

    // Price range filter
    if (filters?.priceRange?.min && vehicle?.price < parseInt(filters?.priceRange?.min)) {
      return false;
    }
    if (filters?.priceRange?.max && vehicle?.price > parseInt(filters?.priceRange?.max)) {
      return false;
    }

    // Rating filter
    if (filters?.ratings?.length > 0) {
      const matchesRating = filters?.ratings?.some((rating) => {
        const minRating = parseFloat(rating?.replace('+', ''));
        return vehicle?.rating >= minRating;
      });

      if (!matchesRating) return false;
    }

    return true;
  });

  // Sort vehicles
  const sortedVehicles = [...filteredVehicles]?.sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a?.price - b?.price;
      case 'price-high':
        return b?.price - a?.price;
      case 'rating':
        return b?.rating - a?.rating;
      case 'popularity':
        return b?.reviews - a?.reviews;
      default:
        return 0;
    }
  });

  // Pagination
  const totalPages = Math.ceil(sortedVehicles?.length / vehiclesPerPage);
  const startIndex = (currentPage - 1) * vehiclesPerPage;
  const paginatedVehicles = sortedVehicles?.slice(startIndex, startIndex + vehiclesPerPage);

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value
    }));
    setCurrentPage(1);
  };

  const handleClearFilters = () => {
    setFilters({
      search: '',
      vehicleTypes: [],
      amenities: [],
      operators: [],
      priceRange: { min: '', max: '' },
      ratings: []
    });
    setCurrentPage(1);
  };

  const handleViewDetails = (vehicle) => {
    setSelectedVehicle(vehicle);
  };

  const handleCompare = (vehicleId) => {
    const vehicle = mockVehicles?.find((v) => v?.id === vehicleId);
    if (!vehicle) return;

    setComparisonVehicles((prev) => {
      const exists = prev?.find((v) => v?.id === vehicleId);
      if (exists) {
        return prev?.filter((v) => v?.id !== vehicleId);
      } else if (prev?.length < 3) {
        return [...prev, vehicle];
      }
      return prev;
    });
  };

  const handleRemoveFromComparison = (vehicleId) => {
    setComparisonVehicles((prev) => prev?.filter((v) => v?.id !== vehicleId));
  };

  const handleOperatorClick = (operatorName) => {
    const operator = mockOperators?.[operatorName];
    if (operator) {
      setSelectedOperator(operator);
    }
  };

  useEffect(() => {
    setIsComparisonOpen(comparisonVehicles?.length > 0);
  }, [comparisonVehicles]);

  // Simulate loading
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, [filters, sortBy, currentPage]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      {/* Hero Section */}
      <section className="pt-20 pb-8 bg-gradient-to-br from-primary/10 via-accent/5 to-background">
        <div className="container mx-auto px-6">
          <motion.div
            className="text-center mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}>

            <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Discover Our <span className="text-primary">Premium Fleet</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Explore our comprehensive collection of modern vehicles with detailed specifications, 
              amenities, and operator profiles to find your perfect travel companion.
            </p>
          </motion.div>

          {/* Quick Search */}
          <motion.div
            className="max-w-4xl mx-auto bg-card rounded-brand-lg shadow-lg p-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Input
                type="search"
                placeholder="Search vehicles or operators..."
                value={filters?.search}
                onChange={(e) => handleFilterChange('search', e?.target?.value)}
                className="md:col-span-2" />

              
              <Select
                options={sortOptions}
                value={sortBy}
                onChange={setSortBy}
                placeholder="Sort by" />

              
              <Button
                variant="default"
                iconName="Search"
                iconPosition="left"
                onClick={() => setIsFilterOpen(true)}
                className="lg:hidden">

                Filters
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
      {/* Main Content */}
      <div className="container mx-auto px-6 py-8">
        <div className="flex gap-8">
          {/* Filter Sidebar */}
          <FilterSidebar
            filters={filters}
            onFilterChange={handleFilterChange}
            onClearFilters={handleClearFilters}
            isOpen={isFilterOpen}
            onClose={() => setIsFilterOpen(false)} />


          {/* Results Section */}
          <div className="flex-1">
            {/* Results Header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-4">
                <h2 className="text-2xl font-bold text-foreground">
                  {sortedVehicles?.length} Vehicles Found
                </h2>
                
                {Object.keys(filters)?.some((key) =>
                Array.isArray(filters?.[key]) ? filters?.[key]?.length > 0 :
                typeof filters?.[key] === 'object' ? Object.values(filters?.[key])?.some((v) => v) :
                filters?.[key]
                ) &&
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleClearFilters}
                  iconName="X"
                  iconPosition="left">

                    Clear Filters
                  </Button>
                }
              </div>

              <div className="flex items-center space-x-3">
                {/* View Mode Toggle */}
                <div className="flex items-center bg-muted rounded-brand p-1">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 rounded transition-all duration-200 ${
                    viewMode === 'grid' ? 'bg-primary text-white shadow-sm' : 'text-muted-foreground hover:text-foreground'}`
                    }>

                    <Icon name="Grid3X3" size={16} />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 rounded transition-all duration-200 ${
                    viewMode === 'list' ? 'bg-primary text-white shadow-sm' : 'text-muted-foreground hover:text-foreground'}`
                    }>

                    <Icon name="List" size={16} />
                  </button>
                </div>

                {/* Sort Dropdown */}
                <Select
                  options={sortOptions}
                  value={sortBy}
                  onChange={setSortBy}
                  className="w-48" />

              </div>
            </div>

            {/* Loading State */}
            {isLoading ?
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {Array.from({ length: 6 })?.map((_, index) =>
              <div key={index} className="bg-card border border-border rounded-brand-lg p-4 animate-pulse">
                    <div className="h-48 bg-muted rounded-brand mb-4" />
                    <div className="space-y-3">
                      <div className="h-4 bg-muted rounded w-3/4" />
                      <div className="h-3 bg-muted rounded w-1/2" />
                      <div className="h-8 bg-muted rounded" />
                    </div>
                  </div>
              )}
              </div> :

            <>
                {/* Vehicle Grid */}
                <motion.div
                className={`grid gap-6 ${
                viewMode === 'grid' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'}`
                }
                layout>

                  {paginatedVehicles?.map((vehicle, index) =>
                <motion.div
                  key={vehicle?.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  layout>

                      <VehicleCard
                    vehicle={vehicle}
                    onViewDetails={handleViewDetails}
                    onCompare={handleCompare}
                    isComparing={comparisonVehicles?.some((v) => v?.id === vehicle?.id)} />

                    </motion.div>
                )}
                </motion.div>

                {/* No Results */}
                {sortedVehicles?.length === 0 &&
              <motion.div
                className="text-center py-16"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}>

                    <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
                      <Icon name="Search" size={32} className="text-muted-foreground" />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">No vehicles found</h3>
                    <p className="text-muted-foreground mb-6">
                      Try adjusting your filters or search criteria to find more results.
                    </p>
                    <Button
                  variant="outline"
                  onClick={handleClearFilters}
                  iconName="RotateCcw"
                  iconPosition="left">

                      Clear All Filters
                    </Button>
                  </motion.div>
              }

                {/* Pagination */}
                {totalPages > 1 &&
              <div className="flex items-center justify-center space-x-2 mt-12">
                    <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                  disabled={currentPage === 1}
                  iconName="ChevronLeft"
                  iconPosition="left">

                      Previous
                    </Button>

                    <div className="flex items-center space-x-1">
                      {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                    let pageNum;
                    if (totalPages <= 5) {
                      pageNum = i + 1;
                    } else if (currentPage <= 3) {
                      pageNum = i + 1;
                    } else if (currentPage >= totalPages - 2) {
                      pageNum = totalPages - 4 + i;
                    } else {
                      pageNum = currentPage - 2 + i;
                    }

                    return (
                      <button
                        key={pageNum}
                        onClick={() => setCurrentPage(pageNum)}
                        className={`w-10 h-10 rounded-brand text-sm font-medium transition-all duration-200 ${
                        currentPage === pageNum ?
                        'bg-primary text-white shadow-md' :
                        'text-muted-foreground hover:text-foreground hover:bg-muted'}`
                        }>

                            {pageNum}
                          </button>);

                  })}
                    </div>

                    <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
                  disabled={currentPage === totalPages}
                  iconName="ChevronRight"
                  iconPosition="right">

                      Next
                    </Button>
                  </div>
              }
              </>
            }
          </div>
        </div>
      </div>
      {/* Modals */}
      <VehicleModal
        vehicle={selectedVehicle}
        isOpen={!!selectedVehicle}
        onClose={() => setSelectedVehicle(null)} />

      <ComparisonPanel
        vehicles={comparisonVehicles}
        isOpen={isComparisonOpen}
        onClose={() => setIsComparisonOpen(false)}
        onRemoveVehicle={handleRemoveFromComparison} />

      {selectedOperator &&
      <OperatorProfile
        operator={selectedOperator}
        onClose={() => setSelectedOperator(null)} />

      }
      {/* Comparison Floating Button */}
      {comparisonVehicles?.length > 0 && !isComparisonOpen &&
      <motion.button
        className="fixed bottom-6 right-6 bg-primary text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 z-30"
        onClick={() => setIsComparisonOpen(true)}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}>

          <div className="flex items-center space-x-2">
            <Icon name="GitCompare" size={20} />
            <span className="font-medium">Compare ({comparisonVehicles?.length})</span>
          </div>
        </motion.button>
      }
    </div>);

};

export default FleetCatalog;