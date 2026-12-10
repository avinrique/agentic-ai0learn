import os
from google import genai
from google.genai import types

api_key = os.environ.get("GEMINI_API_KEY")
if not api_key:
    raise RuntimeError("Set GEMINI_API_KEY before running this example.")

client = genai.Client(api_key=api_key)
print("Asking Gemini for structured JSON output...")
response = client.models.generate_content(
    model="gemini-2.5-flash",
    contents="Give me 3 Python interview questions in JSON format. Use the keys: 'question' and 'difficulty'.",
    config=types.GenerateContentConfig(
        system_instruction="You are a helpful assistant that only responds in valid JSON.",
        response_mime_type="application/json",
    ),
)
print("\nGemini's JSON Response:")
print(response.text)
