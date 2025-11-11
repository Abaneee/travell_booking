import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const SearchHeader = ({ 
  searchParams, 
  onSearchUpdate, 
  onFilterToggle,
  resultCount,
  isLoading 
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editParams, setEditParams] = useState(searchParams);

  const handleEditToggle = () => {
    if (isEditing) {
      onSearchUpdate(editParams);
    }
    setIsEditing(!isEditing);
  };

  const formatDate = (dateString) => {
    return new Date(dateString)?.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="bg-card border border-border rounded-brand-lg p-6 mb-6 shadow-sm">
      {/* Search Summary */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-4">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-primary rounded-full"></div>
            <span className="font-medium text-foreground">{searchParams?.from}</span>
          </div>
          
          <div className="flex items-center space-x-2 text-muted-foreground">
            <Icon name="ArrowRight" size={16} />
            <span className="text-xs bg-muted px-2 py-1 rounded-full">
              {searchParams?.passengers} passenger{searchParams?.passengers > 1 ? 's' : ''}
            </span>
          </div>
          
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-accent rounded-full"></div>
            <span className="font-medium text-foreground">{searchParams?.to}</span>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <div className="text-sm text-muted-foreground">
            <Icon name="Calendar" size={14} className="inline mr-1" />
            {formatDate(searchParams?.departureDate)}
            {searchParams?.returnDate && (
              <>
                <span className="mx-2">•</span>
                <Icon name="RotateCcw" size={14} className="inline mr-1" />
                {formatDate(searchParams?.returnDate)}
              </>
            )}
          </div>
          
          <Button
            variant="outline"
            size="sm"
            iconName="Edit2"
            iconPosition="left"
            onClick={handleEditToggle}
          >
            {isEditing ? 'Update' : 'Modify'}
          </Button>
        </div>
      </div>
      {/* Edit Mode */}
      {isEditing && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-4 bg-muted/50 rounded-brand">
          <Input
            label="From"
            value={editParams?.from}
            onChange={(e) => setEditParams({ ...editParams, from: e?.target?.value })}
            placeholder="Departure city"
          />
          
          <Input
            label="To"
            value={editParams?.to}
            onChange={(e) => setEditParams({ ...editParams, to: e?.target?.value })}
            placeholder="Destination city"
          />
          
          <Input
            label="Departure"
            type="date"
            value={editParams?.departureDate}
            onChange={(e) => setEditParams({ ...editParams, departureDate: e?.target?.value })}
          />
          
          <Input
            label="Passengers"
            type="number"
            min="1"
            max="9"
            value={editParams?.passengers}
            onChange={(e) => setEditParams({ ...editParams, passengers: parseInt(e?.target?.value) })}
          />
        </div>
      )}
      {/* Results Summary */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-border">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            {isLoading ? (
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                <span className="text-sm text-muted-foreground">Searching...</span>
              </div>
            ) : (
              <>
                <Icon name="Bus" size={16} className="text-primary" />
                <span className="text-sm font-medium text-foreground">
                  {resultCount} buses found
                </span>
              </>
            )}
          </div>
          
          <div className="flex items-center space-x-2 text-xs text-muted-foreground">
            <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
            <span>Live tracking available</span>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            iconName="Filter"
            iconPosition="left"
            onClick={onFilterToggle}
            className="lg:hidden"
          >
            Filters
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            iconName="RefreshCw"
            iconPosition="left"
          >
            Refresh
          </Button>
        </div>
      </div>
    </div>
  );
};

export default SearchHeader;