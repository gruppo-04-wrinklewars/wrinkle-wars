#!/usr/bin/env python3
"""Verify and install the immutable backend delivery asset into a package stage."""
import argparse
import hashlib
import json
from pathlib import Path
import re
import stat
import zipfile

ROOT_FILES = {"README-materiali-backend.md", "SHA256SUMS.txt"}
PREFIXES = ("database/", "documentazione-tecnica/backend/", "documentazione-progetto/backend/")
REQUIRED = {
    "database/wrinklewars.sql", "database/wrinklewars.dump", "database/README.md",
    "database/schema/schema.sql", "database/schema/schema-er.pdf", "database/schema/schema-er.svg",
    "database/schema/schema-er.dot", "database/schema/schema-catalog.json",
    "database/schema/database-dictionary.html", "database/schema/table-counts.txt",
    "database/schema/restore-schema-comparison.json",
    "documentazione-progetto/backend/Wrinkle_Wars_Analisi_Tecnica_Backend.pdf",
    "documentazione-progetto/backend/Regolamento.md",
    "documentazione-tecnica/backend/openapi.json", "documentazione-tecnica/backend/openapi.yaml",
    "documentazione-tecnica/backend/openapi-verification.txt", "documentazione-tecnica/backend/README.md",
    "documentazione-tecnica/backend/README-backend.md", "documentazione-tecnica/backend/javadoc-maven.log",
    "documentazione-tecnica/backend/swagger/index.html", "documentazione-tecnica/backend/swagger/openapi-spec.js",
    "documentazione-tecnica/backend/swagger/swagger-ui-bundle.js", "documentazione-tecnica/backend/swagger/swagger-ui.css",
    "documentazione-tecnica/backend/swagger/swagger-ui-standalone-preset.js",
    "documentazione-tecnica/backend/javadoc/index.html", "documentazione-tecnica/backend/javadoc/allclasses-index.html",
    "documentazione-tecnica/backend/javadoc/allpackages-index.html", "documentazione-tecnica/backend/javadoc/type-search-index.js",
    "documentazione-tecnica/backend/javadoc/member-search-index.js",
    "documentazione-tecnica/backend/guide-backend/API_CONTRACTS.md",
} | ROOT_FILES


def require(condition, message):
    if not condition:
        raise ValueError(message)


def digest(stream):
    h = hashlib.sha256()
    for chunk in iter(lambda: stream.read(1024 * 1024), b""):
        h.update(chunk)
    return h.hexdigest()


def safe_name(name):
    parts = name.split("/")
    require(not any(p in ("", ".", "..") for p in parts), f"Unsafe path: {name}")
    require(not any(c in name for c in "\\:\x00\r\n"), f"Unsafe path: {name}")
    require(name in ROOT_FILES or name.startswith(PREFIXES), f"Outside backend materials: {name}")
    return parts


def install(lock_path, archive, stage, revision):
    lock = json.loads(lock_path.read_text(encoding="utf-8"))
    require(lock["backend_revision"] == revision, "Backend revision differs from delivery lock; regenerate materials")
    require(archive.stat().st_size == lock["bytes"], "Delivery asset size mismatch")
    with archive.open("rb") as f:
        require(digest(f) == lock["sha256"], "Delivery asset SHA-256 mismatch")
    require(stage.is_dir() and not stage.is_symlink(), "Invalid package stage")
    with zipfile.ZipFile(archive) as z:
        infos = z.infolist()
        require(len(infos) == lock["entries"], "Delivery asset entry count mismatch")
        names = {}
        folded = set()
        for info in infos:
            name = info.filename
            parts = safe_name(name)
            mode = (info.external_attr >> 16) & 0xFFFF
            require(not info.is_dir() and stat.S_IFMT(mode) in (0, stat.S_IFREG), f"Non-regular ZIP entry: {name}")
            require(name.casefold() not in folded, f"Duplicate ZIP path: {name}")
            folded.add(name.casefold())
            names[name] = info
            target = stage.joinpath(*parts)
            require(not target.exists() and not target.is_symlink(), f"Package collision: {name}")
            for i in range(1, len(parts)):
                parent = stage.joinpath(*parts[:i])
                require(not parent.is_symlink() and (not parent.exists() or parent.is_dir()), f"Unsafe package parent: {parent}")
        require(REQUIRED <= names.keys(), f"Required materials missing: {sorted(REQUIRED - names.keys())}")
        manifest = z.read("SHA256SUMS.txt").decode("utf-8")
        expected = {}
        for line in manifest.splitlines():
            if not line.strip():
                continue
            match = re.fullmatch(r"([0-9a-f]{64})  (.+)", line)
            require(match is not None, "Malformed SHA256SUMS.txt")
            sha, name = match.groups()
            safe_name(name)
            require(name not in expected and name != "SHA256SUMS.txt", f"Duplicate/self manifest path: {name}")
            expected[name] = sha
        require(set(expected) == set(names) - {"SHA256SUMS.txt"}, "Manifest and ZIP file list differ")
        for name, info in names.items():
            path = stage.joinpath(*safe_name(name))
            path.parent.mkdir(parents=True, exist_ok=True)
            h = hashlib.sha256()
            with z.open(info) as source, path.open("xb") as target:
                for chunk in iter(lambda: source.read(1024 * 1024), b""):
                    h.update(chunk)
                    target.write(chunk)
            if name in expected:
                require(h.hexdigest() == expected[name], f"Delivery file checksum mismatch: {name}")
        # Read back the installed files, including the manifest, rather than trusting extraction alone.
        for name, sha in expected.items():
            with stage.joinpath(*safe_name(name)).open("rb") as f:
                require(digest(f) == sha, f"Installed file checksum mismatch: {name}")
        require((stage / "SHA256SUMS.txt").read_bytes() == manifest.encode("utf-8"), "Installed manifest differs")
    print(f"BACKEND DELIVERY MATERIALS VERIFIED: {len(names)} files, revision {revision}")


def verify_package(lock_path, archive, stage, revision, package):
    lock = json.loads(lock_path.read_text(encoding="utf-8"))
    require(lock["backend_revision"] == revision, "Backend revision differs from delivery lock")
    require(archive.stat().st_size == lock["bytes"], "Delivery asset size mismatch")
    with archive.open("rb") as f:
        require(digest(f) == lock["sha256"], "Delivery asset SHA-256 mismatch")
    with zipfile.ZipFile(archive) as source, zipfile.ZipFile(package) as result:
        manifest = source.read("SHA256SUMS.txt")
        expected = {}
        for line in manifest.decode("utf-8").splitlines():
            if not line.strip():
                continue
            match = re.fullmatch(r"([0-9a-f]{64})  (.+)", line)
            require(match is not None, "Malformed SHA256SUMS.txt")
            sha, name = match.groups()
            safe_name(name)
            require(name not in expected and name != "SHA256SUMS.txt", f"Duplicate/self manifest path: {name}")
            expected[name] = sha
        expected["SHA256SUMS.txt"] = hashlib.sha256(manifest).hexdigest()
        require(len(expected) == lock["entries"] and REQUIRED <= expected.keys(), "Final package material count or required files mismatch")
        names = result.namelist()
        require(len(names) == len(set(names)), "Duplicate final ZIP entries")
        for path in ("README.md", "docker-compose.yml", "frontend/package.json", "backend/wrinkle-wars-backend/pom.xml", "marketing/README.md"):
            require("wrinkle-wars/" + path in names, f"Missing source file in final ZIP: {path}")
        for name, sha in expected.items():
            full_name = "wrinkle-wars/" + name
            require(full_name in names, f"Missing final ZIP entry: {name}")
            with result.open(full_name) as f:
                require(digest(f) == sha, f"Final ZIP checksum mismatch: {name}")
            with stage.joinpath(*safe_name(name)).open("rb") as f:
                require(digest(f) == sha, f"Staged file checksum mismatch: {name}")
    print(f"FINAL PACKAGE VERIFIED: {len(expected)} backend materials, source roots and hashes")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--lock", type=Path, required=True)
    parser.add_argument("--archive", type=Path, required=True)
    parser.add_argument("--stage", type=Path, required=True)
    parser.add_argument("--backend-revision", required=True)
    parser.add_argument("--verify-package", type=Path)
    args = parser.parse_args()
    if args.verify_package:
        verify_package(args.lock, args.archive, args.stage, args.backend_revision, args.verify_package)
    else:
        install(args.lock, args.archive, args.stage, args.backend_revision)
