import json
import base64
import os

MAPPING_FILE = "hero_mapping.json"
OUTPUT_JS_FILE = "new_assets.js"

def image_to_base64(path):
    with open(path, "rb") as f:
        return "data:image/png;base64," + base64.b64encode(f.read()).decode("utf-8")

def slugify(name):
    return name.lower().replace(" ", "-").replace("&", "and").replace(".", "").replace("'", "")

with open(MAPPING_FILE, "r") as f:
    mapping = json.load(f)

# Handle potential duplicates or clean up
hero_data = []
seen_ids = set()

for file_path, hero_name in mapping.items():
    # Fix paths if running from scratch dir
    full_path = file_path # Assuming relative to current dir
    if not os.path.exists(full_path):
        print(f"Warning: File not found {full_path}")
        continue
    
    hero_id = slugify(hero_name)
    
    # Simple duplicate handler
    if hero_id in seen_ids:
        print(f"Skipping duplicate hero: {hero_name} ({file_path})")
        continue
        
    seen_ids.add(hero_id)
    
    b64_data = image_to_base64(full_path)
    
    hero_data.append({
        "id": hero_id,
        "name": hero_name,
        "src": b64_data
    })

# Sort by name
hero_data.sort(key=lambda x: x["name"])

# Write JS
js_content = f"const HERO_DATA = {json.dumps(hero_data, indent=4)};"

with open(OUTPUT_JS_FILE, "w") as f:
    f.write(js_content)

print(f"Generated {OUTPUT_JS_FILE} with {len(hero_data)} heroes.")
