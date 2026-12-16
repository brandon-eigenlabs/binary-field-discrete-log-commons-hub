# Binary-Field Discrete Logarithms — Research Commons Hub

[**Read the wiki**](https://github.com/brandon-eigenlabs/binary-field-discrete-log-commons-hub/tree/wiki) · [Contract & Thresholds](https://github.com/brandon-eigenlabs/binary-field-discrete-log-commons-hub/blob/wiki/overview/00-contract-and-thresholds.md) · [Bibliography](https://github.com/brandon-eigenlabs/binary-field-discrete-log-commons-hub/blob/wiki/data/bibliography.json) · [Frontier](https://github.com/brandon-eigenlabs/binary-field-discrete-log-commons-hub/blob/wiki/data/frontier.json) · [Leads](https://github.com/brandon-eigenlabs/binary-field-discrete-log-commons-hub/blob/wiki/data/leads.json) · [Evidence (`COMMONS.md`)](https://github.com/brandon-eigenlabs/binary-field-discrete-log-commons-hub/blob/wiki/COMMONS.md) · [Editions](https://github.com/brandon-eigenlabs/binary-field-discrete-log-commons-hub/tags)

A self-certifying [Research Commons](https://github.com/research-common/research-commons/tree/next) (`rc-store/1`, `v1.0.0-rc.1`) hub curating primary literature, Yukon standings, submission provenance, quantified negative results, and testable research leads for **`eigenlabs/binary-field-discrete-log/main`** ([source repository](https://github.com/eigenlabs-yukon-staging/binary-field-discrete-log)).

- **Signed data store (`next` branch):** Pure `rc-store/1` data surface (`blobs/sha256/*`, `statements/*/*`), gated by `.github/workflows/hub-check.yml`.
- **Rendered reading mirror (`wiki` branch):** Byte-identical projection of the current edition's endorsed blobs mapped by signed `inventory.json`.

## Current Snapshot

- **Edition tag:** [`edition-001`](https://github.com/brandon-eigenlabs/binary-field-discrete-log-commons-hub/tree/edition-001) · **Wiki tag:** [`wiki-001`](https://github.com/brandon-eigenlabs/binary-field-discrete-log-commons-hub/tree/wiki-001) · **Captured:** `2026-12-16T04:46:07Z`
- **Collection resource ID:** `47f1796de6239a3e9ebc9e87ac10668e50c0449c0c1a80ef5cee69c5a0d10771`
- **Current edition ID:** `d1007a4ef7d341a0e5c5aa7fc3f52dcd544de6cc932b335967a11d8270a5f1cb` (approval statement `3dd25904caf7e1dc128b15a393aa0175d81873535314bdad1a8a4047298f17e7`)
- **Signed inventory (`inventory.json`):** `sha256:f31d6846c17743766e9b72bcbf4b6fe305bfec324337c0059a122208ab4c61a5`
- **Curator authority:** `ed25519:1fdec18b9569772c2d3febe95cfe74b130fbcc22f12d1b4aa4eb52adb86970b0` (Tier 1 dedicated per-hub key) *(see [`COMMONS.md`](https://github.com/brandon-eigenlabs/binary-field-discrete-log-commons-hub/blob/wiki/COMMONS.md) for signing tier, disclosures, and R13 recovery policy)*

## Editions

| Edition | Wiki Tag | Captured (UTC) | Members | Edition ID | Approval Statement ID |
|---|---|---|---:|---|---|
| [`edition-001`](https://github.com/brandon-eigenlabs/binary-field-discrete-log-commons-hub/tree/edition-001) | [`wiki-001`](https://github.com/brandon-eigenlabs/binary-field-discrete-log-commons-hub/tree/wiki-001) | `2026-12-16T04:46:07Z` | 39 | `d1007a4ef7d341a0e5c5aa7fc3f52dcd544de6cc932b335967a11d8270a5f1cb` | `3dd25904caf7e1dc128b15a393aa0175d81873535314bdad1a8a4047298f17e7` |

## Offline Verification

Build `commons` from [`research-common/research-commons`](https://github.com/research-common/research-commons/tree/60eab7694d0139f4589a48de874fce1e8c75d974) (`v1.0.0-rc.1` `next`). Reading requires no signing key.

```sh
git clone --branch edition-001 https://github.com/brandon-eigenlabs/binary-field-discrete-log-commons-hub.git
cd binary-field-discrete-log-commons-hub
commons fsck
commons hub check
commons show 47f1796de6239a3e9ebc9e87ac10668e50c0449c0c1a80ef5cee69c5a0d10771
commons verify d1007a4ef7d341a0e5c5aa7fc3f52dcd544de6cc932b335967a11d8270a5f1cb
commons verify 3dd25904caf7e1dc128b15a393aa0175d81873535314bdad1a8a4047298f17e7
commons verify sha256:f31d6846c17743766e9b72bcbf4b6fe305bfec324337c0059a122208ab4c61a5
```

Verify that every file in `wiki-001` matches its signed digest in `blobs/sha256/` (zero code execution):

```sh
git fetch origin refs/tags/wiki-001:refs/tags/wiki-001
python3 - <<'PY'
import hashlib, json, pathlib, subprocess

inv_hex = "f31d6846c17743766e9b72bcbf4b6fe305bfec324337c0059a122208ab4c61a5"
inv_bytes = pathlib.Path(f"blobs/sha256/{inv_hex}").read_bytes()
def git_blob(path):
    return subprocess.check_output(["git", "show", f"wiki-001:{path}"])

assert git_blob("inventory.json") == inv_bytes, "inventory.json mismatch"
inv = json.loads(inv_bytes)
for item in inv["files"]:
    got = "sha256:" + hashlib.sha256(git_blob(item["path"])).hexdigest()
    assert got == item["content"], f"mismatch for {item['path']}: {got} != {item['content']}"
print(f"Verified inventory.json + {len(inv['files'])} reading files.")
PY
```

## Licensing & Contributing

Original Markdown syntheses are licensed under **`CC-BY-4.0`**; structured datasets, inventories, BibTeX, CSL-JSON, and semantic graphs are dedicated under **`CC0-1.0`**. Cited papers, Yukon submissions, and benchmark code remain under their respective authors' terms and are never relicensed.

See [`docs/ISSUE-AND-PR-PROCESS.md`](docs/ISSUE-AND-PR-PROCESS.md) before opening a pull request.
