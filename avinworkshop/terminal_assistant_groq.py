import json
import os
import subprocess
from openai import OpenAI

api_key = os.environ.get("GROQ_API_KEY")
if not api_key:
    raise RuntimeError("Set GROQ_API_KEY before running this assistant.")

GREEN, BLUE, YELLOW, BOLD, RESET = "\033[32m", "\033[34m", "\033[33m", "\033[1m", "\033[0m"


def run_command(command):
    try:
        result = subprocess.run(command, shell=True, capture_output=True, text=True, timeout=30)
        return (result.stdout + result.stderr).strip() or "(command ran successfully with no output)"
    except Exception as error:
        return f"Error running command: {error}"


def read_file(path):
    try:
        with open(path, "r") as file:
            return file.read()
    except Exception as error:
        return f"Error reading file: {error}"


def write_file(path, content):
    try:
        with open(path, "w") as file:
            file.write(content)
        return f"Successfully wrote to {path}"
    except Exception as error:
        return f"Error writing file: {error}"


def function_tool(name, description, properties, required):
    return {"type": "function", "function": {"name": name, "description": description, "parameters": {"type": "object", "properties": properties, "required": required}}}


tools = [
    function_tool("run_command", "Run a shell command and return its output.", {"command": {"type": "string"}}, ["command"]),
    function_tool("read_file", "Read a file's contents.", {"path": {"type": "string"}}, ["path"]),
    function_tool("write_file", "Write content to a file.", {"path": {"type": "string"}, "content": {"type": "string"}}, ["path", "content"]),
]
available_functions = {"run_command": run_command, "read_file": read_file, "write_file": write_file}
system_prompt = """You are a friendly terminal assistant that helps users interact with their computer.
You can run shell commands, read files, and write files. Explain what you're doing before and after running commands.
If a command could be destructive (like rm, deleting files, overwriting important files), confirm with the user first before running it.
Keep responses concise and helpful. If unsure, ask for clarification."""
messages = [{"role": "system", "content": system_prompt}]
client = OpenAI(base_url="https://api.groq.com/openai/v1", api_key=api_key)

print(f"\n{BOLD}{GREEN}Terminal Assistant (Groq){RESET}")
print(f"{BLUE}Type 'exit' to quit.{RESET}\n")
while True:
    user_input = input(f"{BOLD}You: {RESET}")
    if user_input.strip().lower() == "exit":
        print(f"\n{GREEN}Goodbye!{RESET}")
        break
    if not user_input.strip():
        continue
    messages.append({"role": "user", "content": user_input})
    while True:
        response = client.chat.completions.create(model="openai/gpt-oss-20b", messages=messages, tools=tools, tool_choice="auto")
        message = response.choices[0].message
        messages.append(message)
        if not message.tool_calls:
            print(f"\n{GREEN}Assistant:{RESET} {message.content}\n")
            break
        for tool_call in message.tool_calls:
            name = tool_call.function.name
            print(f"  {YELLOW}[Using tool: {name}]{RESET}")
            result = available_functions[name](**json.loads(tool_call.function.arguments))
            messages.append({"role": "tool", "tool_call_id": tool_call.id, "content": result})
