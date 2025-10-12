import React, { useState } from 'react';
import TravelForm from '../components/TravelForm';
import TravelResults from '../components/TravelResults';
import { mockTravelPlan } from '../mock/mock';
import { Plane, Sparkles } from 'lucide-react';

const TravelPlanner = () => {
  const [travelPlan, setTravelPlan] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async (formData) => {
    setLoading(true);
    setTravelPlan(null);

    // Simulate API call with mock data
    setTimeout(() => {
      setTravelPlan(mockTravelPlan);
      setLoading(false);
    }, 2000);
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