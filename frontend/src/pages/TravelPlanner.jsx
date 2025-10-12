import React, { useState } from 'react';
import TravelForm from '../components/TravelForm';
import TravelResults from '../components/TravelResults';
import { Plane, Sparkles, AlertCircle } from 'lucide-react';
import axios from 'axios';
import { toast } from '../hooks/use-toast';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const TravelPlanner = () => {
  const [travelPlan, setTravelPlan] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleGenerate = async (formData) => {
    setLoading(true);
    setTravelPlan(null);
    setError(null);

    try {
      // Convert travel_mode to snake_case for backend
      const requestData = {
        passengers: parseInt(formData.passengers),
        budget: parseInt(formData.budget),
        days: parseInt(formData.days),
        travel_mode: formData.travelMode,
        city: formData.city,
        state: formData.state,
      };

      const response = await axios.post(`${API}/travel/generate`, requestData);
      setTravelPlan(response.data);
    } catch (err) {
      console.error('Error generating travel plan:', err);
      setError(err.response?.data?.detail || 'Failed to generate travel plan. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-md shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-center gap-3">
            <Plane className="w-8 h-8 text-blue-600" />
            <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              AI Travel Planner
            </h1>
            <Sparkles className="w-6 h-6 text-indigo-600" />
          </div>
          <p className="text-center text-gray-600 mt-2">Your intelligent travel companion for exploring India</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12 space-y-12">
        {/* Hero Section */}
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            Discover Your Next
            <span className="block bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Perfect Destination
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Tell us your preferences and let AI create a personalized travel plan just for you
          </p>
        </div>

        {/* Form */}
        <TravelForm onGenerate={handleGenerate} loading={loading} />

        {/* Error State */}
        {error && (
          <div className="w-full max-w-3xl mx-auto p-6 bg-red-50 border-2 border-red-200 rounded-lg flex items-start gap-4">
            <AlertCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-lg font-semibold text-red-900 mb-1">Error</h3>
              <p className="text-red-700">{error}</p>
            </div>
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-16 space-y-4">
            <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            <p className="text-gray-600 font-medium animate-pulse">Crafting your perfect itinerary...</p>
          </div>
        )}

        {/* Results */}
        <TravelResults travelPlan={travelPlan} />
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 mt-20">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-400">Powered by AI • Explore India with Intelligence</p>
        </div>
      </footer>
    </div>
  );
};

export default TravelPlanner;