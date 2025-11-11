import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ResultsToolbar = ({ 
  viewMode, 
  onViewModeChange, 
  sortBy, 
  onSortChange,
  showMap,
  onMapToggle,
  resultCount 
}) => {
  const [sortDropdownOpen, setSortDropdownOpen] = useState(false);

  const sortOptions = [
    { value: 'price-low', label: 'Price: Low to High', icon: 'TrendingUp' },
    { value: 'price-high', label: 'Price: High to Low', icon: 'TrendingDown' },
    { value: 'departure', label: 'Departure Time', icon: 'Clock' },
    { value: 'duration', label: 'Journey Duration', icon: 'Timer' },
    { value: 'rating', label: 'User Rating', icon: 'Star' },
    { value: 'popularity', label: 'Most Popular', icon: 'Heart' }
  ];

  const currentSort = sortOptions?.find(option => option?.value === sortBy);

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
      {/* Left Section - View Controls */}
      <div className="flex items-center space-x-4">
        {/* View Mode Toggle */}
        <div className="flex items-center bg-muted rounded-brand p-1">
          <button
            onClick={() => onViewModeChange('list')}
            className={`flex items-center space-x-2 px-3 py-2 rounded-brand text-sm font-medium transition-all duration-200 ${
              viewMode === 'list' ?'bg-card text-foreground shadow-sm' :'text-muted-foreground hover:text-foreground'
            }`}
          >
            <Icon name="List" size={16} />
            <span className="hidden sm:inline">List</span>
          </button>
          
          <button
            onClick={() => onViewModeChange('grid')}
            className={`flex items-center space-x-2 px-3 py-2 rounded-brand text-sm font-medium transition-all duration-200 ${
              viewMode === 'grid' ?'bg-card text-foreground shadow-sm' :'text-muted-foreground hover:text-foreground'
            }`}
          >
            <Icon name="Grid3X3" size={16} />
            <span className="hidden sm:inline">Grid</span>
          </button>
        </div>

        {/* Map Toggle */}
        <Button
          variant={showMap ? "default" : "outline"}
          size="sm"
          iconName="Map"
          iconPosition="left"
          onClick={onMapToggle}
        >
          <span className="hidden sm:inline">Map View</span>
          <span className="sm:hidden">Map</span>
        </Button>

        {/* Results Count */}
        <div className="hidden md:flex items-center space-x-2 text-sm text-muted-foreground">
          <Icon name="Bus" size={16} />
          <span>{resultCount} results</span>
        </div>
      </div>
      {/* Right Section - Sort Controls */}
      <div className="flex items-center space-x-4">
        {/* Sort Dropdown */}
        <div className="relative">
          <button
            onClick={() => setSortDropdownOpen(!sortDropdownOpen)}
            className="flex items-center space-x-2 px-4 py-2 bg-card border border-border rounded-brand text-sm font-medium hover:border-primary transition-colors duration-200"
          >
            <Icon name={currentSort?.icon || 'ArrowUpDown'} size={16} />
            <span className="hidden sm:inline">Sort by:</span>
            <span className="font-normal">{currentSort?.label || 'Default'}</span>
            <Icon 
              name="ChevronDown" 
              size={16} 
              className={`transition-transform duration-200 ${
                sortDropdownOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          {/* Dropdown Menu */}
          {sortDropdownOpen && (
            <div className="absolute right-0 top-full mt-2 w-56 bg-card border border-border rounded-brand-lg shadow-xl z-50">
              <div className="py-2">
                {sortOptions?.map((option) => (
                  <button
                    key={option?.value}
                    onClick={() => {
                      onSortChange(option?.value);
                      setSortDropdownOpen(false);
                    }}
                    className={`flex items-center space-x-3 w-full px-4 py-3 text-sm text-left transition-colors duration-200 ${
                      sortBy === option?.value
                        ? 'bg-primary text-primary-foreground'
                        : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                    }`}
                  >
                    <Icon name={option?.icon} size={16} />
                    <span>{option?.label}</span>
                    {sortBy === option?.value && (
                      <Icon name="Check" size={16} className="ml-auto" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            iconName="Download"
            className="hidden lg:flex"
          >
            Export
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            iconName="Share2"
          >
            <span className="hidden sm:inline">Share</span>
          </Button>
        </div>
      </div>
      {/* Mobile Results Count */}
      <div className="flex sm:hidden items-center justify-center space-x-2 text-sm text-muted-foreground pt-2 border-t border-border">
        <Icon name="Bus" size={16} />
        <span>{resultCount} buses available</span>
      </div>
    </div>
  );
};

export default ResultsToolbar;