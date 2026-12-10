import os
from openai import OpenAI

api_key = os.environ.get("GROQ_API_KEY")
if not api_key:
    raise RuntimeError("Set GROQ_API_KEY before running this example.")

client = OpenAI(base_url="https://api.groq.com/openai/v1", api_key=api_key)
print("Teaching Groq sentiment analysis with examples...")
messages = [
    {"role": "system", "content": "You are a sentiment classifier. Respond with only 'Positive', 'Negative', or 'Neutral'."},
    {"role": "user", "content": "I love this product!"},
    {"role": "assistant", "content": "Positive"},
    {"role": "user", "content": "This is terrible."},
    {"role": "assistant", "content": "Negative"},
    {"role": "user", "content": "It's okay, not great."},
]
response = client.chat.completions.create(model="openai/gpt-oss-20b", messages=messages)
print("\nGroq's classification for 'It's okay, not great.':")
print(response.choices[0].message.content)
