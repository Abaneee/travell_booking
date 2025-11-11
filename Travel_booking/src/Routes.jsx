import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import FleetCatalog from './pages/fleet-catalog';
import SearchResults from './pages/search-results';
import BookingFlow from './pages/booking-flow';
import UserDashboard from './pages/user-dashboard';
import LiveTrackingHub from './pages/live-tracking-hub';
import Homepage from './pages/homepage';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<Homepage />} />
        <Route path="/fleet-catalog" element={<FleetCatalog />} />
        <Route path="/search-results" element={<SearchResults />} />
        <Route path="/booking-flow" element={<BookingFlow />} />
        <Route path="/user-dashboard" element={<UserDashboard />} />
        <Route path="/live-tracking-hub" element={<LiveTrackingHub />} />
        <Route path="/homepage" element={<Homepage />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
