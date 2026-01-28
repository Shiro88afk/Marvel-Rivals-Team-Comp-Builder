import os
import json

directory = r"C:\Users\franc\.gemini\antigravity\scratch\marvel_rivals_map\assets_uploaded"
files = os.listdir(directory)

# Filter for the map timestamps (starts with uploaded_image_ and contains one of the timestamps)
timestamps = [
    "1769092841814", "1769092861033", "1769092880351",
    "1769092900860", "1769093051166", "1769093068253"
]

map_files = []
for f in files:
    for ts in timestamps:
        if ts in f:
            map_files.append(f)
            break

map_files.sort() # Sort by name (which includes timestamp, so chronological order preserved mainly)

print("const NEW_MAPS = [")
for i, f in enumerate(map_files):
    print(f'    {{ id: "new_map_{i}", name: "Map Variant {i+1}", src: "assets_uploaded/{f}" }},')
print("];")
