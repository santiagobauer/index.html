#!/usr/bin/env python3
from pathlib import Path
from html.parser import HTMLParser
import json, re, sys
ROOT=Path(__file__).resolve().parents[1]
ERRORS=[]; WARNINGS=[]
class RefParser(HTMLParser):
    def __init__(self): super().__init__(); self.refs=[]
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        for key in ("src","href"):
            value=a.get(key)
            if value and not value.startswith(("#","http://","https://","mailto:","tel:","data:","javascript:")):
                self.refs.append(value.split("#",1)[0].split("?",1)[0])
required=["index.html","404.html","favicon.svg","robots.txt","sitemap.xml",".nojekyll","styles/tokens.css","styles/themes.css","styles/layout.css","styles/components.css","styles/animations.css","js/main.js","js/i18n.js","js/theme.js","js/gallery.js","data/projects.json","tools/serve.py","tools/prepare_pages.py"]
for rel in required:
    if not (ROOT/rel).is_file(): ERRORS.append("Missing required file: "+rel)
for html_file in ROOT.glob("*.html"):
    parser=RefParser()
    try:
        parser.feed(html_file.read_text(encoding="utf-8"))
        for ref in parser.refs:
            if ref and not (ROOT/ref).exists(): ERRORS.append(f"{html_file.name}: broken local reference: {ref}")
    except Exception as exc: ERRORS.append(f"HTML parsing failed for {html_file.name}: {exc}")
projects=[]
try:
    catalog=json.loads((ROOT/"data/projects.json").read_text(encoding="utf-8")); projects=catalog.get("projects",[])
    if len(projects)!=4: ERRORS.append(f"Expected 4 projects, found {len(projects)}")
    ids=set()
    for project in projects:
        pid=project.get("id","?")
        if pid in ids: ERRORS.append("Duplicate project id: "+pid)
        ids.add(pid)
        for key in ("id","name","category","summary","detail","technologies","visual","status","type"):
            if key not in project: ERRORS.append(f"{pid}: missing field {key}")
        for lang in ("es","en"):
            for field in ("summary","detail","status","type"):
                if lang not in project.get(field,{}): ERRORS.append(f"{pid}: missing {lang} value in {field}")
except Exception as exc: ERRORS.append("Invalid projects.json: "+str(exc))
import_re=re.compile(r"(?:from\s*|import\s*)['\"]([^'\"]+)['\"]")
for js in (ROOT/"js").rglob("*.js"):
    for spec in import_re.findall(js.read_text(encoding="utf-8")):
        if spec.startswith(("./","../")) and not (js.parent/spec).resolve().is_file():
            ERRORS.append(f"{js.relative_to(ROOT)}: unresolved module import {spec}")
url_re=re.compile(r"url\(\s*['\"]?([^'\")]+)",re.I)
for css in (ROOT/"styles").rglob("*.css"):
    for ref in url_re.findall(css.read_text(encoding="utf-8")):
        if not ref.startswith(("data:","http://","https://","#")) and not (css.parent/ref).exists():
            ERRORS.append(f"{css.relative_to(ROOT)}: missing CSS resource {ref}")
html=(ROOT/"index.html").read_text(encoding="utf-8")
if 'href="/' in html or 'src="/' in html: ERRORS.append("Root-relative local URL detected in index.html.")
if "https://santiagobauer.github.io/index.html/" not in html: WARNINGS.append("Canonical URL differs from the supplied GitHub Pages address.")
if not (ROOT/".github/workflows/pages.yml").is_file(): WARNINGS.append("GitHub Actions workflow missing.")
if ERRORS:
    print("VALIDATION FAILED")
    for x in ERRORS: print("ERROR:",x)
    for x in WARNINGS: print("WARNING:",x)
    sys.exit(1)
print(f"VALIDATION OK — {len(required)} required files, {len(projects)} projects, HTML references, module imports, CSS URLs and JSON checked.")
for x in WARNINGS: print("WARNING:",x)
print("Structural validation only; browser, accessibility, performance and live deployment tests remain separate.")
