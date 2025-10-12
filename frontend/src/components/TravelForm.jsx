import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { Card, CardContent } from './ui/card';
import { Users, IndianRupee, Calendar, Train, MapPin } from 'lucide-react';
import { indianCities, travelModes } from '../mock/mock';

const TravelForm = ({ onGenerate, loading }) => {
  const [formData, setFormData] = useState({
    passengers: '',
    budget: '',
    days: '',
    travelMode: '',
    city: '',
    state: '',
  });

  const handleCityChange = (cityName) => {
    const selected = indianCities.find(c => c.city === cityName);
    if (selected) {
      setFormData({
        ...formData,
        city: selected.city,
        state: selected.state,
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.passengers && formData.budget && formData.days && formData.travelMode && formData.city) {
      onGenerate(formData);
    }
  };

  return (
    <Card className="w-full max-w-3xl mx-auto shadow-2xl border-0 bg-white/80 backdrop-blur-sm">
      <CardContent className="p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Passengers */}
            <div className="space-y-2">
              <Label htmlFor="passengers" className="text-sm font-semibold flex items-center gap-2">
                <Users className="w-4 h-4 text-blue-600" />
                Number of Passengers
              </Label>
              <Input
                id="passengers"
                type="number"
                min="1"
                placeholder="e.g., 2"
                value={formData.passengers}
                onChange={(e) => setFormData({ ...formData, passengers: e.target.value })}
                className="border-gray-300 focus:border-blue-500 transition-colors"
                required
              />
            </div>

            {/* Budget */}
            <div className="space-y-2">
              <Label htmlFor="budget" className="text-sm font-semibold flex items-center gap-2">
                <IndianRupee className="w-4 h-4 text-green-600" />
                Budget (₹)
              </Label>
              <Input
                id="budget"
                type="number"
                min="1000"
                placeholder="e.g., 25000"
                value={formData.budget}
                onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                className="border-gray-300 focus:border-blue-500 transition-colors"
                required
              />
            </div>

            {/* Days */}
            <div className="space-y-2">
              <Label htmlFor="days" className="text-sm font-semibold flex items-center gap-2">
                <Calendar className="w-4 h-4 text-purple-600" />
                Number of Days
              </Label>
              <Input
                id="days"
                type="number"
                min="1"
                placeholder="e.g., 5"
                value={formData.days}
                onChange={(e) => setFormData({ ...formData, days: e.target.value })}
                className="border-gray-300 focus:border-blue-500 transition-colors"
                required
              />
            </div>

            {/* Travel Mode */}
            <div className="space-y-2">
              <Label htmlFor="travelMode" className="text-sm font-semibold flex items-center gap-2">
                <Train className="w-4 h-4 text-orange-600" />
                Travel Mode
              </Label>
              <Select onValueChange={(value) => setFormData({ ...formData, travelMode: value })} required>
                <SelectTrigger className="border-gray-300 focus:border-blue-500 transition-colors">
                  <SelectValue placeholder="Select mode" />
                </SelectTrigger>
                <SelectContent>
                  {travelModes.map((mode) => (
                    <SelectItem key={mode.value} value={mode.value}>
                      {mode.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Current City */}
            <div className="space-y-2">
              <Label htmlFor="city" className="text-sm font-semibold flex items-center gap-2">
                <MapPin className="w-4 h-4 text-red-600" />
                Current City
              </Label>
              <Select onValueChange={handleCityChange} required>
                <SelectTrigger className="border-gray-300 focus:border-blue-500 transition-colors">
                  <SelectValue placeholder="Select your city" />
                </SelectTrigger>
                <SelectContent className="max-h-60">
                  {indianCities.map((city) => (
                    <SelectItem key={city.city} value={city.city}>
                      {city.city}, {city.state}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* State (Auto-filled) */}
            <div className="space-y-2">
              <Label htmlFor="state" className="text-sm font-semibold">
                State
              </Label>
              <Input
                id="state"
                value={formData.state}
                placeholder="Auto-filled"
                className="border-gray-300 bg-gray-50"
                readOnly
              />
            </div>
          </div>

          <Button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold py-6 text-lg shadow-lg transition-all duration-300 hover:shadow-xl"
            disabled={loading}
          >
            {loading ? 'Generating Your Perfect Trip...' : 'Generate Travel Plan'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};

export default TravelForm;