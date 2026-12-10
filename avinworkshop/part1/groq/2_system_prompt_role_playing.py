import os
from openai import OpenAI

api_key = os.environ.get("GROQ_API_KEY")
if not api_key:
    raise RuntimeError("Set GROQ_API_KEY before running this example.")

client = OpenAI(base_url="https://api.groq.com/openai/v1", api_key=api_key)
print("Using a system prompt to set Groq's role...")
response = client.chat.completions.create(
    model="openai/gpt-oss-20b",
    messages=[
        {"role": "system", "content": "You are a friendly Python tutor."},
        {"role": "user", "content": "Explain what a list comprehension is with an example."},
    ],
)
print("\nPython Tutor's Response:")
print(response.choices[0].message.content)
