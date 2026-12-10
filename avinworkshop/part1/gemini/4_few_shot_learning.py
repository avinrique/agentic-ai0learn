import os
from google import genai
from google.genai import types

api_key = os.environ.get("GEMINI_API_KEY")
if not api_key:
    raise RuntimeError("Set GEMINI_API_KEY before running this example.")

client = genai.Client(api_key=api_key)
print("Teaching Gemini sentiment analysis with examples...")
contents = [
    types.Content(role="user", parts=[types.Part(text="I love this product!")]),
    types.Content(role="model", parts=[types.Part(text="Positive")]),
    types.Content(role="user", parts=[types.Part(text="This is terrible.")]),
    types.Content(role="model", parts=[types.Part(text="Negative")]),
    types.Content(role="user", parts=[types.Part(text="It's okay, not great.")]),
]
response = client.models.generate_content(
    model="gemini-2.5-flash",
    contents=contents,
    config=types.GenerateContentConfig(
        system_instruction="You are a sentiment classifier. Respond with only 'Positive', 'Negative', or 'Neutral'."
    ),
)
print("\nGemini's classification for 'It's okay, not great.':")
print(response.text)
