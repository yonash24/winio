# הסרת רקע דרך ה-API של rembg (כשה-CLI שלו חסר תלויות כמו watchdog/gradio)
# שימוש:  python3 scripts/cut-bg.py in.png out.png
import sys

from rembg.bg import remove

src, dst = sys.argv[1], sys.argv[2]
with open(src, "rb") as f:
    data = f.read()
with open(dst, "wb") as f:
    f.write(remove(data))
print(f"cut {dst}")
