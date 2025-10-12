# AI Travel Planner - Backend Integration Contract

## API Contracts

### POST /api/travel/generate
Generate AI-powered travel plan based on user inputs

**Request Body:**
```json
{
  "passengers": 2,
  "budget": 25000,
  "days": 5,
  "travel_mode": "train",
  "city": "Mumbai",
  "state": "Maharashtra"
}
```

**Response:**
```json
{
  "destination": "Goa",
  "reason": "Perfect beach destination...",
  "dishes": ["Fish Curry Rice", "Prawn Balchão"...],
  "accommodation": {
    "budget": "Beach huts...",
    "mid": "3-star hotels...",
    "luxury": "5-star resorts..."
  },
  "language": "Konkani (primary)...",
  "attractions": ["Baga Beach", "Old Goa churches"...],
  "bestTime": "November to February...",
  "estimatedCost": "Total cost for 2 people..."
}
```

## Mocked Data (to be replaced)

**File:** `/app/frontend/src/mock/mock.js`
- `mockTravelPlan` - Sample Goa travel plan (will be replaced with real AI-generated data)

## Backend Implementation

### 1. Install Dependencies
```bash
pip install emergentintegrations --extra-index-url https://d33sy5i8bnduwe.cloudfront.net/simple/
```

### 2. Environment Variables
Add to `/app/backend/.env`:
```
EMERGENT_LLM_KEY=sk-emergent-f005bF9B37a7d56E5E
```

### 3. LLM Integration
- Use `emergentintegrations.llm.chat.LlmChat`
- Model: `gpt-4o-mini` (default)
- Provider: `openai`
- System message: Act as friendly Indian travel guide AI

### 4. Backend Route
- Create `/api/travel/generate` endpoint
- Parse user inputs
- Create travel planning prompt
- Call LLM with structured prompt
- Parse LLM response into JSON format
- Return structured travel plan

## Frontend-Backend Integration

### Changes to Frontend Files

**File:** `/app/frontend/src/pages/TravelPlanner.jsx`
- Replace mock API call with real axios POST to `${API}/travel/generate`
- Remove setTimeout simulation
- Handle real API response and errors

**Changes:**
```javascript
// Before (mock):
setTimeout(() => {
  setTravelPlan(mockTravelPlan);
  setLoading(false);
}, 2000);

// After (real API):
const response = await axios.post(`${API}/travel/generate`, formData);
setTravelPlan(response.data);
setLoading(false);
```

## Prompt Engineering Strategy

The AI prompt should include:
1. Context: User's location, budget, passengers, days, travel mode
2. Instructions: Suggest best destination with specific details
3. Output format: Clear structure for destination, dishes, accommodation, language, attractions, timing, cost
4. Tone: Friendly, enthusiastic, practical

## Error Handling
- Frontend: Display error toast if API fails
- Backend: Validate inputs, handle LLM errors, return proper error messages
