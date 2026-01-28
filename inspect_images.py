from PIL import Image
import os

assets_dir = r"C:\Users\franc\.gemini\antigravity\scratch\marvel_rivals_map\assets"
files = ["avatars_1.png", "avatars_2.png", "avatars_3.png", "map.png"]

for f in files:
    path = os.path.join(assets_dir, f)
    if os.path.exists(path):
        with Image.open(path) as img:
            print(f"File: {f}, Size: {img.size}, Mode: {img.mode}")
    else:
        print(f"File: {f} NOT FOUND")
