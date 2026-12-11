# -*- coding: utf-8 -*-
"""把手工截的原图导入文档站（按 `tmp/截图.md` 的文件名映射命名）。

用法（在文档站仓库根执行）：
    python scripts/import-screenshots.py

路径规则（**不写死本机绝对路径**）：
  - 源目录：`<仓库根>/tmp/assets`（可用环境变量 MTBBS_SHOTS_SRC 覆盖）
  - 目标目录：`<仓库根>/docs/public/shots`

说明：`tmp/` 已在 .gitignore 中，原图不入库；需要重新导入时把原图放回该目录。
本脚本**不裁剪**图片（原件保留原样），也**不删除**其它图片——细节图由
`mtbbs_app/tool/docshot/shot_test.dart` 生成，两者互不干扰。
"""

import os
import sys
from pathlib import Path

from PIL import Image

REPO_ROOT = Path(__file__).resolve().parents[1]
SRC = Path(os.environ.get("MTBBS_SHOTS_SRC", REPO_ROOT / "tmp" / "assets"))
DST = REPO_ROOT / "docs" / "public" / "shots"

# (源文件名, 目标文件名, 裁剪框 (x0,y0,x1,y1) 或 None)
# 约定：不裁剪。若确实需要裁，在这里写死坐标并在此注释原因。
JOBS = [
    ("image-20261211163433642.png", "home-01-overview.png", None),
    ("image-20261211163450577.png", "guide-01-ads.png", None),
    ("image-20261211163529232.png", "thread-01-wide.png", None),
    ("image-20261211164504990.png", "thread-01-wide-dark.png", None),
    ("image-20261211163604308.png", "thread-02-narrow.png", None),
    ("image-20261211163655810.png", "write-01-editor.png", None),
    ("image-20261211163805635.png", "write-02-mini-editor.png", None),
    ("image-20261211163832868.png", "settings-01-home.png", None),
    ("image-20261211163851918.png", "settings-02-page-gate.png", None),
    ("image-20261211164017611.png", "account-01-site-picker.png", None),
    ("image-20261211164216403.png", "features-01-search-link.png", None),
    ("image-20261211164307695.png", "features-02-pm.png", None),
    ("image-20261211164347365.png", "mcp-01-settings.png", None),
    ("image-20261211164749233.png", "features-03-profile.png", None),
    ("image-20261211164853657.png", "features-04-my-replies.png", None),
    ("image-20261211164926675.png", "features-05-credit-analysis.png", None),
    ("image-20261211164958779.png", "features-06-wall.png", None),
    ("image-20261211165033868.png", "features-07-darkroom.png", None),
]


def main() -> int:
    if not SRC.is_dir():
        print(f"源目录不存在：{SRC}")
        print("把原图放回 tmp/assets（或设置 MTBBS_SHOTS_SRC）后重试。")
        return 1

    DST.mkdir(parents=True, exist_ok=True)
    missing = 0
    for src_name, out_name, box in JOBS:
        src = SRC / src_name
        if not src.is_file():
            print(f"跳过（缺原图）：{src_name}")
            missing += 1
            continue
        with Image.open(src) as im:
            if im.mode not in ("RGB", "RGBA"):
                im = im.convert("RGB")
            if box:
                w, h = im.size
                x0, y0, x1, y1 = box
                im = im.crop((x0, y0, w if x1 is None else x1, h if y1 is None else y1))
            im.save(DST / out_name, optimize=True)
            print(f"{out_name:34s} {im.size[0]:5d}x{im.size[1]:5d}")

    print(f"\n完成：导入 {len(JOBS) - missing} 张，缺原图 {missing} 张。")
    return 0 if missing == 0 else 2


if __name__ == "__main__":
    sys.exit(main())