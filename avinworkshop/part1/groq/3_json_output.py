import os
from openai import OpenAI

api_key = os.environ.get("GROQ_API_KEY")
if not api_key:
    raise RuntimeError("Set GROQ_API_KEY before running this example.")

client = OpenAI(base_url="https://api.groq.com/openai/v1", api_key=api_key)
print("Asking Groq for structured JSON output...")
response = client.chat.completions.create(
    model="openai/gpt-oss-20b",
    messages=[
        {"role": "system", "content": "You are a helpful assistant that only responds in valid JSON."},
        {"role": "user", "content": "Give me 3 Python interview questions in JSON format. Use the keys: 'question' and 'difficulty'."},
    ],
    response_format={"type": "json_object"},
)
print("\nGroq's JSON Response:")
print(response.choices[0].message.content)
