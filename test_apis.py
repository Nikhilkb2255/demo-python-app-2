import requests
import json

BASE_URL = "http://localhost:8000/api"
V1_URL = f"{BASE_URL}/v1"

def test_api(name, url, method="GET", data=None):
    print(f"\n--- Testing {name} ---")
    print(f"URL: {url}")
    try:
        if method == "GET":
            response = requests.get(url)
        elif method == "POST":
            response = requests.post(url, json=data)
        
        print(f"Status Code: {response.status_code}")
        if response.status_code == 200:
            print("Success!")
            # Print first few items if it's a list
            resp_json = response.json()
            if isinstance(resp_json, list):
                print(f"Items found: {len(resp_json)}")
                if len(resp_json) > 0:
                    print("First item preview:")
                    print(json.dumps(resp_json[0], indent=2))
            elif isinstance(resp_json, dict) and "results" in resp_json:
                print(f"Total count: {resp_json['count']}")
            else:
                print(json.dumps(resp_json, indent=2))
        else:
            print(f"Error: {response.text}")
    except Exception as e:
        print(f"Failed to connect: {e}")

if __name__ == "__main__":
    print("Django API Test Script")
    print("Make sure the backend is running at http://localhost:8000")
    
    test_api("Health Check", f"{BASE_URL}/health/")
    test_api("Products List", f"{V1_URL}/products/")
    test_api("Categories List", f"{V1_URL}/categories/")
    test_api("Blog Posts List", f"{V1_URL}/blog-posts/")

    # Example of nested filtering
    test_api("Products in Category 1", f"{V1_URL}/products/?category=1")
