"""Build a static, offline GUI preview using authoritative shared tokens."""
import json
from pathlib import Path
import shutil
import re
ROOT = Path(__file__).resolve().parents[1]
def build(output):
    output = Path(output)
    output.mkdir(parents=True, exist_ok=False)
    tokens = json.loads((ROOT / "shared/design/design_tokens.json").read_text(encoding="utf-8"))
    colors = tokens["colors"]
    for key, value in colors.items():
        if not re.fullmatch(r"[a-z_]+", key) or not re.fullmatch(r"#[0-9a-fA-F]{6}", value):
            raise ValueError("Invalid color token")
    (output / "theme.css").write_text(":root{"+ ";".join("--"+k.replace("_","-")+":"+v for k,v in colors.items())+"}", encoding="utf-8")
    for name in ("index.html","style.css","app.js","terminal.js","system.js","files.js","network.js","ai.js","tools.js"):
        shutil.copyfile(ROOT / "desktop" / name, output / name)
    catalog = {}
    for key in ("commands", "ecosystem"):
        data = json.loads((ROOT / "shared/contracts" / (key+".json")).read_text(encoding="utf-8"))
        catalog.update({k:v for k,v in data.items() if k in ("commands","products")})
    (output / "catalog.js").write_text("export const catalog = "+json.dumps(catalog,ensure_ascii=True)+";\n",encoding="utf-8")
if __name__ == "__main__":
    import argparse
    parser = argparse.ArgumentParser()
    parser.add_argument("output")
    build(parser.parse_args().output)
