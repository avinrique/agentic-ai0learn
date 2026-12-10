import os
import subprocess
from google import genai
from google.genai import types

api_key = os.environ.get("GEMINI_API_KEY")
if not api_key:
    raise RuntimeError("Set GEMINI_API_KEY before running this assistant.")

GREEN, BLUE, YELLOW, BOLD, RESET = "\033[32m", "\033[34m", "\033[33m", "\033[1m", "\033[0m"


def run_command(command: str) -> str:
    """Run a terminal command and return its output."""
    try:
        result = subprocess.run(command, shell=True, capture_output=True, text=True, timeout=30)
        return (result.stdout + result.stderr).strip() or "(command ran successfully with no output)"
    except Exception as error:
        return f"Error running command: {error}"


def read_file(path: str) -> str:
    """Read and return the contents of a file."""
    try:
        with open(path, "r") as file:
            return file.read()
    except Exception as error:
        return f"Error reading file: {error}"


def write_file(path: str, content: str) -> str:
    """Write content to a file and return a status message."""
    try:
        with open(path, "w") as file:
            file.write(content)
        return f"Successfully wrote to {path}"
    except Exception as error:
        return f"Error writing file: {error}"


system_prompt = """You are a friendly terminal assistant that helps users interact with their computer.
You can run shell commands, read files, and write files. Explain what you're doing before and after running commands.
If a command could be destructive (like rm, deleting files, overwriting important files), confirm with the user first before running it.
Keep responses concise and helpful. If unsure, ask for clarification."""
client = genai.Client(api_key=api_key)
chat = client.chats.create(
    model="gemini-2.5-flash",
    config=types.GenerateContentConfig(system_instruction=system_prompt, tools=[run_command, read_file, write_file]),
)

print(f"\n{BOLD}{GREEN}Terminal Assistant (Gemini){RESET}")
print(f"{BLUE}Type 'exit' to quit.{RESET}\n")
while True:
    user_input = input(f"{BOLD}You: {RESET}")
    if user_input.strip().lower() == "exit":
        print(f"\n{GREEN}Goodbye!{RESET}")
        break
    if user_input.strip():
        response = chat.send_message(user_input)
        print(f"\n{GREEN}Assistant:{RESET} {response.text}\n")
