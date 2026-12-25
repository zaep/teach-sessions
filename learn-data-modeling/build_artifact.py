"""Bundle the course into one page, so it can be published as a Claude artifact.

Reads lessons/*.html, reference/*.html and assets/*, writes artifact/index.html.
Each lesson or reference becomes a view reached by a hash link (#lesson-1).
Edit the source files, never the output. Run: python3 build_artifact.py
"""
import re
from pathlib import Path

ROOT = Path(__file__).parent
HEADER = "Data modeling"


def view_id(path):
    return f"lesson-{int(path.name[:4])}" if path.parent.name == "lessons" else path.stem


def text(pattern, html):
    return re.search(pattern, html, re.S).group(1).strip()


def view(path, ids):
    html = path.read_text(encoding="utf-8")
    vid = ids[path.name]
    body = text(r"<main>(.*)</main>", html)
    reference = 'class="reference"' in html

    def link(match):
        target = match.group(1)
        if target.startswith(("https://", "http://", "#")):
            return match.group(0)
        name = target.split("/")[-1]
        if name not in ids:
            raise SystemExit(f"{path.name}: link to {target} has no page in the artifact")
        return f'href="#{ids[name]}"'

    # Exercise files aren't part of the artifact: keep the name, drop the link.
    body = re.sub(r'<a href="\.\./exercises/[^"]*">(.*?)</a>', r"\1", body, flags=re.S)
    # Ids must stay unique once all pages share one document.
    for old in set(re.findall(r'\bid="([^"]+)"', body)) - {"quiz-score"}:
        body = body.replace(f'id="{old}"', f'id="{vid}-{old}"')
        body = body.replace(f"url(#{old})", f"url(#{vid}-{old})").replace(f'href="#{old}"', f'href="#{vid}-{old}"')
    body = re.sub(r'href="([^"]+)"', link, body)
    body = body.replace('<nav class="course">', '<nav class="course"><a href="#home">All lessons</a> · ', 1)
    entry = (f'<li><a href="#{vid}">{text(r"<h1>(.*?)</h1>", body)}'
             f'<small>{text(r"<p class=.subtitle.>(.*?)</p>", body)}</small></a></li>')
    kind = "reference" if reference else "lesson"
    return entry, f'<main id="{vid}" data-kind="{kind}" hidden>{body}</main>'


def main():
    lessons = sorted((ROOT / "lessons").glob("*.html"))
    references = sorted((ROOT / "reference").glob("*.html"))
    ids = {p.name: view_id(p) for p in lessons + references}
    built = {p: view(p, ids) for p in lessons + references}
    css = "\n".join(p.read_text(encoding="utf-8") for p in sorted((ROOT / "assets").glob("*.css"), key=lambda p: p.name != "style.css"))
    js = "\n".join(p.read_text(encoding="utf-8") for p in sorted((ROOT / "assets").glob("*.js")))
    js = js.replace("</script", r"<\/script")  # an inlined comment mentions the tag
    toc = lambda paths: '<ul class="toc">' + "".join(built[p][0] for p in paths) + "</ul>"

    page = f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Data modeling course</title>
<meta name="claude:search" content="A short course on data modeling: Kimball star schemas, Medallion layers and reviewing warehouse designs. Read a lesson, answer its quiz, and look things up in the cheat sheets. Plain book-like pages with a contents list. Also: lessons, tutorial, study notes, design review checklist.">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
{css}
</style>
</head>
<body>
<main id="home">
<h1>{HEADER}</h1>
<p class="subtitle">Kimball, Medallion, and how to review a warehouse design.</p>
<h2>Lessons</h2>
{toc(lessons)}
<h2>Reference</h2>
{toc(references)}
<p><small>The DuckDB exercises need a computer: their files are in the course repository.</small></p>
</main>
{"".join(built[p][1] for p in lessons + references)}
<script>
{js}
(function () {{
  const views = [...document.querySelectorAll("main")];
  function show() {{
    const view = views.find(v => v.id === location.hash.slice(1)) || views[0];
    views.forEach(v => v.hidden = v !== view);
    document.body.classList.toggle("reference", view.dataset.kind === "reference");
    scrollTo(0, 0);
  }}
  addEventListener("hashchange", show);
  show();
}})();
</script>
</body>
</html>
"""
    out = ROOT / "artifact" / "index.html"
    out.parent.mkdir(exist_ok=True)
    out.write_text(page, encoding="utf-8")
    print(f"{out.relative_to(ROOT)}: {len(lessons)} lessons, {len(references)} references, {len(page) // 1024} KB")


if __name__ == "__main__":
    main()
