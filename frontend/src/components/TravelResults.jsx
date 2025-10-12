import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { MapPin, Utensils, Hotel, MessageCircle, Star, Calendar, IndianRupee } from 'lucide-react';

const TravelResults = ({ travelPlan }) => {
  if (!travelPlan) return null;

  return (
    <div className="w-full max-w-5xl mx-auto space-y-6 animate-in fade-in duration-700">
      {/* Destination Header */}
      <Card className="border-0 shadow-2xl bg-gradient-to-br from-blue-50 to-indigo-50">
        <CardHeader className="pb-4">
          <div className="flex items-start justify-between">
            <div>
              <CardTitle className="text-4xl font-bold text-gray-900 mb-2 flex items-center gap-3">
                <MapPin className="w-10 h-10 text-blue-600" />
                {travelPlan.destination}
              </CardTitle>
              <p className="text-gray-700 text-lg leading-relaxed mt-4">{travelPlan.reason}</p>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Dishes to Try */}
      <Card className="border-0 shadow-xl hover:shadow-2xl transition-shadow duration-300">
        <CardHeader>
          <CardTitle className="text-2xl font-bold flex items-center gap-3 text-gray-900">
            <Utensils className="w-7 h-7 text-orange-600" />
            Must-Try Local Dishes
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3">
            {travelPlan.dishes.map((dish, index) => (
              <div
                key={index}
                className="flex items-start gap-3 p-4 rounded-lg bg-orange-50 hover:bg-orange-100 transition-colors duration-200"
              >
                <Star className="w-5 h-5 text-orange-600 mt-0.5 flex-shrink-0" />
                <span className="text-gray-800 font-medium">{dish}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Accommodation */}
      <Card className="border-0 shadow-xl hover:shadow-2xl transition-shadow duration-300">
        <CardHeader>
          <CardTitle className="text-2xl font-bold flex items-center gap-3 text-gray-900">
            <Hotel className="w-7 h-7 text-purple-600" />
            Where to Stay
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div className="p-4 rounded-lg bg-green-50 border-l-4 border-green-500">
              <Badge className="mb-2 bg-green-600">Budget</Badge>
              <p className="text-gray-800">{travelPlan.accommodation.budget}</p>
            </div>
            <div className="p-4 rounded-lg bg-blue-50 border-l-4 border-blue-500">
              <Badge className="mb-2 bg-blue-600">Mid-Range</Badge>
              <p className="text-gray-800">{travelPlan.accommodation.mid}</p>
            </div>
            <div className="p-4 rounded-lg bg-purple-50 border-l-4 border-purple-500">
              <Badge className="mb-2 bg-purple-600">Luxury</Badge>
              <p className="text-gray-800">{travelPlan.accommodation.luxury}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Language */}
      <Card className="border-0 shadow-xl hover:shadow-2xl transition-shadow duration-300">
        <CardHeader>
          <CardTitle className="text-2xl font-bold flex items-center gap-3 text-gray-900">
            <MessageCircle className="w-7 h-7 text-teal-600" />
            Language Spoken
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-800 text-lg p-4 bg-teal-50 rounded-lg">{travelPlan.language}</p>
        </CardContent>
      </Card>

      {/* Must-Visit Attractions */}
      <Card className="border-0 shadow-xl hover:shadow-2xl transition-shadow duration-300">
        <CardHeader>
          <CardTitle className="text-2xl font-bold flex items-center gap-3 text-gray-900">
            <Star className="w-7 h-7 text-yellow-600" />
            Must-Visit Attractions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3">
            {travelPlan.attractions.map((attraction, index) => (
              <div
                key={index}
                className="flex items-start gap-3 p-4 rounded-lg bg-yellow-50 hover:bg-yellow-100 transition-colors duration-200"
              >
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-yellow-600 text-white flex items-center justify-center font-bold">
                  {index + 1}
                </span>
                <span className="text-gray-800 font-medium">{attraction}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Best Time & Cost */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card className="border-0 shadow-xl hover:shadow-2xl transition-shadow duration-300">
          <CardHeader>
            <CardTitle className="text-2xl font-bold flex items-center gap-3 text-gray-900">
              <Calendar className="w-7 h-7 text-pink-600" />
              Best Time to Visit
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-800 leading-relaxed">{travelPlan.bestTime}</p>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-xl hover:shadow-2xl transition-shadow duration-300">
          <CardHeader>
            <CardTitle className="text-2xl font-bold flex items-center gap-3 text-gray-900">
              <IndianRupee className="w-7 h-7 text-green-600" />
              Estimated Cost
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-800 leading-relaxed">{travelPlan.estimatedCost}</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default TravelResults;