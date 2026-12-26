#!/usr/bin/env python3
"""Indice compacto de rutas y símbolos JS/TS para una copia Git de Miravalles."""
import argparse
import json
import re
import subprocess
from pathlib import Path

def git(root, *args):
    return subprocess.check_output(["git", "-C", str(root), *args], text=True).strip()

ROOT = Path(git(Path.cwd(), "rev-parse", "--show-toplevel"))
CACHE = Path(git(ROOT, "rev-parse", "--absolute-git-dir")) / "ai-context-v1.json"
EXT = {".js", ".jsx", ".ts", ".tsx", ".mjs", ".sql"}
PATTERN = re.compile(r"^\s*(?:export\s+)?(?:default\s+)?(?:async\s+)?(?:function|class|const|let|var|interface|type)\s+([\w$]+)\b")

def inventory():
    paths = git(ROOT, "ls-files", "-z", "--", "src", "scripts").split("\0")
    result = []
    for name in paths:
        p = ROOT / name
        if p.suffix not in EXT or not p.is_file() or p.is_symlink():
            continue
        stat = p.stat()
        if stat.st_size > 512_000:
            continue
        result.append([name, stat.st_mtime_ns, stat.st_size])
    return result

def index():
    state = {"head": git(ROOT, "rev-parse", "HEAD"), "files": inventory()}
    try:
        cached = json.loads(CACHE.read_text(encoding="utf-8"))
        if cached.get("state") == state:
            return cached
    except (OSError, ValueError):
        pass
    entries = []
    for name, _, _ in state["files"]:
        symbols = []
        for n, line in enumerate((ROOT / name).read_text(encoding="utf-8", errors="replace").splitlines(), 1):
            m = PATTERN.match(line)
            if m:
                symbols.append([m.group(1), n])
        entries.append({"path": name, "symbols": symbols})
    result = {"state": state, "entries": entries}
    tmp = CACHE.with_suffix(".tmp")
    tmp.write_text(json.dumps(result, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    tmp.replace(CACHE)
    return result

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("command", choices=["map", "find", "refresh"])
    parser.add_argument("term", nargs="?", default="")
    parser.add_argument("--limit", type=int, default=12)
    args = parser.parse_args()
    limit = max(1, min(args.limit, 40))
    if args.command == "find" and not args.term.strip():
        parser.error("find requiere un término")
    if args.command == "refresh":
        CACHE.unlink(missing_ok=True)
    data = index()
    entries = data["entries"]
    print("HEAD:", data["state"]["head"][:12], "| archivos:", len(entries))
    if args.command == "refresh":
        print("Índice actualizado:", sum(len(e["symbols"]) for e in entries), "símbolos aproximados")
    elif args.command == "map":
        groups = {}
        for e in entries:
            key = "/".join(e["path"].split("/")[:2])
            groups[key] = groups.get(key, 0) + 1
        for key, count in sorted(groups.items()):
            print(f"{key}: {count} archivos")
    else:
        term = args.term.casefold()
        hits = []
        for e in entries:
            for symbol, n in e["symbols"]:
                if term in symbol.casefold():
                    hits.append((0 if term == symbol.casefold() else 1, f'{e["path"]}:{n} {symbol}'))
            if term in e["path"].casefold():
                hits.append((2, e["path"]))
        for _, hit in sorted(hits)[:limit]:
            print(hit)
        print(f"{min(limit, len(hits))}/{len(hits)} resultados. Verificar fuente con git grep o lectura focalizada.")

if __name__ == "__main__":
    main()
