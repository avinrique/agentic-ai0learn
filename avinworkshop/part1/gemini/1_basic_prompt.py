import os
from google import genai

api_key = os.environ.get("GEMINI_API_KEY")
if not api_key:
    raise RuntimeError("Set GEMINI_API_KEY before running this example.")

client = genai.Client(api_key=api_key)
print("Sending a basic prompt to Gemini...")
response = client.models.generate_content(
    model="gemini-2.5-flash",
    contents="Write a funny 3-line poem about AI and pizza.",
)
print("\nGemini's Response:")
print(response.text)
