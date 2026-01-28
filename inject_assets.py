import json
import os

# Paths
base_dir = r"C:\Users\franc\.gemini\antigravity\scratch\marvel_rivals_map"
json_path = os.path.join(base_dir, "assets_b64.json")
html_path = os.path.join(base_dir, "index.html")
js_path = os.path.join(base_dir, "script.js")

print(f"Reading assets from {json_path}...")
try:
    with open(json_path, 'r', encoding='utf-8') as f:
        assets = json.load(f)
    print(f"Loaded {len(assets)} assets.")
except Exception as e:
    print(f"Error loading JSON: {e}")
    exit(1)

# 1. Update HTML
print("Updating index.html...")
try:
    with open(html_path, 'r', encoding='utf-8') as f:
        html_content = f.read()

    if "map.png" in assets:
        old_map_tag = 'src="assets/map.png"'
        if old_map_tag in html_content:
            html_content = html_content.replace(old_map_tag, f'src="{assets["map.png"]}"')
            print("Replaced map.png source.")
        else:
            print("Warning: map.png src tag not found in HTML.")

    with open(html_path, 'w', encoding='utf-8') as f:
        f.write(html_content)
except Exception as e:
    print(f"Error updating HTML: {e}")

# 2. Update JS
print("Updating script.js...")
try:
    with open(js_path, 'r', encoding='utf-8') as f:
        js_content = f.read()

    # Construct JS constant
    # We strip the map.png from this object to save space if it's not needed in JS
    # But strictly speaking, the code only looks up hero.sheet, which are avatars_X.png
    js_object_lines = ["const ASSET_DATA = {"]
    for filename, b64 in assets.items():
        if filename != "map.png": 
             js_object_lines.append(f'    "{filename}": "{b64}",')
    js_object_lines.append("};")
    js_object_str = "\n".join(js_object_lines) + "\n\n"

    # remove previous injection if exists (simple check)
    if "const ASSET_DATA = {" in js_content:
        print("ASSET_DATA already appears to be present. Skipping injection to avoid duplication.")
    else:
        js_content = js_object_str + js_content
        print("Injected ASSET_DATA object.")

    # Perform Replacements
    # We need to match exactly what is in the file
    target_str = 'url("assets/${hero.sheet}")'
    replacement_str = 'url("${ASSET_DATA[hero.sheet]}")'
    
    count = js_content.count(target_str)
    if count > 0:
        js_content = js_content.replace(target_str, replacement_str)
        print(f"Replaced {count} occurrences of asset URL logic.")
    else:
        print(f"Warning: Target string '{target_str}' not found in JS.")
        # Debugging: print a snippet where it should be
        idx = js_content.find("backgroundImage")
        if idx != -1:
            print(f"Context around 'backgroundImage': {js_content[idx:idx+100]}")

    with open(js_path, 'w', encoding='utf-8') as f:
        f.write(js_content)

except Exception as e:
    print(f"Error updating JS: {e}")

print("Done.")
