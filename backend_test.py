#!/usr/bin/env python3
"""
Backend API Testing Script for Portfolio Application
Tests the FastAPI backend endpoints as specified in the review request.
"""

import requests
import json
import time
import re
import uuid
from datetime import datetime

# Base URL for backend API
BASE_URL = "http://localhost:8001"

def is_valid_uuid4(uuid_string):
    """Check if a string is a valid UUID v4"""
    try:
        uuid_obj = uuid.UUID(uuid_string, version=4)
        return str(uuid_obj) == uuid_string
    except ValueError:
        return False

def test_health_endpoint():
    """Test GET /api/health endpoint"""
    print("=" * 60)
    print("TEST 1: GET /api/health")
    print("=" * 60)
    
    url = f"{BASE_URL}/api/health"
    print(f"URL: {url}")
    
    try:
        response = requests.get(url, timeout=10)
        print(f"Status Code: {response.status_code}")
        print(f"Response Headers: {dict(response.headers)}")
        print(f"Response Body: {response.text}")
        
        if response.status_code == 200:
            try:
                data = response.json()
                if data.get("status") == "ok":
                    print("✅ PASS: Health endpoint returned correct response")
                    return True
                else:
                    print(f"❌ FAIL: Expected status='ok', got {data}")
                    return False
            except json.JSONDecodeError:
                print("❌ FAIL: Response is not valid JSON")
                return False
        else:
            print(f"❌ FAIL: Expected status 200, got {response.status_code}")
            return False
            
    except requests.exceptions.RequestException as e:
        print(f"❌ FAIL: Request failed with error: {e}")
        return False

def test_service_status_endpoint():
    """Test GET /api/service-status endpoint"""
    print("\n" + "=" * 60)
    print("TEST 2: GET /api/service-status")
    print("=" * 60)
    
    url = f"{BASE_URL}/api/service-status"
    print(f"URL: {url}")
    
    try:
        response = requests.get(url, timeout=10)
        print(f"Status Code: {response.status_code}")
        print(f"Response Headers: {dict(response.headers)}")
        print(f"Response Body: {response.text}")
        
        if response.status_code == 200:
            try:
                data = response.json()
                db_configured = data.get("db_configured")
                db_connected = data.get("db_connected")
                
                print(f"db_configured: {db_configured}")
                print(f"db_connected: {db_connected}")
                
                if db_configured is True:
                    print("✅ PASS: db_configured is true")
                    if db_connected is True:
                        print("✅ PASS: db_connected is true - MongoDB connection working")
                        return True
                    else:
                        print("⚠️  WARNING: db_connected is false - MongoDB connection issue")
                        return True  # Still pass as db is configured
                else:
                    print("❌ FAIL: db_configured should be true")
                    return False
                    
            except json.JSONDecodeError:
                print("❌ FAIL: Response is not valid JSON")
                return False
        else:
            print(f"❌ FAIL: Expected status 200, got {response.status_code}")
            return False
            
    except requests.exceptions.RequestException as e:
        print(f"❌ FAIL: Request failed with error: {e}")
        return False

def test_contact_endpoint(retry=True):
    """Test POST /api/contact endpoint"""
    print("\n" + "=" * 60)
    print("TEST 3: POST /api/contact")
    print("=" * 60)
    
    url = f"{BASE_URL}/api/contact"
    print(f"URL: {url}")
    
    # Test data as specified in review request
    test_data = {
        "name": "Dhruv Test",
        "email": "test@example.com",
        "subject": "Hello",
        "message": "Testing contact form"
    }
    
    print(f"Request Body: {json.dumps(test_data, indent=2)}")
    
    headers = {
        "Content-Type": "application/json"
    }
    
    try:
        response = requests.post(url, json=test_data, headers=headers, timeout=10)
        print(f"Status Code: {response.status_code}")
        print(f"Response Headers: {dict(response.headers)}")
        print(f"Response Body: {response.text}")
        
        if response.status_code == 200:
            try:
                data = response.json()
                
                # Check required fields
                required_fields = ["id", "name", "email", "subject", "message", "created_at"]
                missing_fields = [field for field in required_fields if field not in data]
                
                if missing_fields:
                    print(f"❌ FAIL: Missing required fields: {missing_fields}")
                    return False
                
                # Validate UUID
                contact_id = data.get("id")
                if not is_valid_uuid4(contact_id):
                    print(f"❌ FAIL: ID '{contact_id}' is not a valid UUID v4")
                    return False
                else:
                    print(f"✅ PASS: ID '{contact_id}' is a valid UUID v4")
                
                # Validate created_at is ISO format
                try:
                    datetime.fromisoformat(data["created_at"].replace('Z', '+00:00'))
                    print(f"✅ PASS: created_at '{data['created_at']}' is valid ISO format")
                except ValueError:
                    print(f"❌ FAIL: created_at '{data['created_at']}' is not valid ISO format")
                    return False
                
                # Validate echoed fields
                echo_checks = [
                    ("name", test_data["name"]),
                    ("email", test_data["email"]),
                    ("subject", test_data["subject"]),
                    ("message", test_data["message"])
                ]
                
                all_echoed = True
                for field, expected in echo_checks:
                    actual = data.get(field)
                    if actual == expected:
                        print(f"✅ PASS: {field} echoed correctly")
                    else:
                        print(f"❌ FAIL: {field} not echoed correctly. Expected: '{expected}', Got: '{actual}'")
                        all_echoed = False
                
                if all_echoed:
                    print("✅ PASS: All fields echoed correctly")
                    return True
                else:
                    return False
                    
            except json.JSONDecodeError:
                print("❌ FAIL: Response is not valid JSON")
                return False
                
        else:
            print(f"❌ FAIL: Expected status 200, got {response.status_code}")
            
            # Analyze error for common issues
            if response.status_code == 500:
                try:
                    error_data = response.json()
                    error_detail = error_data.get("detail", "")
                    print(f"Error detail: {error_detail}")
                    
                    if "Database" in error_detail or "Mongo" in error_detail:
                        print("🔍 DIAGNOSIS: Likely MongoDB connection issue")
                        print("💡 SUGGESTIONS:")
                        print("   - Check MongoDB Atlas IP whitelist")
                        print("   - Verify MONGO_URL connection string")
                        print("   - Check network connectivity")
                        
                        if retry:
                            print("\n⏳ Retrying after 5 seconds...")
                            time.sleep(5)
                            return test_contact_endpoint(retry=False)
                            
                except json.JSONDecodeError:
                    print("Could not parse error response as JSON")
            
            return False
            
    except requests.exceptions.RequestException as e:
        print(f"❌ FAIL: Request failed with error: {e}")
        print("🔍 DIAGNOSIS: Network connectivity issue")
        print("💡 SUGGESTIONS:")
        print("   - Check if backend server is running")
        print("   - Verify BASE_URL is correct")
        print("   - Check firewall/network settings")
        
        if retry:
            print("\n⏳ Retrying after 5 seconds...")
            time.sleep(5)
            return test_contact_endpoint(retry=False)
            
        return False

def main():
    """Run all backend API tests"""
    print("🚀 Starting Backend API Tests")
    print(f"Base URL: {BASE_URL}")
    print(f"Test Time: {datetime.now().isoformat()}")
    
    results = []
    
    # Test 1: Health endpoint
    results.append(("Health Endpoint", test_health_endpoint()))
    
    # Test 2: Service status endpoint
    results.append(("Service Status Endpoint", test_service_status_endpoint()))
    
    # Test 3: Contact endpoint
    results.append(("Contact Endpoint", test_contact_endpoint()))
    
    # Summary
    print("\n" + "=" * 60)
    print("TEST SUMMARY")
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
        print("⚠️  Some tests failed. Check logs above for details.")
        return False

if __name__ == "__main__":
    success = main()
    exit(0 if success else 1)