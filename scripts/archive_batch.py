#!/usr/bin/env python3
"""
Non-blocking OneDrive archiver for a validated batch JSON.
Usage: nohup python3 scripts/archive_batch.py batches/batch8.json > /tmp/od_archive_b8.log 2>&1 </dev/null &
"""
import json
import os
import sys
import time

OD_ROOT = "/Users/cwhuang/Library/CloudStorage/OneDrive-個人/名片集"
INBOX_DIR = os.path.join(OD_ROOT, "00_待整理_新上傳名片")


def safe_makedirs(path: str):
    try:
        os.makedirs(path, exist_ok=True)
    except FileExistsError:
        pass


def main():
    if len(sys.argv) < 2:
        print("Usage: python3 scripts/archive_batch.py batches/batchN.json")
        sys.exit(1)

    with open(sys.argv[1], "r", encoding="utf-8") as f:
        batch = json.load(f)

    moves = []
    for m in batch.get("merge_existing", []):
        for fn in m["add_files"]:
            moves.append((fn, m["industryFolder"], m["companyFolder"]))
    for c in batch.get("new_contacts", []):
        for fn in c["files"]:
            moves.append((fn, c["industryFolder"], c["companyFolder"]))

    t0 = time.time()
    moved = 0
    already_dest = 0
    missing = 0
    errors = 0

    for fn, ind_folder, comp_folder in moves:
        src = os.path.join(INBOX_DIR, fn)
        dest_dir = os.path.join(OD_ROOT, ind_folder, comp_folder)
        dest = os.path.join(dest_dir, fn)
        safe_makedirs(dest_dir)

        try:
            if os.path.exists(src):
                os.rename(src, dest)
                moved += 1
            elif os.path.exists(dest):
                already_dest += 1
            else:
                missing += 1
                print(f"MISSING: {fn}", flush=True)
        except Exception as e:
            errors += 1
            print(f"ERROR moving {fn} -> {dest_dir}: {e}", flush=True)

    elapsed = time.time() - t0
    print(
        f"DONE in {elapsed:.2f}s | total={len(moves)} moved={moved} already_dest={already_dest} missing={missing} errors={errors}",
        flush=True,
    )


if __name__ == "__main__":
    main()
