import os
from google import genai
from google.genai import types

api_key = os.environ.get("GEMINI_API_KEY")
if not api_key:
    raise RuntimeError("Set GEMINI_API_KEY before running this example.")


def add(a: float, b: float) -> float:
    """Add two numbers together."""
    print(f"\n[Debug: Running REAL Python code: add(a={a}, b={b})]")
    return a + b


client = genai.Client(api_key=api_key)
prompt = "What is 45 + 13? Use the add tool to calculate it, then explain the result."
print(f"User: {prompt}")
print("--- Sending to Gemini (with tools)... ---")

# Gemini automatically invokes this Python function and sends its result back
# to the model before returning the final text response.
response = client.models.generate_content(
    model="gemini-2.5-flash",
    contents=prompt,
    config=types.GenerateContentConfig(tools=[add]),
)
print("\n--- Final Answer from Gemini: ---")
print(response.text)
