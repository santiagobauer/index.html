#!/usr/bin/env python3
"""Optional image optimizer. Requires Pillow: py -m pip install Pillow."""
from pathlib import Path
import argparse, sys
try:
    from PIL import Image
except ImportError:
    print("Pillow is not installed. Install with: py -m pip install Pillow")
    sys.exit(2)
parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument("--quality",type=int,default=82)
parser.add_argument("--overwrite",action="store_true")
args=parser.parse_args()
root=Path(__file__).resolve().parents[1]/"assets"/"images"
count=0
for source in root.rglob("*"):
    if source.suffix.lower() not in {".jpg",".jpeg",".png"}: continue
    target=source.with_suffix(".webp")
    if target.exists() and not args.overwrite: continue
    with Image.open(source) as image:
        image.save(target,"WEBP",quality=max(40,min(95,args.quality)),method=6)
    print(f"{source.name} -> {target.name}")
    count+=1
print(f"Optimized {count} image(s). Original files were preserved.")
