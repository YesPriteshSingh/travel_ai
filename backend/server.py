from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Dict, Optional
import uuid
from datetime import datetime, timezone
import json
from emergentintegrations.llm.chat import LlmChat, UserMessage

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# Define Models
class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")  # Ignore MongoDB's _id field
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class StatusCheckCreate(BaseModel):
    client_name: str

class TravelRequest(BaseModel):
    passengers: int
    budget: int
    days: int
    travel_mode: str
    city: str
    state: str

class AccommodationDetails(BaseModel):
    budget: str
    mid: str
    luxury: str

class TravelPlanResponse(BaseModel):
    destination: str
    reason: str
    dishes: List[str]
    accommodation: AccommodationDetails
    language: str
    attractions: List[str]
    bestTime: str
    estimatedCost: str

# Add your routes to the router instead of directly to app
@api_router.get("/")
async def root():
    return {"message": "Hello World"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.model_dump()
    status_obj = StatusCheck(**status_dict)
    
    # Convert to dict and serialize datetime to ISO string for MongoDB
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    
    _ = await db.status_checks.insert_one(doc)
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    # Exclude MongoDB's _id field from the query results
    status_checks = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    
    # Convert ISO string timestamps back to datetime objects
    for check in status_checks:
        if isinstance(check['timestamp'], str):
            check['timestamp'] = datetime.fromisoformat(check['timestamp'])
    
    return status_checks

@api_router.post("/travel/generate", response_model=TravelPlanResponse)
async def generate_travel_plan(request: TravelRequest):
    try:
        # Get LLM API key
        llm_key = os.environ.get('EMERGENT_LLM_KEY')
        if not llm_key:
            raise HTTPException(status_code=500, detail="LLM API key not configured")
        
        # Create comprehensive travel planning prompt
        prompt = f"""You are a friendly and knowledgeable Indian travel guide AI. 

Based on the following traveler information:
- Number of passengers: {request.passengers}
- Total budget: ₹{request.budget}
- Number of days: {request.days}
- Preferred travel mode: {request.travel_mode}
- Starting from: {request.city}, {request.state}

Please suggest the BEST destination in India to visit that fits their budget and timeframe.

Provide a comprehensive travel plan with the following details in JSON format:

{{
  "destination": "Name of the recommended place",
  "reason": "2-3 sentences explaining why this destination is perfect for their requirements",
  "dishes": ["Dish 1 - Description", "Dish 2 - Description", "Dish 3 - Description", "Dish 4 - Description", "Dish 5 - Description"],
  "accommodation": {{
    "budget": "Budget accommodation options with price range per night",
    "mid": "Mid-range accommodation options with price range per night",
    "luxury": "Luxury accommodation options with price range per night"
  }},
  "language": "Languages spoken in the destination with details",
  "attractions": ["Attraction 1", "Attraction 2", "Attraction 3", "Attraction 4", "Attraction 5", "Attraction 6"],
  "bestTime": "Best time to visit with weather details and seasonal information",
  "estimatedCost": "Total estimated cost breakdown for {request.passengers} people for {request.days} days including stay, food, and local transport"
}}

Important: Return ONLY the JSON object, no additional text before or after."""

        # Initialize LLM chat
        chat = LlmChat(
            api_key=llm_key,
            session_id=f"travel-{uuid.uuid4()}",
            system_message="You are a helpful Indian travel planning assistant. Always respond with valid JSON only."
        ).with_model("openai", "gpt-4o-mini")
        
        # Send message to LLM
        user_message = UserMessage(text=prompt)
        response = await chat.send_message(user_message)
        
        logger.info(f"LLM Response: {response}")
        
        # Parse JSON response
        try:
            # Clean response - remove markdown code blocks if present
            clean_response = response.strip()
            if clean_response.startswith("```json"):
                clean_response = clean_response[7:]
            if clean_response.startswith("```"):
                clean_response = clean_response[3:]
            if clean_response.endswith("```"):
                clean_response = clean_response[:-3]
            clean_response = clean_response.strip()
            
            travel_data = json.loads(clean_response)
            
            # Validate and structure the response
            accommodation = AccommodationDetails(
                budget=travel_data["accommodation"]["budget"],
                mid=travel_data["accommodation"]["mid"],
                luxury=travel_data["accommodation"]["luxury"]
            )
            
            travel_plan = TravelPlanResponse(
                destination=travel_data["destination"],
                reason=travel_data["reason"],
                dishes=travel_data["dishes"],
                accommodation=accommodation,
                language=travel_data["language"],
                attractions=travel_data["attractions"],
                bestTime=travel_data["bestTime"],
                estimatedCost=travel_data["estimatedCost"]
            )
            
            return travel_plan
            
        except json.JSONDecodeError as e:
            logger.error(f"Failed to parse LLM response as JSON: {e}")
            logger.error(f"Response was: {response}")
            raise HTTPException(status_code=500, detail="Failed to parse AI response")
        except KeyError as e:
            logger.error(f"Missing expected key in LLM response: {e}")
            raise HTTPException(status_code=500, detail="Invalid AI response format")
            
    except Exception as e:
        logger.error(f"Error generating travel plan: {e}")
        raise HTTPException(status_code=500, detail=str(e))

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()