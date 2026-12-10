import json
import os
from openai import OpenAI

api_key = os.environ.get("GROQ_API_KEY")
if not api_key:
    raise RuntimeError("Set GROQ_API_KEY before running this example.")


def add(a, b):
    """Add two numbers together."""
    print(f"\n[Debug: Running REAL Python code: add(a={a}, b={b})]")
    return a + b


tools = [{"type": "function", "function": {"name": "add", "description": "Add two numbers together", "parameters": {"type": "object", "properties": {"a": {"type": "number"}, "b": {"type": "number"}}, "required": ["a", "b"]}}}]
client = OpenAI(base_url="https://api.groq.com/openai/v1", api_key=api_key)
messages = [{"role": "user", "content": "What is 45 + 13?"}]
print(f"User: {messages[0]['content']}")
response = client.chat.completions.create(model="openai/gpt-oss-20b", messages=messages, tools=tools, tool_choice="auto")
message = response.choices[0].message
messages.append(message)

if message.tool_calls:
    tool_call = message.tool_calls[0]
    arguments = json.loads(tool_call.function.arguments)
    print(f"--- Groq called: {tool_call.function.name} ---")
    result = add(**arguments)
    messages.append({"role": "tool", "tool_call_id": tool_call.id, "content": str(result)})
    final_response = client.chat.completions.create(model="openai/gpt-oss-20b", messages=messages)
    print("\n--- Final Answer from Groq: ---")
    print(final_response.choices[0].message.content)
else:
    print("\n--- Final Answer from Groq: ---")
    print(message.content)
