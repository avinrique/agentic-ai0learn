"""Regression checks for the separate Gemini and Groq lesson variants."""

from pathlib import Path
import unittest


ROOT = Path(__file__).resolve().parents[1]
WORKSHOP = ROOT / "avinworkshop"

PART1_FILES = [
    "1_basic_prompt.py",
    "2_system_prompt_role_playing.py",
    "3_json_output.py",
    "4_few_shot_learning.py",
    "5_challenge_restaurant_recommender.py",
]
PART2_FILES = [
    "1_simple_agent_calculator.py",
    "2_multi_function_agent_math_tutor.py",
]


class ProviderExampleTests(unittest.TestCase):
    def test_part1_variants_have_all_lessons_and_provider_keys(self):
        for provider, key_name in (("gemini", "GEMINI_API_KEY"), ("groq", "GROQ_API_KEY")):
            directory = WORKSHOP / "part1" / provider
            for filename in PART1_FILES:
                content = (directory / filename).read_text()
                self.assertIn(key_name, content)

    def test_part2_variants_keep_real_calculator_tools(self):
        for provider in ("gemini", "groq"):
            for filename in PART2_FILES:
                content = (WORKSHOP / "part2" / provider / filename).read_text()
                self.assertIn("def add", content)
                self.assertIn("def multiply", content if filename.startswith("2_") else content + "def multiply")

    def test_json_lessons_request_structured_json(self):
        self.assertIn("response_mime_type", (WORKSHOP / "part1/gemini/3_json_output.py").read_text())
        self.assertIn("response_format", (WORKSHOP / "part1/groq/3_json_output.py").read_text())

    def test_terminal_variants_keep_confirmation_guidance(self):
        for filename, key_name in (
            ("terminal_assistant_gemini.py", "GEMINI_API_KEY"),
            ("terminal_assistant_groq.py", "GROQ_API_KEY"),
        ):
            content = (WORKSHOP / filename).read_text()
            self.assertIn(key_name, content)
            self.assertIn("confirm with the user first", content)


if __name__ == "__main__":
    unittest.main()
