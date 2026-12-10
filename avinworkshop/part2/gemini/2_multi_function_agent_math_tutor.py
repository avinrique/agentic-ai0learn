import os
from google import genai
from google.genai import types

api_key = os.environ.get("GEMINI_API_KEY")
if not api_key:
    raise RuntimeError("Set GEMINI_API_KEY before running this example.")


def add(a: float, b: float) -> float:
    """Add two numbers together."""
    print(f"\n[Debug: add(a={a}, b={b})]")
    return a + b


def subtract(a: float, b: float) -> float:
    """Subtract b from a."""
    print(f"\n[Debug: subtract(a={a}, b={b})]")
    return a - b


def multiply(a: float, b: float) -> float:
    """Multiply two numbers together."""
    print(f"\n[Debug: multiply(a={a}, b={b})]")
    return a * b


def divide(a: float, b: float) -> float | str:
    """Divide a by b. Returns an error message when b is zero."""
    print(f"\n[Debug: divide(a={a}, b={b})]")
    return "Error: Cannot divide by zero." if b == 0 else a / b


client = genai.Client(api_key=api_key)
prompt = "What is (50 * 2) - 15? Use the available tools, then explain simply."
print(f"User: {prompt}")
response = client.models.generate_content(
    model="gemini-2.5-flash",
    contents=prompt,
    config=types.GenerateContentConfig(
        system_instruction="You are a friendly math tutor. Use your available tools to solve math problems, then explain the result in simple English.",
        tools=[add, subtract, multiply, divide],
    ),
)
print("\n--- Final Answer from Gemini: ---")
print(response.text)
