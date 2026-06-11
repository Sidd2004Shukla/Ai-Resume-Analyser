import os
import requests
from dotenv import load_dotenv

load_dotenv()
BRIGHT_DATA_API_KEY = os.getenv("BRIGHT_DATA_API_KEY")
BRIGHT_DATA_DATASET_ID = os.getenv("BRIGHT_DATA_DATASET_ID", "gd_l1vsh664197as6562c")

def fetch_bright_data(linkedin_url):
    if not BRIGHT_DATA_API_KEY or BRIGHT_DATA_API_KEY == "your_bright_data_api_token_here":
        return {"error": "Bright Data API Token not configured"}

    dataset_id = BRIGHT_DATA_DATASET_ID
    url = f"https://api.brightdata.com/datasets/v3/trigger?dataset_id={dataset_id}&include_errors=true"
    
    token = BRIGHT_DATA_API_KEY.strip() if BRIGHT_DATA_API_KEY else ""
    
    headers = {
        "Authorization": f"Bearer {token}",
        "Content-Type": "application/json"
    }
    payload = [{"url": linkedin_url}]

    try:
        response = requests.post(url, headers=headers, json=payload)
        
        if response.status_code == 200:
            scrape_url = f"https://api.brightdata.com/datasets/v3/scrape?dataset_id={dataset_id}"
            scrape_response = requests.post(scrape_url, headers=headers, json=payload)
            if scrape_response.status_code == 200:
                return scrape_response.json()
            return {"error": f"Bright Data Scrape Error: {scrape_response.status_code}"}
        elif response.status_code == 401:
            try:
                err_json = response.json()
                return {"error": f"Bright Data Auth Error (401): {err_json.get('error', 'Unauthorized')}"}
            except:
                return {"error": "Invalid Bright Data API Token (401)"}
        else:
            try:
                err_json = response.json()
                return {"error": f"Bright Data API Error ({response.status_code}): {err_json.get('error', 'Unknown')}"}
            except:
                return {"error": f"Bright Data API Error: {response.status_code}"}
    except Exception as e:
        return {"error": str(e)}
