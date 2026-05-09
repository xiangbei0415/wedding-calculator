from PIL import Image, ImageDraw, ImageFont


DESKTOP_PATH = r"C:\Users\p\Documents\New project\preview-desktop.png"
MOBILE_PATH = r"C:\Users\p\Documents\New project\preview-mobile.png"


FONT_REGULAR = r"C:\Windows\Fonts\msyh.ttc"
FONT_BOLD = r"C:\Windows\Fonts\msyhbd.ttc"


def font(size, bold=False):
    path = FONT_BOLD if bold else FONT_REGULAR
    return ImageFont.truetype(path, size)


def rounded(draw, box, radius, fill, outline=None, width=1):
    draw.rounded_rectangle(box, radius=radius, fill=fill, outline=outline, width=width)


def text(draw, xy, value, size, fill, bold=False):
    draw.text(xy, value, font=font(size, bold), fill=fill)


def desktop_preview():
    img = Image.new("RGB", (1440, 1180), "#fffdfd")
    draw = ImageDraw.Draw(img)

    rounded(draw, (0, 0, 1440, 1180), 0, "#fff8fb")
    draw.ellipse((1080, 10, 1420, 350), fill="#fce3ec")
    draw.ellipse((20, -40, 320, 260), fill="#ffffff")

    rounded(draw, (48, 42, 968, 302), 34, "#ffffff", "#f2d6e1", 2)
    text(draw, (88, 88), "WEDDING BUDGET PLANNER", 20, "#d97fa5", True)
    text(draw, (88, 150), "婚礼费用计算器", 56, "#523446", True)
    text(draw, (88, 220), "按城市、预算档位和婚礼规模快速估算总费用，自动生成清单和供应商参考。", 24, "#8a6677")
    rounded(draw, (88, 252, 280, 270), 9, "#f7c0d6")
    rounded(draw, (88, 282, 214, 300), 9, "#fbe0ea")

    rounded(draw, (1010, 42, 1392, 302), 34, "#ffffff", "#f2d6e1", 2)
    text(draw, (1044, 94), "预算速览", 34, "#523446", True)
    rounded(draw, (1044, 126, 1358, 180), 18, "#fff4f8", "#f2d6e1", 2)
    rounded(draw, (1044, 194, 1358, 248), 18, "#fff4f8", "#f2d6e1", 2)
    text(draw, (1070, 142), "婚礼城市  上海", 20, "#8a6677")
    text(draw, (1070, 210), "预计总花费  ¥356,000+", 24, "#c8648f", True)
    rounded(draw, (1044, 258, 1226, 282), 12, "#e78fb3")

    rounded(draw, (48, 334, 968, 1124), 34, "#ffffff", "#f2d6e1", 2)
    text(draw, (84, 390), "STEP 1", 20, "#d97fa5", True)
    text(draw, (84, 430), "婚礼基础设置", 34, "#523446", True)

    fields = [
        ("举办城市", "上海"),
        ("来宾人数", "180"),
        ("婚礼桌数", "18"),
        ("婚礼风格", "经典温馨"),
    ]
    x_positions = [84, 294, 504, 714]
    for (label, value), x in zip(fields, x_positions):
        rounded(draw, (x, 458, x + 190, 540), 18, "#fff7fa", "#f2d6e1", 2)
        text(draw, (x + 20, 486), label, 18, "#8a6677")
        text(draw, (x + 20, 516), value, 22, "#523446", True)

    text(draw, (84, 610), "STEP 2", 20, "#d97fa5", True)
    text(draw, (84, 650), "选择费用项目与档位", 34, "#523446", True)

    cards = [
        (84, 682, "彩礼", "传统礼金，可按家庭协商范围选择。", "常规 · 约 ¥108,000/项", "¥108,000"),
        (494, 682, "酒席", "按桌数计算，自动联动城市婚宴均价。", "热门酒店 · 约 ¥9,107/桌", "¥163,926"),
        (84, 872, "跟拍跟摄", "婚礼当天摄影摄像团队，适合小白直接选套餐。", "三机位 · 约 ¥8,976/项", "¥8,976"),
        (494, 872, "回礼伴手礼", "按来宾人数估算，适合生成清单。", "高颜值礼盒 · 约 ¥77/人", "¥13,781"),
    ]
    for x, y, title, note, tag, price in cards:
        rounded(draw, (x, y, x + 390, y + 170), 24, "#fff7fa", "#f2d6e1", 2)
        text(draw, (x + 24, y + 30), title, 30, "#523446", True)
        text(draw, (x + 24, y + 72), note, 18, "#8a6677")
        rounded(draw, (x + 24, y + 104, x + 210, y + 138), 12, "#fad7e4")
        text(draw, (x + 38, y + 112), tag, 16, "#a9567c")
        text(draw, (x + 246, y + 118), price, 24, "#c8648f", True)

    rounded(draw, (1000, 334, 1392, 718), 34, "#ffffff", "#f2d6e1", 2)
    text(draw, (1032, 390), "STEP 3", 20, "#d97fa5", True)
    text(draw, (1032, 430), "预算清单", 34, "#523446", True)
    rounded(draw, (1032, 458, 1360, 546), 22, "#fbe1eb")
    text(draw, (1056, 490), "总预算估算", 18, "#8a6677")
    text(draw, (1056, 522), "¥356,000+", 36, "#c8648f", True)
    rounded(draw, (1032, 566, 1360, 684), 22, "#fff7fa", "#f2d6e1", 2)
    text(draw, (1054, 602), "彩礼    常规            ¥108,000", 20, "#523446")
    text(draw, (1054, 636), "酒席    热门酒店        ¥163,926", 20, "#523446")
    text(draw, (1054, 670), "回礼    高颜值礼盒      ¥13,781", 20, "#523446")

    rounded(draw, (1000, 740, 1392, 1124), 34, "#ffffff", "#f2d6e1", 2)
    text(draw, (1032, 796), "STEP 4", 20, "#d97fa5", True)
    text(draw, (1032, 836), "供应商参考", 34, "#523446", True)
    rounded(draw, (1032, 866, 1360, 954), 22, "#fff7fa", "#f2d6e1", 2)
    rounded(draw, (1032, 970, 1360, 1058), 22, "#fff7fa", "#f2d6e1", 2)
    text(draw, (1056, 896), "影像服务", 16, "#a9567c")
    text(draw, (1056, 926), "海上白映像 / MARRY ME FILM", 21, "#523446", True)
    text(draw, (1056, 1000), "宴会场地", 16, "#a9567c")
    text(draw, (1056, 1030), "宝丽嘉宴会厅 / 和平饭店婚宴", 21, "#523446", True)

    img.save(DESKTOP_PATH)


def mobile_preview():
    img = Image.new("RGB", (430, 1380), "#fffdfd")
    draw = ImageDraw.Draw(img)
    rounded(draw, (0, 0, 430, 1380), 0, "#fff8fb")
    draw.ellipse((250, 20, 450, 220), fill="#fce3ec")

    rounded(draw, (16, 18, 414, 238), 28, "#ffffff", "#f2d6e1", 2)
    text(draw, (36, 52), "WEDDING BUDGET PLANNER", 12, "#d97fa5", True)
    text(draw, (36, 100), "婚礼费用计算器", 34, "#523446", True)
    text(draw, (36, 144), "电脑和手机都能用的小白婚礼预算工具。", 16, "#8a6677")
    rounded(draw, (36, 170, 186, 186), 8, "#f7c0d6")

    rounded(draw, (16, 254, 414, 374), 28, "#ffffff", "#f2d6e1", 2)
    text(draw, (36, 290), "预算速览", 24, "#523446", True)
    text(draw, (36, 326), "上海 · 18 桌 · 180 人", 16, "#8a6677")
    text(draw, (36, 354), "¥356,000+", 28, "#c8648f", True)

    rounded(draw, (16, 390, 414, 710), 28, "#ffffff", "#f2d6e1", 2)
    text(draw, (36, 426), "STEP 1", 12, "#d97fa5", True)
    text(draw, (36, 456), "基础设置", 24, "#523446", True)
    field_boxes = [(36, 480, "举办城市", "上海"), (224, 480, "来宾人数", "180"), (36, 568, "婚礼桌数", "18"), (224, 568, "婚礼风格", "经典温馨")]
    for x, y, label, value in field_boxes:
      rounded(draw, (x, y, x + 170, y + 70), 18, "#fff7fa", "#f2d6e1", 2)
      text(draw, (x + 16, y + 18), label, 14, "#8a6677")
      text(draw, (x + 16, y + 42), value, 18, "#523446", True)

    rounded(draw, (16, 726, 414, 1086), 28, "#ffffff", "#f2d6e1", 2)
    text(draw, (36, 762), "STEP 2", 12, "#d97fa5", True)
    text(draw, (36, 792), "费用项目", 24, "#523446", True)
    rounded(draw, (36, 816, 394, 894), 18, "#fff7fa", "#f2d6e1", 2)
    rounded(draw, (36, 908, 394, 986), 18, "#fff7fa", "#f2d6e1", 2)
    rounded(draw, (36, 1000, 394, 1058), 18, "#fde4ee")
    text(draw, (56, 846), "彩礼 / 酒席 / 跟拍 / 回礼", 18, "#523446", True)
    text(draw, (56, 874), "每个项目都能切换预算档位和数量", 14, "#8a6677")
    text(draw, (56, 938), "自动生成预算清单表格", 18, "#523446", True)
    text(draw, (56, 966), "适合婚礼筹备小白直接使用", 14, "#8a6677")
    text(draw, (56, 1022), "导出婚礼预算 CSV", 18, "#a9567c", True)

    rounded(draw, (16, 1102, 414, 1354), 28, "#ffffff", "#f2d6e1", 2)
    text(draw, (36, 1138), "STEP 3 / 4", 12, "#d97fa5", True)
    text(draw, (36, 1168), "清单与供应商", 24, "#523446", True)
    rounded(draw, (36, 1190, 394, 1252), 18, "#fff7fa", "#f2d6e1", 2)
    rounded(draw, (36, 1266, 394, 1328), 18, "#fff7fa", "#f2d6e1", 2)
    text(draw, (54, 1222), "总预算、单桌均价、项目小计一目了然", 17, "#523446", True)
    text(draw, (54, 1298), "上海本地摄影、宴会、策划供应商参考", 17, "#523446", True)

    img.save(MOBILE_PATH)


desktop_preview()
mobile_preview()
