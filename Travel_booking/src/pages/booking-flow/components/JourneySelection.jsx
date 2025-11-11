import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const JourneySelection = ({ onNext, selectedJourney, setSelectedJourney }) => {
  const [searchData, setSearchData] = useState({
    from: selectedJourney?.from || '',
    to: selectedJourney?.to || '',
    date: selectedJourney?.date || '',
    passengers: selectedJourney?.passengers || 1
  });

  const popularRoutes = [
  { from: 'New York', to: 'Boston', duration: '4h 30m', price: 45 },
  { from: 'Los Angeles', to: 'San Francisco', duration: '6h 15m', price: 65 },
  { from: 'Chicago', to: 'Detroit', duration: '5h 45m', price: 55 },
  { from: 'Miami', to: 'Orlando', duration: '3h 20m', price: 35 }];


  const availableBuses = [
  {
    id: 1,
    operator: "Luxury Express",
    operatorLogo: "https://img.rocket.new/generatedImages/rocket_gen_img_1691427de-1762765601272.png",
    operatorLogoAlt: "Luxury Express logo with blue and gold design on white background",
    departure: "08:30 AM",
    arrival: "01:00 PM",
    duration: "4h 30m",
    price: 45,
    originalPrice: 55,
    seats: 12,
    amenities: ["WiFi", "AC", "Charging", "Snacks"],
    rating: 4.8,
    reviews: 234,
    busType: "Luxury",
    image: "https://images.unsplash.com/photo-1616487236349-94a937e25785",
    imageAlt: "Modern luxury bus with tinted windows and sleek silver exterior parked at terminal"
  },
  {
    id: 2,
    operator: "Swift Transit",
    operatorLogo: "https://img.rocket.new/generatedImages/rocket_gen_img_184b99c2b-1762765602074.png",
    operatorLogoAlt: "Swift Transit circular logo with red and white arrow design",
    departure: "10:15 AM",
    arrival: "02:45 PM",
    duration: "4h 30m",
    price: 38,
    originalPrice: 45,
    seats: 8,
    amenities: ["WiFi", "AC", "USB"],
    rating: 4.6,
    reviews: 189,
    busType: "Standard",
    image: "https://images.unsplash.com/photo-1727767698851-c4f32ab9a6f7",
    imageAlt: "Standard white and blue bus with large windows driving on highway"
  },
  {
    id: 3,
    operator: "Premium Lines",
    operatorLogo: "https://img.rocket.new/generatedImages/rocket_gen_img_1ac7ac010-1762765601260.png",
    operatorLogoAlt: "Premium Lines elegant logo with gold lettering on dark blue background",
    departure: "02:30 PM",
    arrival: "07:00 PM",
    duration: "4h 30m",
    price: 52,
    originalPrice: 60,
    seats: 15,
    amenities: ["WiFi", "AC", "Charging", "Meals", "Entertainment"],
    rating: 4.9,
    reviews: 312,
    busType: "Premium",
    image: "https://images.unsplash.com/photo-1705057036457-347a89cf3c99",
    imageAlt: "Premium black bus with gold accents and panoramic windows at modern bus station"
  }];


  const passengerOptions = [
  { value: 1, label: '1 Passenger' },
  { value: 2, label: '2 Passengers' },
  { value: 3, label: '3 Passengers' },
  { value: 4, label: '4 Passengers' },
  { value: 5, label: '5+ Passengers' }];


  const handleSearch = () => {
    // Simulate search functionality
    console.log('Searching for buses...', searchData);
  };

  const handleSelectBus = (bus) => {
    setSelectedJourney({
      ...searchData,
      selectedBus: bus,
      totalPrice: bus?.price * searchData?.passengers
    });
    onNext();
  };

  const handleQuickSelect = (route) => {
    setSearchData({
      ...searchData,
      from: route?.from,
      to: route?.to
    });
  };

  return (
    <div className="space-y-6">
      {/* Search Form */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Search Your Journey</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
          <Input
            label="From"
            type="text"
            placeholder="Departure city"
            value={searchData?.from}
            onChange={(e) => setSearchData({ ...searchData, from: e?.target?.value })} />

          
          <Input
            label="To"
            type="text"
            placeholder="Destination city"
            value={searchData?.to}
            onChange={(e) => setSearchData({ ...searchData, to: e?.target?.value })} />

          
          <Input
            label="Travel Date"
            type="date"
            value={searchData?.date}
            onChange={(e) => setSearchData({ ...searchData, date: e?.target?.value })} />

          
          <Select
            label="Passengers"
            options={passengerOptions}
            value={searchData?.passengers}
            onChange={(value) => setSearchData({ ...searchData, passengers: value })} />

        </div>
        
        <Button
          variant="default"
          iconName="Search"
          iconPosition="left"
          onClick={handleSearch}
          className="w-full md:w-auto">

          Search Buses
        </Button>
      </div>
      {/* Popular Routes */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Popular Routes</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {popularRoutes?.map((route, index) =>
          <div
            key={index}
            className="p-4 border border-border rounded-lg hover:border-primary cursor-pointer transition-all duration-300 hover:shadow-md"
            onClick={() => handleQuickSelect(route)}>

              <div className="flex justify-between items-start mb-2">
                <div>
                  <p className="font-medium text-foreground">{route?.from} → {route?.to}</p>
                  <p className="text-sm text-muted-foreground">{route?.duration}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-primary">${route?.price}</p>
                  <p className="text-xs text-muted-foreground">per person</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      {/* Available Buses */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Available Buses</h3>
        <div className="space-y-4">
          {availableBuses?.map((bus) =>
          <div
            key={bus?.id}
            className="border border-border rounded-lg p-4 hover:border-primary transition-all duration-300 hover:shadow-lg group">

              <div className="flex flex-col lg:flex-row gap-4">
                {/* Bus Image */}
                <div className="lg:w-48 h-32 rounded-lg overflow-hidden">
                  <img
                  src={bus?.image}
                  alt={bus?.imageAlt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />

                </div>
                
                {/* Bus Details */}
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex items-center space-x-3">
                      <img
                      src={bus?.operatorLogo}
                      alt={bus?.operatorLogoAlt}
                      className="w-10 h-10 rounded-full object-cover" />

                      <div>
                        <h4 className="font-semibold text-foreground">{bus?.operator}</h4>
                        <div className="flex items-center space-x-2">
                          <div className="flex items-center space-x-1">
                            <Icon name="Star" size={14} className="text-warning fill-current" />
                            <span className="text-sm text-foreground">{bus?.rating}</span>
                          </div>
                          <span className="text-sm text-muted-foreground">({bus?.reviews} reviews)</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center space-x-2">
                        <span className="text-sm text-muted-foreground line-through">${bus?.originalPrice}</span>
                        <span className="text-xl font-bold text-primary">${bus?.price}</span>
                      </div>
                      <p className="text-xs text-muted-foreground">per person</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    <div className="flex items-center space-x-2">
                      <Icon name="Clock" size={16} className="text-muted-foreground" />
                      <div>
                        <p className="text-sm font-medium text-foreground">{bus?.departure} - {bus?.arrival}</p>
                        <p className="text-xs text-muted-foreground">{bus?.duration}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Icon name="Users" size={16} className="text-muted-foreground" />
                      <div>
                        <p className="text-sm font-medium text-success">{bus?.seats} seats left</p>
                        <p className="text-xs text-muted-foreground">{bus?.busType}</p>
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-1">
                      {bus?.amenities?.map((amenity, idx) =>
                    <span
                      key={idx}
                      className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-full">

                          {amenity}
                        </span>
                    )}
                    </div>
                  </div>
                  
                  <Button
                  variant="default"
                  size="sm"
                  onClick={() => handleSelectBus(bus)}
                  className="w-full md:w-auto">

                    Select This Bus
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>);

};

export default JourneySelection;