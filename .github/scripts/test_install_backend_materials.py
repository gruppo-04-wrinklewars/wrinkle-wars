import hashlib
import json
from pathlib import Path
import tempfile
import unittest
import zipfile
import install_backend_materials as installer


class DeliveryTest(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.root = Path(self.temp.name)
        self.stage = self.root / "stage"
        self.stage.mkdir()
        self.asset = self.root / "materials.zip"
        self.lock = self.root / "lock.json"
        self.files = {name: name.encode() for name in installer.REQUIRED if name != "SHA256SUMS.txt"}

    def prepare(self, wrong_manifest=False, extra=None):
        manifest = "\n".join(f"{hashlib.sha256(data).hexdigest()}  {name}" for name, data in self.files.items())
        if wrong_manifest:
            manifest = "0" * 64 + manifest[64:]
        with zipfile.ZipFile(self.asset, "w") as z:
            for name, data in self.files.items():
                z.writestr(name, data)
            z.writestr("SHA256SUMS.txt", manifest)
            if extra:
                z.writestr(*extra)
        self.lock.write_text(json.dumps({"backend_revision": "test", "sha256": hashlib.sha256(self.asset.read_bytes()).hexdigest(), "bytes": self.asset.stat().st_size, "entries": len(self.files) + 1 + bool(extra)}))

    def install(self, revision="test"):
        installer.install(self.lock, self.asset, self.stage, revision)

    def test_valid(self):
        self.prepare()
        self.install()
        for name, data in self.files.items():
            self.assertEqual((self.stage / name).read_bytes(), data)

    def test_revision(self):
        self.prepare()
        with self.assertRaisesRegex(ValueError, "revision"):
            self.install("other")

    def test_archive_sha(self):
        self.prepare()
        lock = json.loads(self.lock.read_text())
        lock["sha256"] = "0" * 64
        self.lock.write_text(json.dumps(lock))
        with self.assertRaisesRegex(ValueError, "SHA-256"):
            self.install()

    def test_missing_required(self):
        self.files.pop("database/wrinklewars.sql")
        self.prepare()
        with self.assertRaisesRegex(ValueError, "Required"):
            self.install()

    def test_manifest(self):
        self.prepare(wrong_manifest=True)
        with self.assertRaisesRegex(ValueError, "checksum"):
            self.install()

    def test_path_traversal(self):
        self.prepare(extra=("database/../outside.txt", b"x"))
        with self.assertRaisesRegex(ValueError, "Unsafe path"):
            self.install()

    def test_collision(self):
        self.prepare()
        (self.stage / "database").mkdir()
        (self.stage / "database/wrinklewars.sql").write_text("existing")
        with self.assertRaisesRegex(ValueError, "collision"):
            self.install()

    def test_outside_scope(self):
        self.prepare(extra=("frontend/src/app.js", b"x"))
        with self.assertRaisesRegex(ValueError, "Outside backend"):
            self.install()

    def package(self, corrupt=False):
        package = self.root / "package.zip"
        with zipfile.ZipFile(package, "w") as z:
            for path in ("README.md", "docker-compose.yml", "frontend/package.json", "backend/wrinkle-wars-backend/pom.xml", "marketing/README.md"):
                z.writestr("wrinkle-wars/" + path, b"source")
            for path in self.stage.rglob("*"):
                if path.is_file():
                    name = path.relative_to(self.stage).as_posix()
                    z.writestr("wrinkle-wars/" + name, b"corrupt" if corrupt and name == "database/wrinklewars.sql" else path.read_bytes())
        return package

    def test_final_package(self):
        self.prepare()
        self.install()
        installer.verify_package(self.lock, self.asset, self.stage, "test", self.package())

    def test_corrupt_final_package(self):
        self.prepare()
        self.install()
        with self.assertRaisesRegex(ValueError, "Final ZIP checksum"):
            installer.verify_package(self.lock, self.asset, self.stage, "test", self.package(corrupt=True))


if __name__ == "__main__":
    unittest.main()
