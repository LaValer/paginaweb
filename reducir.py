# Achica las fotos del celular y las numera 1.jpg, 2.jpg...
# 1) pip install pillow   2) pon las fotos en originales/2025-12/ etc.   3) python reducir.py
from pathlib import Path
from PIL import Image, ImageOps

for carpeta in sorted(Path("originales").iterdir()):
    destino = Path("img") / carpeta.name
    destino.mkdir(parents=True, exist_ok=True)
    fotos = sorted(f for f in carpeta.iterdir() if f.suffix.lower() in (".jpg", ".jpeg", ".png"))
    for n, foto in enumerate(fotos, 1):
        im = ImageOps.exif_transpose(Image.open(foto)).convert("RGB")  # respeta la orientaci�n
        im.thumbnail((1600, 1600))
        im.save(destino / f"{n}.jpg", quality=85)  # no copia la ubicaci�n GPS
    print(carpeta.name, len(fotos), "fotos")
