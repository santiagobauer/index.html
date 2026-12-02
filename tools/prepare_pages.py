#!/usr/bin/env python3
from pathlib import Path
import argparse, shutil
ROOT=Path(__file__).resolve().parents[1]
parser=argparse.ArgumentParser(description="Prepare a clean static artifact for GitHub Pages.")
parser.add_argument("--output",default="_site")
args=parser.parse_args()
output=(ROOT/args.output).resolve()
if output==ROOT or ROOT not in output.parents: raise SystemExit("Output must be a subdirectory of the project root.")
if output.exists(): shutil.rmtree(output)
output.mkdir(parents=True)
excluded={".github","tools","_site","README.md",".gitignore"}
for item in ROOT.iterdir():
    if item.name in excluded: continue
    target=output/item.name
    if item.is_dir(): shutil.copytree(item,target)
    elif item.is_file(): shutil.copy2(item,target)
print(f"GitHub Pages artifact prepared: {output}")
