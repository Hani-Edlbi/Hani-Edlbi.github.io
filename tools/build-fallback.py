# Erzeugt js/fallback.js aus data/*.json, damit die Seite auch per Doppelklick (offline) funktioniert.
import json, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
fb = {p.stem: json.loads(p.read_text(encoding="utf-8")) for p in sorted((root/"data").glob("*.json"))}
(root/"js"/"fallback.js").write_text("// Automatisch erzeugt aus data/*.json – nicht von Hand bearbeiten.\nwindow.__FB = " + json.dumps(fb, ensure_ascii=False) + ";\n", encoding="utf-8")
print("fallback.js:", ", ".join(fb))
