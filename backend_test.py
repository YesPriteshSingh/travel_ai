#!/usr/bin/env python3
"""
Backend API Testing for AI Travel Planner
Tests the /api/travel/generate endpoint with various scenarios
"""

import requests
import json
import time
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv('/app/frontend/.env')

# Get backend URL from environment
BACKEND_URL = os.environ.get('REACT_APP_BACKEND_URL', 'http://localhost:8001')
API_BASE = f"{BACKEND_URL}/api"

def test_travel_generate_valid_request():
    """Test the travel generation endpoint with valid data"""
    print("🧪 Testing POST /api/travel/generate with valid request...")
    
    # Test data as specified in the review request
    test_data = {
        "passengers": 2,
        "budget": 25000,
        "days": 5,
        "travel_mode": "train",
        "city": "Mumbai",
        "state": "Maharashtra"
    }
    
    start_time = time.time()
    
    try:
        response = requests.post(
            f"{API_BASE}/travel/generate",
            json=test_data,
            timeout=30  # Allow up to 30 seconds for AI generation
        )
        
        end_time = time.time()
        response_time = end_time - start_time
        
        print(f"⏱️  Response time: {response_time:.2f} seconds")
        
        # Check response status
        if response.status_code != 200:
            print(f"❌ FAILED: Expected status 200, got {response.status_code}")
            print(f"Response: {response.text}")
            return False
        
        # Check response time
        if response_time > 15:
            print(f"⚠️  WARNING: Response time ({response_time:.2f}s) exceeds 15 seconds")
        
        # Parse JSON response
        try:
            data = response.json()
        except json.JSONDecodeError:
            print("❌ FAILED: Response is not valid JSON")
            print(f"Response: {response.text}")
            return False
        
        # Verify required fields
        required_fields = [
            'destination', 'reason', 'dishes', 'accommodation', 
            'language', 'attractions', 'bestTime', 'estimatedCost'
        ]
        
        missing_fields = []
        for field in required_fields:
            if field not in data:
                missing_fields.append(field)
        
        if missing_fields:
            print(f"❌ FAILED: Missing required fields: {missing_fields}")
            return False
        
        # Verify data types and structure
        validation_errors = []
        
        # Check destination (string)
        if not isinstance(data['destination'], str) or not data['destination'].strip():
            validation_errors.append("destination must be a non-empty string")
        
        # Check reason (string)
        if not isinstance(data['reason'], str) or not data['reason'].strip():
            validation_errors.append("reason must be a non-empty string")
        
        # Check dishes (array of 5 strings)
        if not isinstance(data['dishes'], list):
            validation_errors.append("dishes must be an array")
        elif len(data['dishes']) != 5:
            validation_errors.append(f"dishes must contain exactly 5 items, got {len(data['dishes'])}")
        elif not all(isinstance(dish, str) and dish.strip() for dish in data['dishes']):
            validation_errors.append("all dishes must be non-empty strings")
        
        # Check accommodation (object with budget, mid, luxury fields)
        if not isinstance(data['accommodation'], dict):
            validation_errors.append("accommodation must be an object")
        else:
            acc_required = ['budget', 'mid', 'luxury']
            for acc_field in acc_required:
                if acc_field not in data['accommodation']:
                    validation_errors.append(f"accommodation missing {acc_field} field")
                elif not isinstance(data['accommodation'][acc_field], str) or not data['accommodation'][acc_field].strip():
                    validation_errors.append(f"accommodation.{acc_field} must be a non-empty string")
        
        # Check language (string)
        if not isinstance(data['language'], str) or not data['language'].strip():
            validation_errors.append("language must be a non-empty string")
        
        # Check attractions (array of 6 strings)
        if not isinstance(data['attractions'], list):
            validation_errors.append("attractions must be an array")
        elif len(data['attractions']) != 6:
            validation_errors.append(f"attractions must contain exactly 6 items, got {len(data['attractions'])}")
        elif not all(isinstance(attraction, str) and attraction.strip() for attraction in data['attractions']):
            validation_errors.append("all attractions must be non-empty strings")
        
        # Check bestTime (string)
        if not isinstance(data['bestTime'], str) or not data['bestTime'].strip():
            validation_errors.append("bestTime must be a non-empty string")
        
        # Check estimatedCost (string)
        if not isinstance(data['estimatedCost'], str) or not data['estimatedCost'].strip():
            validation_errors.append("estimatedCost must be a non-empty string")
        
        if validation_errors:
            print("❌ FAILED: Validation errors:")
            for error in validation_errors:
                print(f"  - {error}")
            return False
        
        # Print successful response summary
        print("✅ SUCCESS: Valid travel plan generated")
        print(f"📍 Destination: {data['destination']}")
        print(f"🍽️  Dishes: {len(data['dishes'])} items")
        print(f"🏨 Accommodation: {', '.join(data['accommodation'].keys())}")
        print(f"🎯 Attractions: {len(data['attractions'])} items")
        print(f"💰 Estimated Cost: {data['estimatedCost']}")
        
        return True
        
    except requests.exceptions.Timeout:
        print("❌ FAILED: Request timed out (>30 seconds)")
        return False
    except requests.exceptions.ConnectionError:
        print("❌ FAILED: Could not connect to backend server")
        return False
    except Exception as e:
        print(f"❌ FAILED: Unexpected error: {e}")
        return False

def test_travel_generate_invalid_requests():
    """Test error handling with invalid/missing fields"""
    print("\n🧪 Testing error handling with invalid requests...")
    
    test_cases = [
        {
            "name": "Missing passengers field",
            "data": {
                "budget": 25000,
                "days": 5,
                "travel_mode": "train",
                "city": "Mumbai",
                "state": "Maharashtra"
            },
            "expected_status": 422
        },
        {
            "name": "Invalid passengers type",
            "data": {
                "passengers": "two",
                "budget": 25000,
                "days": 5,
                "travel_mode": "train",
                "city": "Mumbai",
                "state": "Maharashtra"
            },
            "expected_status": 422
        },
        {
            "name": "Missing budget field",
            "data": {
                "passengers": 2,
                "days": 5,
                "travel_mode": "train",
                "city": "Mumbai",
                "state": "Maharashtra"
            },
            "expected_status": 422
        },
        {
            "name": "Empty request body",
            "data": {},
            "expected_status": 422
        }
    ]
    
    success_count = 0
    
    for test_case in test_cases:
        print(f"  Testing: {test_case['name']}")
        
        try:
            response = requests.post(
                f"{API_BASE}/travel/generate",
                json=test_case['data'],
                timeout=10
            )
            
            if response.status_code == test_case['expected_status']:
                print(f"    ✅ Correctly returned status {response.status_code}")
                success_count += 1
            else:
                print(f"    ❌ Expected status {test_case['expected_status']}, got {response.status_code}")
                
        except Exception as e:
            print(f"    ❌ Error: {e}")
    
    print(f"\n📊 Error handling tests: {success_count}/{len(test_cases)} passed")
    return success_count == len(test_cases)

def test_backend_health():
    """Test basic backend connectivity"""
    print("🧪 Testing backend health...")
    
    try:
        response = requests.get(f"{API_BASE}/", timeout=5)
        if response.status_code == 200:
            print("✅ Backend is responding")
            return True
        else:
            print(f"❌ Backend returned status {response.status_code}")
            return False
    except Exception as e:
        print(f"❌ Backend health check failed: {e}")
        return False

def main():
    """Run all backend tests"""
    print("🚀 Starting AI Travel Planner Backend Tests")
    print(f"🔗 Backend URL: {BACKEND_URL}")
    print("=" * 60)
    
    results = []
    
    # Test backend health
    results.append(("Backend Health", test_backend_health()))
    
    # Test valid travel generation
    results.append(("Valid Travel Generation", test_travel_generate_valid_request()))
    
    # Test error handling
    results.append(("Error Handling", test_travel_generate_invalid_requests()))
    
    # Summary
    print("\n" + "=" * 60)
    print("📋 TEST SUMMARY")
    print("=" * 60)
    
    passed = 0
    total = len(results)
    
    for test_name, result in results:
        status = "✅ PASS" if result else "❌ FAIL"
        print(f"{test_name}: {status}")
        if result:
            passed += 1
    
    print(f"\nOverall: {passed}/{total} tests passed")
    
    if passed == total:
        print("🎉 All tests passed!")
        return True
    else:
        print("⚠️  Some tests failed - check logs above")
        return False

if __name__ == "__main__":
    success = main()
    exit(0 if success else 1)