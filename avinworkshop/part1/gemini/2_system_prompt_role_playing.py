import os
from google import genai
from google.genai import types

api_key = os.environ.get("GEMINI_API_KEY")
if not api_key:
    raise RuntimeError("Set GEMINI_API_KEY before running this example.")

client = genai.Client(api_key=api_key)
print("Using a system prompt to set Gemini's role...")
response = client.models.generate_content(
    model="gemini-2.5-flash",
    contents="Explain what a list comprehension is with an example.",
    config=types.GenerateContentConfig(system_instruction="You are a friendly Python tutor."),
)
print("\nPython Tutor's Response:")
print(response.text)
