import json
import os
from openai import OpenAI

api_key = os.environ.get("GROQ_API_KEY")
if not api_key:
    raise RuntimeError("Set GROQ_API_KEY before running this example.")


def add(a, b):
    """Add two numbers together."""
    print(f"\n[Debug: add(a={a}, b={b})]")
    return a + b


def subtract(a, b):
    """Subtract b from a."""
    print(f"\n[Debug: subtract(a={a}, b={b})]")
    return a - b


def multiply(a, b):
    """Multiply two numbers together."""
    print(f"\n[Debug: multiply(a={a}, b={b})]")
    return a * b


def divide(a, b):
    """Divide a by b."""
    print(f"\n[Debug: divide(a={a}, b={b})]")
    return "Error: Cannot divide by zero." if b == 0 else a / b


def tool(name, description):
    return {"type": "function", "function": {"name": name, "description": description, "parameters": {"type": "object", "properties": {"a": {"type": "number"}, "b": {"type": "number"}}, "required": ["a", "b"]}}}


tools = [tool("add", "Add two numbers"), tool("subtract", "Subtract b from a"), tool("multiply", "Multiply two numbers"), tool("divide", "Divide a by b")]
available_functions = {"add": add, "subtract": subtract, "multiply": multiply, "divide": divide}
client = OpenAI(base_url="https://api.groq.com/openai/v1", api_key=api_key)
messages = [
    {"role": "system", "content": "You are a friendly math tutor. Use your available tools to solve math problems, then explain the result in simple English."},
    {"role": "user", "content": "What is (50 * 2) - 15?"},
]

while True:
    response = client.chat.completions.create(model="openai/gpt-oss-20b", messages=messages, tools=tools, tool_choice="auto")
    message = response.choices[0].message
    messages.append(message)
    if not message.tool_calls:
        print("\n--- Final Answer from Groq: ---")
        print(message.content)
        break
    for tool_call in message.tool_calls:
        arguments = json.loads(tool_call.function.arguments)
        function_name = tool_call.function.name
        result = available_functions[function_name](**arguments)
        messages.append({"role": "tool", "tool_call_id": tool_call.id, "content": str(result)})
