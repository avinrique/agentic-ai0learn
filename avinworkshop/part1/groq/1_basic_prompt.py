import os
from openai import OpenAI

api_key = os.environ.get("GROQ_API_KEY")
if not api_key:
    raise RuntimeError("Set GROQ_API_KEY before running this example.")

client = OpenAI(base_url="https://api.groq.com/openai/v1", api_key=api_key)
print("Sending a basic prompt to Groq...")
response = client.chat.completions.create(
    model="openai/gpt-oss-20b",
    messages=[{"role": "user", "content": "Write a funny 3-line poem about AI and pizza."}],
)
print("\nGroq's Response:")
print(response.choices[0].message.content)
