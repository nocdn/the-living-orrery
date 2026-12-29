#!/usr/bin/env python3
"""
Sync The Living Orrery pack files (config/, kubejs/, shader presets) from this git repo
into local macOS Prism Launcher and an optional remote Windows Prism Launcher over SSH.

Environment variables (optional):
  ORRERY_MAC_PRISM  - Local Prism Launcher instance minecraft/ folder
  ORRERY_SSH_HOST   - SSH alias for a second Windows PC (default: "pc")
"""
import argparse
import base64
import os
import shutil
import subprocess
import tempfile

REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MAC_PRISM = os.environ.get(
    "ORRERY_MAC_PRISM",
    os.path.expanduser("~/Library/Application Support/PrismLauncher/instances/The Living Orrery/minecraft"),
)
SSH_HOST = os.environ.get("ORRERY_SSH_HOST", "pc")


def sync_mac():
    if not os.path.isdir(MAC_PRISM):
        raise RuntimeError(f"Mac Prism instance not found at {MAC_PRISM}")
    for folder in ("config", "kubejs"):
        src = os.path.join(REPO, folder)
        dst = os.path.join(MAC_PRISM, folder)
        if os.path.exists(dst):
            shutil.rmtree(dst)
        shutil.copytree(src, dst)
    sp_src = os.path.join(REPO, "shaderpacks")
    sp_dst = os.path.join(MAC_PRISM, "shaderpacks")
    os.makedirs(sp_dst, exist_ok=True)
    for fn in os.listdir(sp_src):
        if fn.endswith(".txt"):
            shutil.copy2(os.path.join(sp_src, fn), os.path.join(sp_dst, fn))
    print(f"Synced config/, kubejs/, and shader presets -> {MAC_PRISM}")


def sync_remote_windows():
    ps_check = base64.b64encode(
        'if (Get-Process javaw,prismlauncher -ErrorAction SilentlyContinue) { Write-Output "RUNNING"; exit 2 }; Write-Output "IDLE"'.encode("utf-16le")
    ).decode()
    out = subprocess.check_output(
        ["ssh", "-o", "ConnectTimeout=10", SSH_HOST, f"powershell -NoProfile -NonInteractive -EncodedCommand {ps_check}"],
        text=True,
    )
    if "IDLE" not in out:
        raise RuntimeError(f"Minecraft or PrismLauncher is running on {SSH_HOST}; close it first!")

    with tempfile.NamedTemporaryFile(suffix=".tar.gz", delete=False) as tf:
        tar_path = tf.name
    try:
        env = dict(os.environ, COPYFILE_DISABLE="1")
        subprocess.check_call(
            ["tar", "--no-xattrs", "-czf", tar_path, "-C", REPO, "config", "kubejs"],
            env=env,
        )
        subprocess.check_call(["scp", "-q", tar_path, f"{SSH_HOST}:AppData/Local/Temp/orrery_repo_sync.tar.gz"])
        ps_extract = base64.b64encode(r'''
$ErrorActionPreference = "Stop"
$mc = Join-Path $env:APPDATA "PrismLauncher\instances\The Living Orrery\minecraft"
$tar = Join-Path $env:LOCALAPPDATA "Temp\orrery_repo_sync.tar.gz"
Remove-Item -Recurse -Force -ErrorAction SilentlyContinue (Join-Path $mc "config\ftbquests\quests")
Remove-Item -Recurse -Force -ErrorAction SilentlyContinue (Join-Path $mc "kubejs")
& tar.exe -xzf $tar -C $mc
Remove-Item -Force $tar
Write-Output ("SYNCED_REMOTE SAVE_INTACT=" + (Test-Path (Join-Path $mc "saves\The Living Orrery")))
'''.encode("utf-16le")).decode()
        res = subprocess.check_output(
            ["ssh", "-o", "ConnectTimeout=15", SSH_HOST, f"powershell -NoProfile -NonInteractive -EncodedCommand {ps_extract}"],
            text=True,
        )
        print(res.strip())
    finally:
        if os.path.exists(tar_path):
            os.remove(tar_path)


def main():
    p = argparse.ArgumentParser(description="Sync The Living Orrery to local & remote Prism Launcher instances")
    p.add_argument("--mac-only", action="store_true")
    p.add_argument("--remote-only", action="store_true")
    args = p.parse_args()
    if not args.remote_only:
        sync_mac()
    if not args.mac_only:
        sync_remote_windows()


if __name__ == "__main__":
    main()
