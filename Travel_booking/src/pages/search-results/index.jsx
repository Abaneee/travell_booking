import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

// Import components
import FilterSidebar from './components/FilterSidebar';
import SearchHeader from './components/SearchHeader';
import ResultsToolbar from './components/ResultsToolbar';
import BusCard from './components/BusCard';
import MapView from './components/MapView';
import ComparisonPanel from './components/ComparisonPanel';

const SearchResults = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // State management
  const [isLoading, setIsLoading] = useState(true);
  const [filters, setFilters] = useState({
    priceRange: [0, 200],
    operators: [],
    amenities: [],
    departureTime: ''
  });
  const [sortBy, setSortBy] = useState('price-low');
  const [viewMode, setViewMode] = useState('list');
  const [showMap, setShowMap] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [comparedBuses, setComparedBuses] = useState([]);
  const [isComparisonOpen, setIsComparisonOpen] = useState(false);
  const [selectedBus, setSelectedBus] = useState(null);

  // Search parameters from navigation state or defaults
  const [searchParams, setSearchParams] = useState(
    location?.state?.searchParams || {
      from: 'New York',
      to: 'Boston',
      departureDate: '2025-11-15',
      returnDate: '',
      passengers: 2
    }
  );

  // Mock bus data
  const mockBuses = [
  {
    id: 'bus-001',
    operator: {
      id: 'redbus',
      name: 'RedBus Express',
      logo: "https://img.rocket.new/generatedImages/rocket_gen_img_16b6b36da-1762765601253.png",
      logoAlt: 'RedBus Express company logo with red and white branding'
    },
    busType: 'AC Sleeper',
    image: "https://images.unsplash.com/photo-1721513104792-73534123e864",
    imageAlt: 'Modern red and white luxury bus with tinted windows parked at terminal',
    route: {
      from: 'New York',
      to: 'Boston'
    },
    departure: {
      time: '08:00',
      location: 'Port Authority Bus Terminal',
      date: '2025-11-15'
    },
    arrival: {
      time: '12:30',
      location: 'South Station Bus Terminal',
      date: '2025-11-15'
    },
    price: 45,
    originalPrice: 55,
    seatsAvailable: 12,
    totalSeats: 40,
    rating: 4.5,
    reviews: 234,
    liveTracking: true,
    amenities: [
    { name: 'Free WiFi', icon: 'Wifi' },
    { name: 'Air Conditioning', icon: 'Snowflake' },
    { name: 'Charging Ports', icon: 'Battery' },
    { name: 'Entertainment', icon: 'Monitor' },
    { name: 'Restroom', icon: 'Home' }]

  },
  {
    id: 'bus-002',
    operator: {
      id: 'greyhound',
      name: 'Greyhound Lines',
      logo: "https://img.rocket.new/generatedImages/rocket_gen_img_16f529269-1762765601256.png",
      logoAlt: 'Greyhound Lines classic logo with running dog silhouette'
    },
    busType: 'Standard AC',
    image: "https://images.unsplash.com/photo-1720836069653-4e069f563ce0",
    imageAlt: 'Silver Greyhound bus with blue stripe design at highway rest stop',
    route: {
      from: 'New York',
      to: 'Boston'
    },
    departure: {
      time: '09:15',
      location: 'Port Authority Bus Terminal',
      date: '2025-11-15'
    },
    arrival: {
      time: '14:00',
      location: 'South Station Bus Terminal',
      date: '2025-11-15'
    },
    price: 38,
    originalPrice: null,
    seatsAvailable: 8,
    totalSeats: 55,
    rating: 4.2,
    reviews: 456,
    liveTracking: true,
    amenities: [
    { name: 'Free WiFi', icon: 'Wifi' },
    { name: 'Air Conditioning', icon: 'Snowflake' },
    { name: 'Charging Ports', icon: 'Battery' },
    { name: 'Restroom', icon: 'Home' }]

  },
  {
    id: 'bus-003',
    operator: {
      id: 'megabus',
      name: 'Megabus',
      logo: "https://img.rocket.new/generatedImages/rocket_gen_img_11be7683e-1762765600902.png",
      logoAlt: 'Megabus logo featuring bold blue and yellow color scheme'
    },
    busType: 'Double Decker',
    image: "https://images.unsplash.com/photo-1663716281775-e1cf64397335",
    imageAlt: 'Blue and yellow double-decker Megabus with panoramic windows on city street',
    route: {
      from: 'New York',
      to: 'Boston'
    },
    departure: {
      time: '10:30',
      location: 'Port Authority Bus Terminal',
      date: '2025-11-15'
    },
    arrival: {
      time: '15:15',
      location: 'South Station Bus Terminal',
      date: '2025-11-15'
    },
    price: 32,
    originalPrice: 42,
    seatsAvailable: 18,
    totalSeats: 81,
    rating: 4.0,
    reviews: 189,
    liveTracking: false,
    amenities: [
    { name: 'Free WiFi', icon: 'Wifi' },
    { name: 'Air Conditioning', icon: 'Snowflake' },
    { name: 'Charging Ports', icon: 'Battery' }]

  },
  {
    id: 'bus-004',
    operator: {
      id: 'flixbus',
      name: 'FlixBus',
      logo: "https://img.rocket.new/generatedImages/rocket_gen_img_1a8a0a853-1762765600062.png",
      logoAlt: 'FlixBus modern green and orange logo design'
    },
    busType: 'Premium AC',
    image: "https://images.unsplash.com/photo-1590343944204-3beb8cf69872",
    imageAlt: 'Green FlixBus with modern aerodynamic design parked at bus station',
    route: {
      from: 'New York',
      to: 'Boston'
    },
    departure: {
      time: '11:45',
      location: 'Port Authority Bus Terminal',
      date: '2025-11-15'
    },
    arrival: {
      time: '16:30',
      location: 'South Station Bus Terminal',
      date: '2025-11-15'
    },
    price: 41,
    originalPrice: null,
    seatsAvailable: 15,
    totalSeats: 50,
    rating: 4.3,
    reviews: 312,
    liveTracking: true,
    amenities: [
    { name: 'Free WiFi', icon: 'Wifi' },
    { name: 'Air Conditioning', icon: 'Snowflake' },
    { name: 'Charging Ports', icon: 'Battery' },
    { name: 'Entertainment', icon: 'Monitor' },
    { name: 'Restroom', icon: 'Home' },
    { name: 'Reclining Seats', icon: 'Armchair' }]

  },
  {
    id: 'bus-005',
    operator: {
      id: 'boltbus',
      name: 'BoltBus',
      logo: "https://img.rocket.new/generatedImages/rocket_gen_img_1530d4c90-1762765600028.png",
      logoAlt: 'BoltBus lightning bolt logo in electric blue and white'
    },
    busType: 'Express AC',
    image: "https://images.unsplash.com/photo-1715122264659-933d2c42ea27",
    imageAlt: 'White BoltBus with blue lightning bolt design on highway',
    route: {
      from: 'New York',
      to: 'Boston'
    },
    departure: {
      time: '13:00',
      location: 'Port Authority Bus Terminal',
      date: '2025-11-15'
    },
    arrival: {
      time: '17:45',
      location: 'South Station Bus Terminal',
      date: '2025-11-15'
    },
    price: 39,
    originalPrice: 49,
    seatsAvailable: 6,
    totalSeats: 45,
    rating: 4.1,
    reviews: 167,
    liveTracking: true,
    amenities: [
    { name: 'Free WiFi', icon: 'Wifi' },
    { name: 'Air Conditioning', icon: 'Snowflake' },
    { name: 'Charging Ports', icon: 'Battery' },
    { name: 'Restroom', icon: 'Home' }]

  }];


  const [filteredBuses, setFilteredBuses] = useState(mockBuses);

  // Simulate loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  // Filter and sort buses
  useEffect(() => {
    let filtered = [...mockBuses];

    // Apply price filter
    filtered = filtered?.filter((bus) =>
    bus?.price >= filters?.priceRange?.[0] && bus?.price <= filters?.priceRange?.[1]
    );

    // Apply operator filter
    if (filters?.operators?.length > 0) {
      filtered = filtered?.filter((bus) =>
      filters?.operators?.includes(bus?.operator?.id)
      );
    }

    // Apply amenity filter
    if (filters?.amenities?.length > 0) {
      filtered = filtered?.filter((bus) =>
      filters?.amenities?.every((amenityId) =>
      bus?.amenities?.some((amenity) =>
      amenity?.name?.toLowerCase()?.includes(amenityId?.toLowerCase())
      )
      )
      );
    }

    // Apply departure time filter
    if (filters?.departureTime) {
      filtered = filtered?.filter((bus) => {
        const hour = parseInt(bus?.departure?.time?.split(':')?.[0]);
        switch (filters?.departureTime) {
          case 'morning':return hour >= 6 && hour < 12;
          case 'afternoon':return hour >= 12 && hour < 18;
          case 'evening':return hour >= 18 && hour < 22;
          case 'night':return hour >= 22 || hour < 6;
          default:return true;
        }
      });
    }

    // Apply sorting
    filtered?.sort((a, b) => {
      switch (sortBy) {
        case 'price-low':return a?.price - b?.price;
        case 'price-high':return b?.price - a?.price;
        case 'departure':return a?.departure?.time?.localeCompare(b?.departure?.time);
        case 'duration':{
            const aDuration = new Date(`2000-01-01T${a.arrival.time}`) - new Date(`2000-01-01T${a.departure.time}`);
            const bDuration = new Date(`2000-01-01T${b.arrival.time}`) - new Date(`2000-01-01T${b.departure.time}`);
            return aDuration - bDuration;
          }
        case 'rating':return b?.rating - a?.rating;
        case 'popularity':return b?.reviews - a?.reviews;
        default:return 0;
      }
    });

    setFilteredBuses(filtered);
  }, [filters, sortBy]);

  // Comparison functions
  const addToComparison = (bus) => {
    if (comparedBuses?.length < 3 && !comparedBuses?.find((b) => b?.id === bus?.id)) {
      const updated = [...comparedBuses, bus];
      setComparedBuses(updated);
      if (updated?.length === 1) {
        setIsComparisonOpen(true);
      }
    }
  };

  const removeFromComparison = (busId) => {
    const updated = comparedBuses?.filter((bus) => bus?.id !== busId);
    setComparedBuses(updated);
    if (updated?.length === 0) {
      setIsComparisonOpen(false);
    }
  };

  const clearComparison = () => {
    setComparedBuses([]);
    setIsComparisonOpen(false);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="pt-16">
          <div className="container mx-auto px-6 py-8">
            <div className="flex items-center justify-center min-h-[60vh]">
              <div className="text-center space-y-4">
                <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto"></div>
                <div className="space-y-2">
                  <h2 className="text-xl font-semibold text-foreground">Searching for buses...</h2>
                  <p className="text-muted-foreground">Finding the best routes for your journey</p>
                </div>
                <div className="flex items-center justify-center space-x-4 text-sm text-muted-foreground">
                  <div className="flex items-center space-x-1">
                    <Icon name="Search" size={16} />
                    <span>Scanning routes</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Icon name="Filter" size={16} />
                    <span>Applying filters</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Icon name="Star" size={16} />
                    <span>Ranking results</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>);

  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="pt-16">
        <div className="container mx-auto px-6 py-8">
          {/* Search Header */}
          <SearchHeader
            searchParams={searchParams}
            onSearchUpdate={setSearchParams}
            onFilterToggle={() => setIsFilterOpen(!isFilterOpen)}
            resultCount={filteredBuses?.length}
            isLoading={false} />


          <div className="flex flex-col lg:flex-row gap-6">
            {/* Filter Sidebar */}
            <div className="lg:w-80 flex-shrink-0">
              <FilterSidebar
                filters={filters}
                onFiltersChange={setFilters}
                isOpen={isFilterOpen}
                onToggle={() => setIsFilterOpen(!isFilterOpen)}
                resultCount={filteredBuses?.length} />

            </div>

            {/* Main Content */}
            <div className="flex-1 space-y-6">
              {/* Results Toolbar */}
              <ResultsToolbar
                viewMode={viewMode}
                onViewModeChange={setViewMode}
                sortBy={sortBy}
                onSortChange={setSortBy}
                showMap={showMap}
                onMapToggle={() => setShowMap(!showMap)}
                resultCount={filteredBuses?.length} />


              {/* Map View */}
              {showMap &&
              <MapView
                buses={filteredBuses}
                selectedBus={selectedBus}
                onBusSelect={setSelectedBus}
                searchParams={searchParams} />

              }

              {/* Results Grid/List */}
              {filteredBuses?.length > 0 ?
              <div className={`
                  ${viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6' : 'space-y-4'}
                `
              }>
                  {filteredBuses?.map((bus) =>
                <div key={bus?.id} className="relative group">
                      <BusCard bus={bus} viewMode={viewMode} />
                      
                      {/* Comparison Toggle */}
                      <button
                    onClick={() => {
                      if (comparedBuses?.find((b) => b?.id === bus?.id)) {
                        removeFromComparison(bus?.id);
                      } else {
                        addToComparison(bus);
                      }
                    }}
                    className={`absolute top-4 right-4 p-2 rounded-brand transition-all duration-200 ${
                    comparedBuses?.find((b) => b?.id === bus?.id) ?
                    'bg-primary text-primary-foreground' :
                    'bg-card/80 text-muted-foreground hover:bg-card hover:text-foreground'} opacity-0 group-hover:opacity-100`
                    }
                    disabled={!comparedBuses?.find((b) => b?.id === bus?.id) && comparedBuses?.length >= 3}>

                        <Icon name="GitCompare" size={16} />
                      </button>
                    </div>
                )}
                </div> :

              <div className="text-center py-16">
                  <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon name="Search" size={32} className="text-muted-foreground" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">No buses found</h3>
                  <p className="text-muted-foreground mb-6">
                    Try adjusting your filters or search criteria to find more results.
                  </p>
                  <Button
                  variant="outline"
                  onClick={() => setFilters({
                    priceRange: [0, 200],
                    operators: [],
                    amenities: [],
                    departureTime: ''
                  })}>

                    Clear All Filters
                  </Button>
                </div>
              }

              {/* Load More */}
              {filteredBuses?.length > 0 &&
              <div className="text-center pt-8">
                  <Button variant="outline" iconName="MoreHorizontal" iconPosition="left">
                    Load More Results
                  </Button>
                </div>
              }
            </div>
          </div>
        </div>
      </div>
      {/* Comparison Panel */}
      <ComparisonPanel
        comparedBuses={comparedBuses}
        onRemoveFromComparison={removeFromComparison}
        onClearComparison={clearComparison}
        isOpen={isComparisonOpen}
        onToggle={() => setIsComparisonOpen(!isComparisonOpen)} />

      {/* Floating Comparison Button */}
      {comparedBuses?.length > 0 &&
      <button
        onClick={() => setIsComparisonOpen(!isComparisonOpen)}
        className="fixed bottom-6 right-6 bg-primary text-primary-foreground p-4 rounded-full shadow-brand hover:shadow-xl transition-all duration-300 z-40 lg:hidden">

          <div className="flex items-center space-x-2">
            <Icon name="GitCompare" size={20} />
            <span className="font-medium">{comparedBuses?.length}</span>
          </div>
        </button>
      }
    </div>);

};

export default SearchResults;