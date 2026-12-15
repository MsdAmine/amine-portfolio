"""Create proportional delivery previews using the existing local Pillow tool.

Initial generation: --layouts <browser-layout-inventory.json>
Regeneration: use the planned widths in the existing derivative manifest.
Originals, approval manifests, credits and full-resolution URLs are never written.
"""
import argparse
import hashlib
import io
import json
import math
from pathlib import Path

from PIL import Image, ImageChops, ImageStat, __version__ as pillow_version, features

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / "public"
DIRECTORY = PUBLIC / "exhibition/projects/responsive"
MANIFEST = DIRECTORY / "manifest.json"
CATALOG = ROOT / "src/v3/data/responsiveScreenshots.ts"
LADDER = [208, 256, 320, 384, 512, 768, 1024, 1440, 2048, 2880]


def digest(data):
    return hashlib.sha256(data).hexdigest()


def originals():
    records = []
    for name in ["exhibition/projects/approved-assets.json", "exhibition/projects/ckd/selected-screenshots.json"]:
        for item in json.loads((PUBLIC / name).read_text(encoding="utf-8-sig")):
            records.append({**item, "approvalManifest": "/" + name})
    assert len(records) == 26
    return records


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--layouts", type=Path)
    parser.add_argument("--check", action="store_true")
    args = parser.parse_args()
    approved = originals()
    if args.check:
        manifest = json.loads(MANIFEST.read_text())
        assert len(manifest["images"]) == 26
        approved_by_url = {a["url"]: a for a in approved}
        for image in manifest["images"]:
            original = approved_by_url[image["original"]]
            data = (PUBLIC / original["url"].lstrip("/")).read_bytes()
            assert digest(data) == image["originalSha256"] == original["preparedSha256"]
            for variant in image["variants"]:
                file = PUBLIC / variant["url"].lstrip("/")
                assert digest(file.read_bytes()) == variant["sha256"]
                assert Image.open(file).size == (variant["width"], variant["height"])
                assert variant["width"] < image["width"]
                assert abs(variant["height"] - image["height"] * variant["width"] / image["width"]) <= 0.5
                assert file.stat().st_size == variant["bytes"] < image["originalBytes"]
                assert file.parent == DIRECTORY
                assert file.name == f"{image['key']}-{variant['width']}-{variant['sha256'][:8]}.webp"
        print("PASS: 26 originals and all responsive preview hashes/dimensions")
        return
    observations = {}
    if args.layouts:
        for row in json.loads(args.layouts.read_text())["rows"]:
            for image in row["images"]:
                for dpr in ([1, 2, 3] if row["viewport"] <= 430 else [1, 2]):
                    observations.setdefault(image["src"], []).append(math.ceil(image["width"] * dpr))
    previous = {i["original"]: i["plannedWidths"] for i in json.loads(MANIFEST.read_text())["images"]} if MANIFEST.exists() else {}
    images, exports = [], {}
    for asset in approved:
        source = PUBLIC / asset["url"].lstrip("/")
        data = source.read_bytes()
        sha = digest(data)
        assert sha == asset["preparedSha256"]
        with Image.open(source) as original:
            assert original.size == (asset["width"], asset["height"])
            picture = original.convert("RGBA" if "A" in original.getbands() else "RGB")
            icc = original.info.get("icc_profile")
        width, height = picture.size
        if args.layouts:
            assert asset["url"] in observations
            planned = sorted({next((w for w in LADDER if w >= need and w < width), width) for need in observations[asset["url"]]})
            planned = [w for w in planned if w <= width * 0.9]
        else:
            planned = previous[asset["url"]]
        variants = []
        for target in planned:
            resized = picture.resize((target, max(1, round(height * target / width))), Image.Resampling.LANCZOS)
            encoded = {}
            for encoding in ["lossless", "quality98", "quality95"]:
                output = io.BytesIO()
                options = {"format": "WEBP", "method": 6, "exact": True, "lossless": encoding == "lossless"}
                if encoding != "lossless":
                    options["quality"] = int(encoding[7:])
                if icc:
                    options["icc_profile"] = icc
                resized.save(output, **options)
                payload = output.getvalue()
                encoded[encoding] = payload
            # Preserve resized pixels losslessly when its byte cost is close.
            # Otherwise use a high-quality preview instead of forcing the
            # browser to select a much larger bitmap with similar file weight.
            lossless = encoded["lossless"]
            choices = ["lossless", "quality98", "quality95"] if len(lossless) <= len(encoded["quality98"]) * 1.15 else ["quality98", "quality95", "lossless"]
            candidate = None
            for encoding in choices:
                payload = encoded[encoding]
                if len(payload) > len(data) * 0.9:
                    continue
                decoded = Image.open(io.BytesIO(payload)).convert("RGB")
                error = ImageStat.Stat(ImageChops.difference(resized.convert("RGB"), decoded))
                mae = sum(error.mean) / 3
                mse = sum(v * v for v in error.rms) / 3
                psnr = 10 * math.log10(255 * 255 / mse) if mse else None
                if mae > 1.5 or (psnr is not None and psnr < 38):
                    continue
                candidate = {"width": target, "height": resized.height, "bytes": len(payload), "encoding": encoding, "meanAbsoluteError": round(mae, 4), "psnrDB": round(psnr, 3) if psnr is not None else None, "payload": payload}
                break
            if candidate:
                variants.append(candidate)
        # A smaller file must save at least 10% over its next larger available
        # candidate. Keep the larger, sharper source when the byte cost is close.
        keep = []
        larger_bytes = len(data)
        for variant in reversed(variants):
            if variant["bytes"] <= larger_bytes * 0.9:
                keep.append(variant)
                larger_bytes = variant["bytes"]
        keep.reverse()
        assert keep, f"No useful proportional preview for {asset['url']}"
        key = sha[:12]
        output_variants = []
        for variant in keep:
            payload = variant.pop("payload")
            name = f"{key}-{variant['width']}-{digest(payload)[:8]}.webp"
            assert name not in exports
            exports[name] = payload
            output_variants.append({**variant, "url": "/exhibition/projects/responsive/" + name, "sha256": digest(payload)})
        images.append({"original": asset["url"], "originalSha256": sha, "approvalManifest": asset["approvalManifest"], "width": width, "height": height, "originalBytes": len(data), "plannedWidths": planned, "key": key, "variants": output_variants})
    DIRECTORY.mkdir(parents=True, exist_ok=True)
    expected = set(exports) | {"manifest.json"}
    unexpected = {p.name for p in DIRECTORY.iterdir()} - expected
    assert not unexpected, f"Unreferenced files require explicit review; nothing removed: {unexpected}"
    for name, data in exports.items():
        (DIRECTORY / name).write_bytes(data)
    manifest = {"description": "Delivery previews derived from approved originals, without cropping or upscaling. Original capture credits, permissions and provenance remain authoritative at each approvalManifest and its linked records.", "generator": {"script": "scripts/v3-responsive-screenshots.py", "pillow": pillow_version, "webp": features.version("webp"), "resize": "Lanczos", "policy": "Prefer lossless within 15% of quality-98 bytes, otherwise quality 98; quality 95 only where needed for a 10% source saving. Require MAE <= 1.5/255 and PSNR >= 38 dB against the resized original. Drop near-source widths and byte-redundant candidates. Filenames include source and payload hashes."}, "images": images}
    MANIFEST.write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")
    entries = {i["original"]: [f"{v['url']} {v['width']}w" for v in i["variants"]] for i in images}
    catalog = '// Generated by scripts/v3-responsive-screenshots.py. Originals remain full-resolution targets.\nimport type { StudyImage } from "./projectStudies";\n\nconst previews: Record<string, string[]> = ' + json.dumps(entries, indent=2) + ';\n\nexport function screenshotSrcSet(image: StudyImage): string | undefined {\n  const preview = previews[image.src];\n  return preview ? [...preview, `${image.src} ${image.width}w`].join(", ") : undefined;\n}\n'
    CATALOG.write_text(catalog, encoding="utf-8")
    print(json.dumps({"originals": len(images), "derivatives": len(exports), "additionalImageBytes": sum(len(b) for b in exports.values()), "manifestBytes": MANIFEST.stat().st_size, "catalogBytes": CATALOG.stat().st_size}))


if __name__ == "__main__":
    main()
