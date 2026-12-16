import json
import tempfile
import unittest
from pathlib import Path
from build import build, ROOT
class BuildTests(unittest.TestCase):
    def test_assets_and_palette(self):
        with tempfile.TemporaryDirectory() as tmp:
            out = Path(tmp)/"preview"
            build(out)
            self.assertEqual({p.name for p in out.iterdir()}, {"index.html","style.css","app.js","theme.css","terminal.js","system.js","files.js","network.js","ai.js","tools.js","catalog.js"})
            css = (out/"theme.css").read_text()
            colors = json.loads((ROOT/"shared/design/design_tokens.json").read_text(encoding="utf-8"))["colors"]
            for key,value in colors.items():
                self.assertIn("--"+key.replace("_","-")+":"+value,css)
            self.assertIn("Content-Security-Policy",(out/"index.html").read_text(encoding="utf-8"))
            with self.assertRaises(FileExistsError):
                build(out)
if __name__ == "__main__":
    unittest.main()
