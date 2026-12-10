# Gemini and Groq course examples

## Intent

Give learners equivalent Gemini and Groq versions of the existing OpenAI examples in Parts 1 and 2, plus the terminal assistant, without changing the original files or login/authentication behaviour.

## Goals

- Create separate `gemini` and `groq` directories under `avinworkshop/part1` and `avinworkshop/part2`.
- Use `GEMINI_API_KEY` for Gemini and `GROQ_API_KEY` for Groq.
- Preserve the lesson prompts, outputs, tools, and terminal-assistant safety guidance.

## Non-goals

- Do not modify existing OpenAI examples, login, or other course parts.
- Do not introduce a runtime provider selector.

## Approach

Use Google’s current `google-genai` SDK for Gemini. Its Python function support lets the Part 2 and terminal examples keep their real Python functions while Gemini drives the tool loop. Use Groq through the OpenAI Python client pointed at Groq’s OpenAI-compatible API, keeping its examples comparable with the originals.

## Constraints

- Gemini default model: `gemini-2.5-flash`.
- Groq default model: `openai/gpt-oss-20b`.
- Each runnable file validates the provider key before calling the API.
