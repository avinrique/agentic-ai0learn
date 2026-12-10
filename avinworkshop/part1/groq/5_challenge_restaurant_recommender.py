import json
import os
from openai import OpenAI

api_key = os.environ.get("GROQ_API_KEY")
if not api_key:
    raise RuntimeError("Set GROQ_API_KEY before running this example.")

client = OpenAI(base_url="https://api.groq.com/openai/v1", api_key=api_key)
print("Calling the Restaurant Recommender Bot (Bangalore)...")
response = client.chat.completions.create(
    model="openai/gpt-oss-20b",
    messages=[
        {"role": "system", "content": "You are a helpful restaurant recommender. Reply in valid JSON."},
        {"role": "user", "content": "Find 3 great South Indian restaurants in Bangalore, India. Return a JSON object with a recommendations list; each item needs name and reason."},
    ],
    response_format={"type": "json_object"},
)
raw_json = response.choices[0].message.content
print("\n--- Groq's Raw JSON Response ---")
print(raw_json)
print("\n--- Groq's Pretty JSON Response ---")
try:
    print(json.dumps(json.loads(raw_json), indent=2))
except json.JSONDecodeError:
    print("Groq did not return valid JSON.")
