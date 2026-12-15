#!/usr/bin/env python3
"""
Reusable data-driven batch updater for the Business Cards Directory.
Usage: python3 scripts/apply_batch.py batches/batch8.json
"""
import json
import os
import re
import subprocess
import sys

REPO_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
INDEX_HTML = os.path.join(REPO_DIR, "index.html")
BATCH3_JS = os.path.join(REPO_DIR, "batch3.js")
STANDALONE_OUT = "/tmp/名片總覽與分類索引_standalone.html"


def merge_files_in_text(text: str, match_name: str, add_files: list[str], is_json_style: bool) -> tuple[str, bool]:
    """Find contact by match_name and append add_files into its files array."""
    idx = text.find(match_name)
    if idx == -1:
        return text, False
    # Search forward for files: [ ... ] or "files": [ ... ] within 600 chars
    window = text[idx : idx + 700]
    m = re.search(r'("?files"?\s*:\s*\[)(.*?)(\])', window, re.S)
    if not m:
        raise ValueError(f"Could not find files array near '{match_name}'")
    existing_body = m.group(2)
    for fn in add_files:
        if fn in existing_body:
            raise ValueError(f"File '{fn}' already in '{match_name}' files array")
    stripped = existing_body.rstrip()
    if "\n" in existing_body:
        # Multi-line JSON array
        indent = "      " if is_json_style else "        "
        new_entries = ",\n".join(f'{indent}"{fn}"' for fn in add_files)
        new_body = stripped + ",\n" + new_entries + "\n    "
    else:
        # Single-line JS array
        new_entries = ", ".join(f'"{fn}"' for fn in add_files)
        new_body = stripped + ", " + new_entries
    abs_start = idx + m.start(2)
    abs_end = idx + m.end(2)
    return text[:abs_start] + new_body + text[abs_end:], True


def main():
    if len(sys.argv) < 2:
        print("Usage: python3 scripts/apply_batch.py batches/batchN.json")
        sys.exit(1)

    batch_path = sys.argv[1]
    if not os.path.isabs(batch_path):
        batch_path = os.path.join(REPO_DIR, batch_path)

    with open(batch_path, "r", encoding="utf-8") as f:
        batch = json.load(f)

    batch_id = batch["batch_id"]
    if not re.match(r"^[a-zA-Z0-9_]+$", batch_id):
        raise ValueError(f"Invalid batch_id: {batch_id}")

    with open(INDEX_HTML, "r", encoding="utf-8") as f:
        html_txt = f.read()
    with open(BATCH3_JS, "r", encoding="utf-8") as f:
        b3_txt = f.read()

    if f"{batch_id}Contacts" in b3_txt:
        raise ValueError(f"{batch_id}Contacts already exists in batch3.js! Aborting to prevent duplicate run.")

    # 1. Validate zero duplicate files across batch & existing files
    all_batch_files = []
    for m in batch.get("merge_existing", []):
        all_batch_files.extend(m["add_files"])
    for c in batch.get("new_contacts", []):
        all_batch_files.extend(c["files"])

    if len(all_batch_files) != len(set(all_batch_files)):
        seen = set()
        dups = [x for x in all_batch_files if x in seen or seen.add(x)]
        raise ValueError(f"Duplicate files inside batch JSON: {dups}")

    combined_existing = html_txt + "\n" + b3_txt
    already_present = [fn for fn in all_batch_files if fn in combined_existing]
    if already_present:
        raise ValueError(f"Files already present in repo: {already_present}")

    # 2. Merge existing contacts
    for m in batch.get("merge_existing", []):
        name = m["match_name"]
        files = m["add_files"]
        html_txt, ok_html = merge_files_in_text(html_txt, name, files, is_json_style=False)
        if ok_html:
            print(f"Merged {len(files)} files into index.html contact: {name}")
            continue
        b3_txt, ok_b3 = merge_files_in_text(b3_txt, name, files, is_json_style=True)
        if ok_b3:
            print(f"Merged {len(files)} files into batch3.js contact: {name}")
            continue
        raise ValueError(f"Could not find existing contact '{name}' in index.html or batch3.js")

    # 3. Insert new_contacts into batch3.js before `const totalIndustries`
    marker = "  const totalIndustries ="
    if marker not in b3_txt:
        raise ValueError("Could not find KPI marker in batch3.js")

    var_name = f"{batch_id}Contacts"
    json_block = json.dumps(batch["new_contacts"], ensure_ascii=False, indent=2)
    snippet = (
        f"\n  // === {batch.get('description', batch_id)} ===\n"
        f"  const {var_name} = {json_block};\n"
        f"  {var_name}.forEach(item => {{\n"
        f"    const exists = cardsData.some(c => c.companyFolder === item.companyFolder && c.name === item.name);\n"
        f"    if (!exists) {{\n"
        f"      cardsData.push(item);\n"
        f"    }}\n"
        f"  }});\n\n"
    )
    b3_txt = b3_txt.replace(marker, snippet + marker, 1)

    with open(INDEX_HTML, "w", encoding="utf-8") as f:
        f.write(html_txt)
    with open(BATCH3_JS, "w", encoding="utf-8") as f:
        f.write(b3_txt)

    # 4. Syntax check & KPI computation with Node.js or macOS JavaScriptCore (jsc)
    import shutil
    node_bin = shutil.which("node") or next(
        (p for p in ("/opt/homebrew/bin/node", "/usr/local/bin/node") if os.path.exists(p)),
        None,
    )
    jsc_bin = "/System/Library/Frameworks/JavaScriptCore.framework/Versions/Current/Helpers/jsc"
    scripts = re.findall(r"<script>(.*?)</script>", html_txt, re.S)

    probe_js = f"""
const _dummyEl = () => ({{
  addEventListener: () => {{}},
  removeEventListener: () => {{}},
  appendChild: () => {{}},
  setAttribute: () => {{}},
  getAttribute: () => "",
  querySelector: () => null,
  querySelectorAll: () => [],
  classList: {{ add: () => {{}}, remove: () => {{}}, toggle: () => {{}}, contains: () => false }},
  style: {{}},
  options: [{{ textContent: "", value: "" }}],
  selectedIndex: 0,
  innerHTML: "",
  textContent: "",
  value: ""
}});
const document = {{
  getElementById: _dummyEl,
  querySelector: _dummyEl,
  querySelectorAll: () => [],
  createElement: _dummyEl,
  addEventListener: () => {{}}
}};
const window = {{ addEventListener: () => {{}}, scrollY: 0, scrollTo: () => {{}} }};
{scripts[-1]}
{b3_txt}
const _stats = JSON.stringify({{
  industries: INDUSTRIES.length,
  companies: new Set(cardsData.map(c => c.industryFolder + "/" + c.companyFolder)).size,
  contacts: cardsData.length,
  photos: cardsData.reduce((a, c) => a + (c.files ? c.files.length : 0), 0)
}});
if (typeof console !== "undefined") console.log(_stats); else print(_stats);
"""
    probe_tmp = "/tmp/bc_probe_check.js"
    with open(probe_tmp, "w", encoding="utf-8") as f:
        f.write(probe_js)

    if node_bin:
        subprocess.run([node_bin, "--check", BATCH3_JS], check=True)
        inline_tmp = "/tmp/bc_inline_check.js"
        with open(inline_tmp, "w", encoding="utf-8") as f:
            f.write("\n".join(scripts))
        subprocess.run([node_bin, "--check", inline_tmp], check=True)
        res = subprocess.run([node_bin, probe_tmp], capture_output=True, text=True, check=True)
    elif os.path.exists(jsc_bin):
        res = subprocess.run([jsc_bin, probe_tmp], capture_output=True, text=True, check=True)
    else:
        raise RuntimeError("Neither node nor macOS jsc found for JS validation.")

    stats = json.loads(res.stdout.strip().splitlines()[-1])
    print("Verified Stats:", stats)

    # 6. Build standalone OneDrive HTML
    standalone = html_txt.replace(
        '<script src="batch3.js" defer></script>',
        f"<script>\n{b3_txt}\n</script>",
    )
    with open(STANDALONE_OUT, "w", encoding="utf-8") as f:
        f.write(standalone)
    print(f"Generated standalone HTML: {STANDALONE_OUT} ({len(standalone)} bytes)")


if __name__ == "__main__":
    main()
