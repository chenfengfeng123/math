"""校验课件页面：练习题 JSON、工具名、章节属性。用法：python 校验.py <页面.html> [...]"""
import json, re, sys, pathlib

KIT = (pathlib.Path(__file__).parent / "assets" / "kit.js").read_text(encoding="utf-8")
TOOLS = set(re.findall(r"^T\.(\w+)=", KIT, re.M))


def check(path):
    s = pathlib.Path(path).read_text(encoding="utf-8")
    errs = []
    for m in re.finditer(r'<script type="application/json" class="qz">(.*?)</script>', s, re.S):
        try:
            items = json.loads(m.group(1))
        except json.JSONDecodeError as e:
            errs.append(f"练习题 JSON 解析失败（第 {s[:m.start()].count(chr(10)) + 1} 行附近）：{e}")
            continue
        for i, it in enumerate(items, 1):
            if "q" not in it or "a" not in it:
                errs.append(f"题目缺少 q 或 a：{it}")
            elif "o" in it and not (isinstance(it["a"], int) and 0 <= it["a"] < len(it["o"])):
                errs.append(f"选择题答案下标越界：{it['q'][:30]}")
    for t in re.findall(r'data-tool="(\w+)"', s):
        if t not in TOOLS:
            errs.append(f"未知工具：{t}")
    for sec in re.findall(r'<section class="lv[^"]*"([^>]*)>', s):
        for attr in ("id=", "data-c=", "data-title="):
            if attr not in sec:
                errs.append(f"单元缺少 {attr}：{sec[:60]}")
    if "../../assets/kit.js" not in s:
        errs.append("没有引用 ../../assets/kit.js")
    n_lv = len(re.findall(r'<section class="lv', s))
    n_q = len(re.findall(r'"q"\s*:', s))
    print(f"{path}: {n_lv} 个单元, {n_q} 道题, {'通过' if not errs else '有问题'}")
    for e in errs:
        print("  -", e)
    return not errs


if __name__ == "__main__":
    ok = all([check(p) for p in sys.argv[1:]])
    sys.exit(0 if ok else 1)
