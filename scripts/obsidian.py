"""Provision a new vault from reviewed defaults. Never import a user's vault into Git."""
import hashlib
import json
import os
from pathlib import Path
import subprocess
import sys
import tempfile

ROOT = Path(__file__).resolve().parents[1]
VAULT = ROOT / "content"
CONFIG = VAULT / ".obsidian"
PLUGIN = "plugins/templater-obsidian"
VERSION = "2.27.0"
BASE = f"https://github.com/SilentVoid13/Templater/releases/download/{VERSION}"
FILES = {
    "main.js": "0b4a22e7a3871f929e18656d9f3c7defd8588c9dc5845620b9a16e0adb7c9a2f",
    "manifest.json": "a9d10df447b9ce60e72df775cea66f246dacaac1f2e508b023585552f08be900",
    "styles.css": "67a6dd2d1d6dedca1287c334ca884ec4196433f71ca47388a0bd3eac14cf8b5f",
}
PROFILE = json.loads((ROOT / "config/obsidian.json").read_text())


def check(folder):
    issues = []
    for name, expected in PROFILE.items():
        file = folder / name
        actual = json.loads(file.read_text()) if file.is_file() else {}
        for key, value in expected.items():
            if actual.get(key) != value:
                issues.append(f"{name} differs: {key}")
    for name, expected in FILES.items():
        file = folder / PLUGIN / name
        if not file.is_file() or hashlib.sha256(file.read_bytes()).hexdigest() != expected:
            issues.append(f"Missing or different from Templater {VERSION}: {name}")
    if issues:
        raise SystemExit("\n".join(issues))
    print("Vault defaults and Templater files verified. Check device triggers in Obsidian.")


def install():
    if CONFIG.exists() or CONFIG.is_symlink():
        print("Existing vault settings preserved. Checking only.")
        return check(CONFIG)
    # Stage everything outside the vault. A failed download leaves no partial install.
    with tempfile.TemporaryDirectory(dir=ROOT / ".git") as temp:
        stage = Path(temp)
        plugin = stage / PLUGIN
        plugin.mkdir(parents=True)
        for name in FILES:
            subprocess.run(["curl", "-q", "-fsSL", "--proto", "=https", "--retry", "2",
                            "--max-time", "90", "-o", str(plugin / name), f"{BASE}/{name}"], check=True)
        for name, settings in PROFILE.items():
            (stage / name).write_text(json.dumps(settings, indent=2) + "\n")
        check(stage)
        if CONFIG.exists() or CONFIG.is_symlink():
            raise SystemExit("Close Obsidian before setup. Settings appeared during download.")
        stage.rename(CONFIG)
    print("Open content/ as a vault. Review and enable Templater, then enable its new-file trigger.")


if __name__ == "__main__":
    os.umask(0o077)
    if VAULT.is_symlink() or not (VAULT / "templates/writeup.md").is_file():
        raise SystemExit("Expected the publishing vault and write-up template.")
    if sys.argv[1:] == ["check"]:
        check(CONFIG)
    elif sys.argv[1:] == ["install"]:
        install()
    else:
        raise SystemExit("Use install or check.")
