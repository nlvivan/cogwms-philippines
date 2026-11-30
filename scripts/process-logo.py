import sys
from PIL import Image, ImageDraw

src = sys.argv[1]
out_dir = sys.argv[2]

im = Image.open(src).convert("RGB")
# Drop the stray cursor on the far left, keep the logo area
im = im.crop((95, 20, im.width - 5, im.height - 20))

# White-background version (guaranteed-clean fallback), tightly cropped
def trim_white(img, thresh=245):
    from PIL import ImageChops, Image as I
    bg = I.new("RGB", img.size, (255, 255, 255))
    diff = ImageChops.difference(img, bg).convert("L")
    bbox = diff.point(lambda p: 255 if p > (255 - thresh) else 0).getbbox()
    return img.crop(bbox) if bbox else img

white_ver = trim_white(im)
pad = 24
w = Image.new("RGB", (white_ver.width + pad * 2, white_ver.height + pad * 2), (255, 255, 255))
w.paste(white_ver, (pad, pad))
w.save(f"{out_dir}/logo-white.png")

# Transparent version: flood-fill only the connected OUTER white, so
# interior white lettering ("We Exalt You Jesus!") is preserved.
rgba = im.convert("RGBA")
MAGIC = (255, 0, 254, 255)
seeds = [
    (1, 1), (rgba.width - 2, 1), (1, rgba.height - 2), (rgba.width - 2, rgba.height - 2),
    (rgba.width // 2, 1), (rgba.width // 2, rgba.height - 2),
    (1, rgba.height // 2), (rgba.width - 2, rgba.height // 2),
]
for s in seeds:
    try:
        ImageDraw.floodfill(rgba, s, MAGIC, thresh=55)
    except Exception:
        pass

px = rgba.load()
for y in range(rgba.height):
    for x in range(rgba.width):
        r, g, b, a = px[x, y]
        if (r, g, b) == MAGIC[:3]:
            px[x, y] = (0, 0, 0, 0)

bbox = rgba.getbbox()
if bbox:
    rgba = rgba.crop(bbox)
# square canvas with transparent padding
size = max(rgba.width, rgba.height) + 40
canvas = Image.new("RGBA", (size, size), (0, 0, 0, 0))
canvas.paste(rgba, ((size - rgba.width) // 2, (size - rgba.height) // 2), rgba)
canvas.save(f"{out_dir}/logo.png")

# Favicon
canvas.resize((64, 64), Image.LANCZOS).save(f"{out_dir}/logo-64.png")
print(f"logo.png {canvas.size}  logo-white.png {w.size}")
