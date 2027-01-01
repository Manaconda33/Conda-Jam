#!/usr/bin/env python3
"""Reassemble and validate the exact accepted lab from the committed bank and Court-52 assets."""
from pathlib import Path
import argparse, hashlib, json, shutil, zipfile
HERE=Path(__file__).resolve().parent
REPO=HERE.parents[1]
def digest(p): return hashlib.sha256(p.read_bytes()).hexdigest()
def verify(p,meta):
    if not p.is_file() or p.stat().st_size!=meta["bytes"] or digest(p)!=meta["sha256"]:
        raise SystemExit("Missing or mismatched bytes: "+str(p))
def main():
    ap=argparse.ArgumentParser()
    ap.add_argument("output",type=Path,help="New output directory (must not exist)")
    ns=ap.parse_args()
    out=ns.output.resolve()
    manifest=json.loads((HERE/"manifest.json").read_text())
    if out.exists():raise SystemExit("Output already exists; choose a fresh directory.")
    for name,meta in manifest["parts"].items():verify(HERE/name,meta)
    public={n:v for n,v in manifest["files"].items() if n.startswith("public/")}
    for name,meta in public.items():verify(REPO/name,meta)
    out.mkdir(parents=True)
    for name in manifest["parts"]:
        with zipfile.ZipFile(HERE/name) as z:
            for info in z.infolist():
                p=Path(info.filename)
                if p.is_absolute() or ".." in p.parts or info.filename not in manifest["files"]:raise SystemExit("Unexpected archive member")
                dest=out/p;dest.parent.mkdir(parents=True,exist_ok=True)
                with z.open(info) as a, dest.open("wb") as b:shutil.copyfileobj(a,b)
    for name in public:
        dest=out/name;dest.parent.mkdir(parents=True,exist_ok=True);shutil.copy2(REPO/name,dest)
    for name,meta in manifest["files"].items():verify(out/name,meta)
    actual={str(p.relative_to(out)).replace("\\","/") for p in out.rglob("*") if p.is_file()}
    if actual!=set(manifest["files"]):raise SystemExit("File set mismatch")
    print(f"Verified {len(actual)} files; exact HTML SHA-256 {digest(out/'index.html')}")
if __name__=="__main__":main()
