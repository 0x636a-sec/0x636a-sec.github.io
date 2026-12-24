"""Offline vault backup and non-destructive recovery for the publishing project."""
import hashlib
import os
from pathlib import Path
import shutil
import sys

os.umask(0o077)
root = Path(__file__).resolve().parents[1]
vault = root / "content"
action, path = sys.argv[1:]
backup = Path(path).expanduser().resolve()
if backup.is_relative_to(root) or root.is_relative_to(backup):
    sys.exit("Choose a separate private backup directory outside the checkout.")
if vault.is_symlink() or not vault.is_dir():
    sys.exit("Expected a local content directory.")


def digest(file):
    with file.open("rb") as stream:
        return hashlib.file_digest(stream, "sha256").hexdigest()


def entries(folder):
    for directory, dirs, files in os.walk(folder, onerror=fail):
        for name in dirs + files:
            p = Path(directory) / name
            if p.is_symlink() or not (p.is_dir() or p.is_file()):
                sys.exit(f"Unsupported file or link: {p}")
            yield p.relative_to(folder)


def fail(error):
    raise error


if action == "backup":
    if not (vault / ".obsidian/app.json").is_file():
        sys.exit("Missing content/.obsidian/app.json. Check your vault before backing up.")
    files = list(entries(vault))
    backup.mkdir(exist_ok=False)
    for rel in files:
        src, dst = vault / rel, backup / rel
        if src.is_dir():
            dst.mkdir()
        else:
            shutil.copyfile(src, dst)
            if digest(src) != digest(dst):
                sys.exit(f"Verification failed for {rel}. Retry in a new directory.")
    print(f"Copied and checked {len(files)} vault entries in {backup}")
elif action == "restore":
    if not (backup / ".obsidian/app.json").is_file():
        sys.exit("Select a trusted vault backup containing .obsidian/app.json.")
    files = list(entries(backup))
    list(entries(vault))
    conflicts = copied = 0
    for rel in files:
        src, dst = backup / rel, vault / rel
        if src.is_dir():
            dst.mkdir(exist_ok=True)
            continue
        if dst.exists():
            if digest(src) != digest(dst):
                print(f"Kept existing file. Compare with backup: {rel}")
                conflicts += 1
            continue
        with src.open("rb") as reader, dst.open("xb") as writer:
            shutil.copyfileobj(reader, writer)
        if digest(src) != digest(dst):
            sys.exit(f"Verification failed for {rel}. Keep the original backup.")
        copied += 1
    print(f"Restored {copied} files. Differences to review: {conflicts}")
else:
    sys.exit("Expected backup or restore.")
