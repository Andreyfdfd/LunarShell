import json
import os
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

SOURCE = Path(__file__).resolve().parents[1] / "src" / "lunar.py"


class ExperienceTests(unittest.TestCase):

    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.env = os.environ.copy()
        self.env["XDG_CONFIG_HOME"] = self.temp.name
        self.env["PYTHONUTF8"] = "1"

    def tearDown(self):
        self.temp.cleanup()

    def run_lunar(self, *args):
        return subprocess.check_output(
            [sys.executable, "-B", str(SOURCE), *args],
            env=self.env,
            encoding="utf-8",
        )

    def test_search(self):
        result = self.run_lunar("help", "--search", "ecosystem")
        self.assertIn("lunar ecosystem", result)
        self.assertNotIn("lunar status", result)

    def test_settings(self):
        result = self.run_lunar(
            "settings", "--language", "en", "--color", "off"
        )
        settings = json.loads(result)
        self.assertEqual(settings["language"], "en")
        self.assertFalse(settings["color"])
        self.assertEqual(
            json.loads(self.run_lunar("settings")), settings
        )

    def test_welcome(self):
        self.assertIn("LUNAR SHELL", self.run_lunar("welcome"))


if __name__ == "__main__":
    unittest.main()