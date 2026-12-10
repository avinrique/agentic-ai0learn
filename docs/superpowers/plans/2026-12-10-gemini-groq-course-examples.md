# Gemini and Groq Course Examples Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add runnable Gemini and Groq equivalents of Parts 1–2 and the terminal assistant while retaining all original OpenAI examples.

**Architecture:** Gemini examples use `google.genai.Client` and native content/config APIs; function-based tools use the SDK’s automatic Python function calling. Groq examples configure the OpenAI client with Groq’s compatible base URL, so their message and tool protocol stays close to the source examples.

**Tech Stack:** Python, `google-genai`, OpenAI Python client, `unittest`.

**Spec:** `docs/superpowers/specs/2026-12-10-gemini-groq-course-examples-design.md`

## Global Constraints

- Do not edit existing OpenAI example files or login flows.
- Keep variants under `part1/gemini`, `part1/groq`, `part2/gemini`, and `part2/groq`.
- Read only `GEMINI_API_KEY` and `GROQ_API_KEY` for the new providers.

## Review Focus

- Missing provider key must fail before an API call with a clear setup message.
- Gemini structured-output lessons must request JSON MIME output.
- Groq tool calls must return a separate result for every requested tool call.
- Terminal helpers must retain the destructive-command confirmation instruction.
- Source OpenAI files must remain unmodified.

### Task 1: Provider example scaffolding and Part 1

**Files:**
- Create: `avinworkshop/part1/gemini/*.py`, `avinworkshop/part1/groq/*.py`
- Test: `tests/test_provider_examples.py`

- [ ] Write structural tests for the provider folders, API-key checks, and JSON output configuration.
- [ ] Run the test and confirm it fails because variants do not exist.
- [ ] Implement the Part 1 variants.
- [ ] Run the test and confirm it passes.

### Task 2: Tool-calling agents and terminal assistant

**Files:**
- Create: `avinworkshop/part2/gemini/*.py`, `avinworkshop/part2/groq/*.py`, `avinworkshop/terminal_assistant_gemini.py`, `avinworkshop/terminal_assistant_groq.py`
- Test: `tests/test_provider_examples.py`

- [ ] Extend structural tests for tool support and terminal safety instructions.
- [ ] Run the test and confirm it fails because variants do not exist.
- [ ] Implement the Part 2 and terminal-assistant variants.
- [ ] Run the structural tests and compile all new Python files.
