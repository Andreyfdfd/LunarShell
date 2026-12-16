import importlib.util
import os
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

SOURCE = Path(__file__).resolve().parents[1] / "src" / "lunar.py"

spec = importlib.util.spec_from_file_location("lunar", SOURCE)
lunar = importlib.util.module_from_spec(spec)
spec.loader.exec_module(lunar)


class FoundationTests(unittest.TestCase):

    def test_ai_execution_disabled(self):
        self.assertFalse(lunar.status()["AIExecutionEnabled"])

    def test_locales(self):
        self.assertEqual(lunar.locale("en")["status"], "Status")
        self.assertEqual(lunar.locale("ru")["status"], "Состояние")

    def test_shared_design(self):
        path = lunar.shared_root() / "design" / "design_tokens.json"
        self.assertTrue(lunar.read_json(path))

    def test_settings_roundtrip(self):
        with tempfile.TemporaryDirectory() as directory:
            with patch.dict(os.environ, {"XDG_CONFIG_HOME": directory}):
                settings = lunar.load_settings()
                settings["language"] = "en"
                lunar.save_settings(settings)
                self.assertEqual(lunar.load_settings(), settings)

    def test_invalid_settings(self):
        with self.assertRaises(ValueError):
            lunar.validate_settings({"language": "invalid"})

    def test_invalid_boolean(self):
        with self.assertRaises(ValueError):
            lunar.validate_settings({"color": "false"})


if __name__ == "__main__":
    unittest.main()