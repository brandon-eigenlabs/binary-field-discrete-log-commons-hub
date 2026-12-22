"""Build the standalone offline Research Library HTML from verified edition-NNN and wiki-NNN Git tags."""
from collections import Counter
from fractions import Fraction
import hashlib
import json
import os
from pathlib import Path
import re
import subprocess
import sys

here = Path(__file__).resolve().parent
repo = Path(os.environ.get("HUB", here.parent)).resolve()
ed = int(sys.argv[1])
code = f"{ed:03d}"
wiki = f"wiki-{code}"
store = f"edition-{code}"


def git(*args):
    return subprocess.check_output(["git", "-C", str(repo), *args])


def at(ref, path):
    return git("show", f"{ref}:{path}")


tag_text = git("cat-file", "-p", store).decode("utf-8")
collection = re.search(r"\nCollection ([0-9a-f]{64})\n", tag_text)[1]
edition = re.search(r"\nEdition ([0-9a-f]{64})\n", tag_text)[1]
approval = re.search(r"\nApproval ([0-9a-f]{64})\n", tag_text)[1]
inv_tag = re.search(r"\nInventory (sha256:[0-9a-f]{64})\n", tag_text)[1]
store_commit = re.search(r"\nStore ([0-9a-f]{40})\n", tag_text)[1]
reader_commit = re.search(r"\nReader ([0-9a-f]{40})\n", tag_text)[1]

sig_paths = [
    p for p in git("ls-tree", "-r", "--name-only", store).decode("utf-8").splitlines()
    if p.endswith("/" + approval)
]
assert len(sig_paths) == 1, f"Expected 1 approval statement for {approval}, got {sig_paths}"
approval_stmt = json.loads(at(store, sig_paths[0]))
signed_members = approval_stmt["body"]["contents"]["members"]

inv_bytes = at(wiki, "inventory.json")
inv_digest = "sha256:" + hashlib.sha256(inv_bytes).hexdigest()
assert inv_digest == inv_tag, f"Inventory digest mismatch: {inv_digest} != {inv_tag}"
assert at(store, "blobs/sha256/" + inv_digest[7:]) == inv_bytes
inv = json.loads(inv_bytes)
assert inv["collection"] == collection

members = {m["path"]: m["content"] for m in inv["files"]}
members["inventory.json"] = inv_digest
want = Counter([(m["role"], m["content"]) for m in inv["files"]] + [("inventory", inv_digest)])
have = Counter((m["role"], m["content"]) for m in signed_members)
assert len(members) == len(inv["files"]) + 1 == len(signed_members)
assert want == have, "Signed approval members differ from inventory.json"


def verified_bytes(path):
    b = at(wiki, path)
    digest = "sha256:" + hashlib.sha256(b).hexdigest()
    assert digest == members[path], f"Hash mismatch for {path}"
    assert at(store, "blobs/sha256/" + digest[7:]) == b, f"Store/wiki mismatch for {path}"
    return b


def get_json(path):
    return json.loads(verified_bytes(path).decode("utf-8"))


def get_text(path):
    return verified_bytes(path).decode("utf-8")


# Verify ALL members listed in inventory.json byte-for-byte
for path in sorted(members):
    verified_bytes(path)

frontier = get_json("data/frontier.json")
subs_doc = get_json("data/submissions.json")
bib_doc = get_json("data/bibliography.json")
leads_doc = get_json("data/leads.json")
graph_doc = get_json("data/semantic-graph.jsonld")

# Build digest -> path map from inventory and extract concept/semantic links
digest_to_meta = {m["content"]: m for m in inv["files"]}
urn_to_path = {f"urn:rc:{m['content']}": m["path"] for m in inv["files"]}


def parse_md_title(md_text, fallback):
    for line in md_text.splitlines():
        if line.startswith("# "):
            return line[2:].strip()
    return fallback


def strip_frontmatter(md_text):
    if md_text.startswith("---\n"):
        end = md_text.find("\n---\n", 4)
        if end != -1:
            return md_text[end + 5 :].lstrip()
    return md_text


def first_paragraph(md_text):
    body = strip_frontmatter(md_text)
    buf = []
    for line in body.splitlines():
        s = line.strip()
        if not s:
            if buf:
                break
            continue
        if s.startswith("#") or s.startswith(">") or s.startswith("|") or s.startswith("```"):
            if buf:
                break
            continue
        buf.append(s)
    return " ".join(buf)[:360]


# Concepts from concepts/*.md + semantic graph neighbors
concept_neighbors = {}
for node in graph_doc["@graph"]:
    p = node.get("rc:path", "")
    if p.startswith("concepts/") and p.endswith(".md"):
        cid = p[len("concepts/") : -3]
        rels = []
        for r in node.get("rc:relations", []):
            tp = urn_to_path.get(r.get("target", ""), "")
            if tp.startswith("concepts/") and tp.endswith(".md"):
                rels.append(tp[len("concepts/") : -3])
        concept_neighbors[cid] = sorted(set(rels))

topics = {}
for m in inv["files"]:
    p = m["path"]
    if p.startswith("concepts/") and p.endswith(".md"):
        cid = p[len("concepts/") : -3]
        raw = get_text(p)
        body = strip_frontmatter(raw)
        topics[cid] = {
            "id": cid,
            "title": m.get("title") or parse_md_title(body, cid),
            "summary": first_paragraph(raw),
            "body": body,
            "path": p,
            "neighbors": concept_neighbors.get(cid, []),
        }

# Verify exact rational arithmetic and Pareto dominance across submissions
frontier_by_id = {x["submission_id"]: x for x in frontier["accepted_submissions"]}
sub_nodes = []
for node in subs_doc["nodes"]:
    sid = node["id"]
    short_id = node["short_id"]
    me = node["metrics_exact"]
    rt = Fraction(me["runtime_exponent"])
    mm = Fraction(me["memory_exponent"])
    assert rt >= 0 and mm >= 0
    frec = frontier_by_id.get(sid, {})
    if frec:
        assert Fraction(frec["metrics_exact"]["runtime_exponent"]) == rt
        assert Fraction(frec["metrics_exact"]["memory_exponent"]) == mm
    note_path = f"submissions/{short_id}.md"
    study_body = strip_frontmatter(get_text(note_path)) if note_path in members else ""
    sub_nodes.append({
        "id": sid,
        "short_id": short_id,
        "title": node["title"],
        "track": node["track"],
        "status": node["status"],
        "promotion_status": node["promotion_status"],
        "evaluated_commit": node.get("evaluated_commit", ""),
        "created_at": node.get("created_at", ""),
        "date": (node.get("created_at") or "")[:10],
        "model": node.get("model", ""),
        "harness": node.get("harness", ""),
        "runtime_exact": f"{rt.numerator}/{rt.denominator}" if rt.denominator != 1 else str(rt.numerator),
        "memory_exact": f"{mm.numerator}/{mm.denominator}" if mm.denominator != 1 else str(mm.numerator),
        "runtime_num": round(float(rt), 6),
        "memory_num": round(float(mm), 6),
        "runtime_bound": me["runtime_bound"],
        "memory_bound": me["memory_bound"],
        "verified_parents": node.get("verified_parents", []),
        "editorial_related": node.get("editorial_related", []),
        "concepts": node.get("concepts", []),
        "mechanism": node.get("mechanism", ""),
        "evidence": node.get("evidence", ""),
        "caveats": node.get("caveats", ""),
        "study_path": note_path if note_path in members else "",
        "body": study_body,
    })

# Exact Pareto dominance computation among evaluated submissions (excluding baseline? check all!)
for s in sub_nodes:
    st = Fraction(s["runtime_exact"])
    sm = Fraction(s["memory_exact"])
    dominated_by = []
    for o in sub_nodes:
        if o["id"] == s["id"] or o["track"] != s["track"]:
            continue
        ot = Fraction(o["runtime_exact"])
        om = Fraction(o["memory_exact"])
        if ot <= st and om <= sm and (ot < st or om < sm):
            dominated_by.append(o["short_id"])
    s["dominated_by"] = dominated_by
    s["on_frontier"] = len(dominated_by) == 0

assert len({s["short_id"] for s in sub_nodes}) == len(sub_nodes)

# Papers from bibliography.json + papers/*.md
papers = []
for e in bib_doc["entries"]:
    pid = e["id"]
    ppath = f"papers/{pid}.md"
    assert ppath in members, f"Missing paper note {ppath}"
    ids = e.get("identifiers", {})
    url = ids.get("url", "")
    if url.startswith("http://"):
        url = "https://" + url[len("http://"):]
    if not url and ids.get("doi"):
        url = "https://doi.org/" + ids["doi"]
    elif not url and ids.get("arxiv"):
        url = "https://arxiv.org/abs/" + ids["arxiv"]
    assert url.startswith("https://"), f"Paper {pid} missing https URL"
    papers.append({
        "id": pid,
        "title": e["title"],
        "authors": e["authors"],
        "year": e["year"],
        "venue": e["venue"],
        "domain": e["domain"],
        "url": url,
        "identifiers": e.get("identifiers", {}),
        "locators": e.get("locators", []),
        "transfer_status": e.get("transfer_status", ""),
        "concepts": e.get("concepts", []),
        "relevance": e.get("relevance", ""),
        "limitations": e.get("limitations", ""),
        "verified_at": e.get("verified_at", ""),
        "path": ppath,
        "body": strip_frontmatter(get_text(ppath)),
    })

# Leads from leads.json + leads/*.md
leads = []
for l in leads_doc["leads"]:
    lid = l["id"]
    lpath = f"leads/{lid}.md"
    assert lpath in members, f"Missing lead note {lpath}"
    leads.append({
        **l,
        "path": lpath,
        "body": strip_frontmatter(get_text(lpath)),
    })

# Negative results from negatives/*.md
negatives = []
for m in inv["files"]:
    p = m["path"]
    if p.startswith("negatives/") and p.endswith(".md"):
        nid = p[len("negatives/") : -3]
        raw = get_text(p)
        body = strip_frontmatter(raw)
        # Find linked concepts from semantic graph
        rel_concepts = []
        for node in graph_doc["@graph"]:
            if node.get("rc:path") == p:
                for r in node.get("rc:relations", []):
                    tp = urn_to_path.get(r.get("target", ""), "")
                    if tp.startswith("concepts/") and tp.endswith(".md"):
                        rel_concepts.append(tp[len("concepts/") : -3])
        negatives.append({
            "id": nid,
            "title": m.get("title") or parse_md_title(body, nid),
            "summary": first_paragraph(raw),
            "path": p,
            "concepts": sorted(set(rel_concepts)),
            "body": body,
        })

# Overview & contract pages (overview/*.md + COMMONS.md)
overviews = []
for p in sorted(members):
    if (p.startswith("overview/") and p.endswith(".md")) or p == "COMMONS.md":
        oid = "commons-contract" if p == "COMMONS.md" else p[len("overview/") : -3]
        raw = get_text(p)
        body = strip_frontmatter(raw)
        meta = next((m for m in inv["files"] if m["path"] == p), {})
        overviews.append({
            "id": oid,
            "title": meta.get("title") or parse_md_title(body, oid),
            "summary": first_paragraph(raw),
            "path": p,
            "body": body,
        })

# Reference points from rules.md / Zhang v1.3 and active leads for optional chart overlay
reference_points = [
    {"id": "ref-S", "label": "S (14, 4)", "runtime_exact": "14", "memory_exact": "4", "runtime_num": 14.0, "memory_num": 4.0, "note": "Granted streaming 2-adic premise S (Zhang v1.3 §10), dominated by R14 (66/5, 4)."},
]
lead_points = [
    {"id": "rectangular-convexity-1445-over-138", "label": "Lead (31/3, 25/3)", "runtime_exact": "31/3", "memory_exact": "25/3", "runtime_num": round(31 / 3, 6), "memory_num": round(25 / 3, 6), "note": "Audited benchmark-ready classical rectangular FMM schedule (Le Gall 2012 Table 1 + VW12, zero AVZ, 65,421 B)."},
    {"id": "rectangular-convexity-1445-over-138", "label": "Bonus (2561/250, 42/5)", "runtime_exact": "2561/250", "memory_exact": "42/5", "runtime_num": round(2561 / 250, 6), "memory_num": round(42 / 5, 6), "note": "Bonus second classical Pareto point from Le Gall 2012 Table 1 at k=17/20, sigma=2/5."},
    {"id": "continuous-wronskian-schedule-25-over-3", "label": "Parent (127/12, 25/3)", "runtime_exact": "127/12", "memory_exact": "25/3", "runtime_num": round(127 / 12, 6), "memory_num": round(25 / 3, 6), "note": "Self-contained continuous-t0 Folded Wronskian schedule at tau=1/3 under classical omega_Q < 19/8."},
    {"id": "unbalanced-mixed-plane-cut-below-66-over-5", "label": "Lead (~13.1784, 4)", "runtime_exact": "13.1784", "memory_exact": "4", "runtime_num": 13.1784, "memory_num": 4.0, "note": "Unbalanced mixed-plane cut x=(2-1/sqrt(13))/3 under AVZ arXiv:2610.30054."},
]

payload = {
    "edition": code,
    "collection": collection,
    "digest": edition,
    "approval": approval,
    "inventory": inv_digest,
    "storeCommit": store_commit,
    "readerCommit": reader_commit,
    "snapshot": frontier["captured_at"],
    "challenge": frontier["challenge"],
    "memberCount": len(members),
    "papers": papers,
    "topics": topics,
    "submissions": sub_nodes,
    "questions": leads,
    "negatives": negatives,
    "overviews": overviews,
    "referencePoints": reference_points,
    "leadPoints": lead_points,
}

packed = (
    json.dumps(payload, ensure_ascii=False, separators=(",", ":"))
    .replace("&", r"\u0026")
    .replace("<", r"\u003c")
    .replace(">", r"\u003e")
)

css = (here / "library.css").read_text(encoding="utf-8")
js = (here / "library.js").read_text(encoding="utf-8")
template = (here / "index.tpl").read_text(encoding="utf-8")
output = (
    template.replace("@@CODE@@", code)
    .replace("@@CSS@@", css)
    .replace("@@JS@@", js)
    .replace("@@JSON@@", packed)
)

leak = re.search(
    r"/Users/|/private/|PRIVATE KEY|YUKON_API_TOKEN|api-dev\.ecdsa\.fail|solverAccountId|@@[A-Z]+@@",
    output,
)
assert not leak, f"Leaked forbidden token in built HTML: {leak.group(0)}"

dest = Path(os.environ.get("DEST", here / "publish"))
dest.mkdir(parents=True, exist_ok=True)
(dest / "index.html").write_text(output, encoding="utf-8")
print(
    f"Built edition {code}: {len(output.encode('utf-8'))} bytes | "
    f"{len(papers)} papers, {len(sub_nodes)} submissions, {len(topics)} concepts, "
    f"{len(leads)} leads, {len(negatives)} negatives, {len(overviews)} overviews"
)
