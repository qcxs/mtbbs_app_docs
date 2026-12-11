import os
from PIL import Image

src = r"C:\files\project\flutter\mtbbs_app_docs\tmp\assets"
dst = r"C:\files\project\flutter\mtbbs_app_docs\docs\public\shots"

# (源文件, 目标名, 裁剪框 (x0,y0,x1,y1) 或 None)
jobs = [
    ("image-20261211163433642.png", "home-01-overview.png",       None),
    ("image-20261211163450577.png", "guide-01-ads.png",           None),
    ("image-20261211163529232.png", "thread-01-wide.png",         None),
    ("image-20261211164504990.png", "thread-01-wide-dark.png",    None),
    ("image-20261211163604308.png", "thread-02-narrow.png",       None),
    ("image-20261211163655810.png", "write-01-editor.png",        None),
    ("image-20261211163805635.png", "write-02-mini-editor.png",   None),
    ("image-20261211163832868.png", "settings-01-home.png",       None),
    ("image-20261211163851918.png", "settings-02-page-gate.png",  None),
    ("image-20261211164017611.png", "account-01-site-picker.png", None),
    ("image-20261211164216403.png", "features-01-search-link.png", None),
    ("image-20261211164307695.png", "features-02-pm.png",         None),
    ("image-20261211164347365.png", "mcp-01-settings.png",        None),
    ("image-20261211164749233.png", "features-03-profile.png",    None),
    ("image-20261211164853657.png", "features-04-my-replies.png", None),
    ("image-20261211164926675.png", "features-05-credit-analysis.png", None),
    ("image-20261211164958779.png", "features-06-wall.png",       None),
    ("image-20261211165033868.png", "features-07-darkroom.png",   None),
]

for f, out, box in jobs:
    p = os.path.join(src, f)
    with Image.open(p) as im:
        im = im.convert("RGB") if im.mode not in ("RGB", "RGBA") else im
        w, h = im.size
        if box:
            x0, y0, x1, y1 = box
            im = im.crop((x0, y0, w if x1 is None else x1, h if y1 is None else y1))
        im.save(os.path.join(dst, out), optimize=True)
        print(f"{out:34s} {im.size[0]:5d}x{im.size[1]:5d}")

# 删掉旧编号的 L2 图（改名后重新生成）
old = [
    "thread-02-code-block.png", "thread-02-code-block-dark.png",
    "thread-03-code-block-folded.png", "thread-03-code-block-folded-dark.png",
    "thread-05-inline-styles.png", "thread-05-inline-styles-dark.png",
    "thread-06-table-wide.png", "thread-06-table-wide-dark.png",
    "thread-07-table-narrow.png", "thread-07-table-narrow-dark.png",
    "thread-08-list-quote.png", "thread-08-list-quote-dark.png",
]
for f in old:
    p = os.path.join(dst, f)
    if os.path.exists(p):
        os.remove(p)
print("旧图已清理")




