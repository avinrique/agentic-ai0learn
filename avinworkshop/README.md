# avinworkshop

## Gemini and Groq examples

Provider-specific examples are available in `part1/gemini`, `part1/groq`, `part2/gemini`, and `part2/groq`; the terminal assistants are `terminal_assistant_gemini.py` and `terminal_assistant_groq.py`.

Install the SDK required by the provider you want to run:

```bash
pip install google-genai          # Gemini examples
pip install openai                # Groq examples
```

Then set its key in your shell:

```bash
export GEMINI_API_KEY="your_gemini_key"
export GROQ_API_KEY="your_groq_key"
```

Run one provider-specific file at a time. The new Gemini examples use `gemini-2.5-flash`; the Groq examples use `openai/gpt-oss-20b` through Groq's OpenAI-compatible API endpoint.
