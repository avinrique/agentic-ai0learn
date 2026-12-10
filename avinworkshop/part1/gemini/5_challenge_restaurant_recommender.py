import json
import os
from google import genai
from google.genai import types

api_key = os.environ.get("GEMINI_API_KEY")
if not api_key:
    raise RuntimeError("Set GEMINI_API_KEY before running this example.")

client = genai.Client(api_key=api_key)
print("Calling the Restaurant Recommender Bot (Bangalore)...")
response = client.models.generate_content(
    model="gemini-2.5-flash",
    contents="""Find 3 great South Indian restaurants in Bangalore, India.
The JSON output should be a list called \"recommendations\".
Each item must contain \"name\" and \"reason\".""",
    config=types.GenerateContentConfig(
        system_instruction="You are a helpful restaurant recommender. Reply in valid JSON.",
        response_mime_type="application/json",
    ),
)
raw_json = response.text
print("\n--- Gemini's Raw JSON Response ---")
print(raw_json)
print("\n--- Gemini's Pretty JSON Response ---")
try:
    print(json.dumps(json.loads(raw_json), indent=2))
except json.JSONDecodeError:
    print("Gemini did not return valid JSON.")
