import React from 'react';

const PassengerDetails = ({ passengers = [], onChange }) => {
  return (
    <div className="p-4">
      <h3 className="text-lg font-semibold">Passenger Details</h3>
      <p className="text-sm text-muted-foreground">Placeholder component — implement form fields as needed.</p>
    </div>
  );
};

export default PassengerDetails;
