"""Prepare a local product photo and a before/after review page with Pillow."""

import argparse
import html
import os
import re
from pathlib import Path
from urllib.parse import quote

from PIL import Image, ImageChops, ImageEnhance, ImageOps, ImageStat


ROOT = Path(__file__).resolve().parent.parent
CANVAS_SIZE = 1200
FRAMED_SIZE = 1020
BACKGROUND = (255, 255, 255)


def open_photo(path):
    with Image.open(path) as source:
        photo = ImageOps.exif_transpose(source).convert("RGBA")
    canvas = Image.new("RGBA", photo.size, (*BACKGROUND, 255))
    canvas.alpha_composite(photo)
    return canvas.convert("RGB")


def frame_photo(photo, square_only):
    width, height = photo.size
    edge = max(1, min(width, height) // 32)
    corners = (
        (0, 0, edge, edge),
        (width - edge, 0, width, edge),
        (0, height - edge, edge, height),
        (width - edge, height - edge, width, height),
    )
    near_white_corners = all(
        min(ImageStat.Stat(photo.crop(corner)).median) >= 245 for corner in corners
    )
    if square_only or not near_white_corners:
        return photo, "Full original frame retained for review."

    background = Image.new("RGB", photo.size, BACKGROUND)
    difference = ImageChops.difference(photo, background).convert("L")
    bounds = difference.point(lambda value: 255 if value > 18 else 0).getbbox()
    if bounds is None:
        return photo, "Full original frame retained. The outline could not be located."

    left, top, right, bottom = bounds
    margin = round(max(width, height) * 0.04)
    crop = (
        max(0, left - margin),
        max(0, top - margin),
        min(width, right + margin),
        min(height, bottom + margin),
    )
    return photo.crop(crop), "Near-white edges trimmed with an allowance around the product."


def relative_image_url(target, page):
    return quote(Path(os.path.relpath(target, page.parent)).as_posix())


def write_preview(source, studio, page, title, note, size):
    original_url = relative_image_url(source, page)
    studio_url = relative_image_url(studio, page)
    page.parent.mkdir(parents=True, exist_ok=True)
    page.write_text(
        f"""<!doctype html>
<html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{html.escape(title)}</title>
<style>
body{{background:#f3efea;color:#27211e;font:16px/1.5 system-ui,sans-serif;margin:0}}
main{{max-width:1160px;margin:auto;padding:2rem}}section{{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr));gap:1.5rem}}
figure{{margin:0;background:white;padding:1rem;border:1px solid #ddd3cb;border-radius:12px}}
img{{display:block;width:100%;aspect-ratio:1;object-fit:contain}}figcaption{{margin-top:.5rem}}
</style><main><h1>{html.escape(title)}</h1><p>{html.escape(note)}</p>
<section><figure><img src="{original_url}" alt="Original product photo"><figcaption>Original · {size[0]} × {size[1]}</figcaption></figure>
<figure><img src="{studio_url}" alt="Square studio preview"><figcaption>Studio preview · 1200 × 1200 WebP</figcaption></figure></section>
</main></html>""",
        encoding="utf-8",
    )


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("product_id", type=int)
    parser.add_argument("slug")
    parser.add_argument("source", type=Path, help="Original photo stored inside the project")
    parser.add_argument("--name", help="Product name shown on the review page")
    parser.add_argument("--square-only", action="store_true", help="Keep the full original frame")
    parser.add_argument("--brightness", type=float, default=1.0)
    args = parser.parse_args()
    if args.product_id < 1 or not re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", args.slug):
        parser.error("Provide a positive product ID and a lowercase, hyphenated slug.")
    source = args.source.resolve()
    if not source.is_relative_to(ROOT) or not source.is_file():
        parser.error("The original photo must be an existing file inside the project.")

    studio = ROOT / "src/assets/products/studio" / f"{args.product_id}-{args.slug}.webp"
    if source == studio.resolve():
        parser.error("Choose a separate original photo as input.")

    photo = open_photo(source)
    framed, note = frame_photo(photo, args.square_only)
    framed = ImageOps.contain(framed, (FRAMED_SIZE, FRAMED_SIZE), Image.Resampling.LANCZOS)
    if args.brightness != 1.0:
        framed = ImageEnhance.Brightness(framed).enhance(args.brightness)
    studio_image = Image.new("RGB", (CANVAS_SIZE, CANVAS_SIZE), BACKGROUND)
    studio_image.paste(framed, ((CANVAS_SIZE - framed.width) // 2, (CANVAS_SIZE - framed.height) // 2))
    studio.parent.mkdir(parents=True, exist_ok=True)
    studio_image.save(studio, "WEBP", quality=85, method=6)

    title = args.name or f"Product {args.product_id} studio photo"
    page = ROOT / "preview/studio-images" / f"{args.product_id}-before-after.html"
    write_preview(source, studio, page, title, note, photo.size)
    print(studio.relative_to(ROOT).as_posix())
    print(page.relative_to(ROOT).as_posix())


if __name__ == "__main__":
    main()
