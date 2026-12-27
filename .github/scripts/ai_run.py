#!/usr/bin/env python3
"""تنفيذ مهمة issue بـGemini ثم فتح PR. المفتاح من secrets.GEMINI_API_KEY فقط."""
import json, os, re, subprocess, sys, urllib.request

MODEL = os.environ.get("AI_MODEL", "gemini-3.5-flash-lite")
API = "https://generativelanguage.googleapis.com/v1beta/models/{m}:generateContent?key={k}"
ALLOWED_AUTHOR = "samisaleh875-ai"

def gemini(prompt: str) -> dict:
    key = os.environ["GEMINI_API_KEY"]
    body = {"contents": [{"parts": [{"text": prompt}]}],
            "generationConfig": {"responseMimeType": "application/json", "temperature": 0.2}}
    req = urllib.request.Request(API.format(m=MODEL, k=key), data=json.dumps(body).encode(),
                                 headers={"Content-Type": "application/json"}, method="POST")
    with urllib.request.urlopen(req, timeout=120) as r:
        data = json.loads(r.read())
    txt = data["candidates"][0]["content"]["parts"][0]["text"]
    txt = re.sub(r"^```(json)?|```$", "", txt.strip(), flags=re.M).strip()
    return json.loads(txt)

def safe_path(p: str) -> str:
    p = p.strip().lstrip("/")
    if not p or ".." in p.split("/") or p.startswith(".git/"):
        raise SystemExit(f"مسار مرفوض: {p}")
    return p

def main():
    author = os.environ.get("ISSUE_AUTHOR", "")
    if author != ALLOWED_AUTHOR:
        print(f"مرفوض: الـissue من {author} مش {ALLOWED_AUTHOR}")
        return
    title = os.environ.get("ISSUE_TITLE", "").strip()
    body = os.environ.get("ISSUE_BODY", "").strip()
    num = os.environ.get("ISSUE_NUMBER", "0")
    repo = os.environ["REPO"]
    token = os.environ["GH_TOKEN"]

    prompt = f"""أنت منفّذ مهام برمجية في مستودع git.
المهمة (عنوان): {title}
المهمة (تفصيل): {body}

قواعد صارمة:
- رجّع JSON فقط بالشكل: {{"commit_message": "...", "files": [{{"path": "...", "content": "..."}}]}}
- اكتب/عدّل الملفات المطلوبة فقط، ومسارات نسبية بدون / في البداية.
- كود كامل وجاهز، بدون أي مفاتيح أو أسرار.
- متلمسش ملفات تانية."""

    out = gemini(prompt)
    files = out.get("files") or []
    if not files:
        raise SystemExit("الموديل مرجّعش أي ملفات")
    msg = out.get("commit_message") or f"ai-run: {title}"

    for f in files:
        path = safe_path(f["path"])
        d = os.path.dirname(path)
        if d:
            os.makedirs(d, exist_ok=True)
        with open(path, "w", encoding="utf-8") as fh:
            fh.write(f["content"])
        print("كتب:", path)

    branch = f"ai/issue-{num}"
    subprocess.run(["git", "config", "user.email", "ai-run@users.noreply.github.com"], check=True)
    subprocess.run(["git", "config", "user.name", "ai-run"], check=True)
    subprocess.run(["git", "checkout", "-b", branch], check=True)
    for f in files:
        subprocess.run(["git", "add", safe_path(f["path"])], check=True)
    subprocess.run(["git", "commit", "-m", msg], check=True)
    subprocess.run(["git", "push", "-u", "origin", branch], check=True)

    pr = {"title": f"[ai-run] {title}", "head": branch, "base": "main",
          "body": f"ناتج تنفيذ تلقائي للمهمة #{num}.\n\nالملفات: " + ", ".join(f["path"] for f in files)}
    req = urllib.request.Request(f"https://api.github.com/repos/{repo}/pulls",
                                 data=json.dumps(pr).encode(),
                                 headers={"Authorization": f"Bearer {token}",
                                          "Accept": "application/vnd.github+json",
                                          "Content-Type": "application/json", "User-Agent": "ai-run"},
                                 method="POST")
    with urllib.request.urlopen(req, timeout=60) as r:
        prd = json.loads(r.read())
    print("PR:", prd["number"], prd["html_url"])

if __name__ == "__main__":
    main()
