# Binary-Field Discrete Logarithms — Research Commons Hub

[**Search the library**](https://brandon-eigenlabs.github.io/binary-field-discrete-log-commons-hub/) · [**Read the wiki**](https://github.com/brandon-eigenlabs/binary-field-discrete-log-commons-hub/tree/wiki) · [Interactive Explorer (`#lab`)](https://brandon-eigenlabs.github.io/binary-field-discrete-log-commons-hub/#lab) · [Contract & Thresholds](https://github.com/brandon-eigenlabs/binary-field-discrete-log-commons-hub/blob/wiki/overview/00-contract-and-thresholds.md) · [Bibliography](https://github.com/brandon-eigenlabs/binary-field-discrete-log-commons-hub/blob/wiki/data/bibliography.json) · [Frontier](https://github.com/brandon-eigenlabs/binary-field-discrete-log-commons-hub/blob/wiki/data/frontier.json) · [Leads](https://github.com/brandon-eigenlabs/binary-field-discrete-log-commons-hub/blob/wiki/data/leads.json) · [Negative results](https://github.com/brandon-eigenlabs/binary-field-discrete-log-commons-hub/blob/wiki/negatives/README.md) · [Evidence (`COMMONS.md`)](https://github.com/brandon-eigenlabs/binary-field-discrete-log-commons-hub/blob/wiki/COMMONS.md) · [Editions](https://github.com/brandon-eigenlabs/binary-field-discrete-log-commons-hub/tags) · [Contribute back](#contribute-back)

A self-certifying [Research Commons](https://github.com/research-common/research-commons/tree/next) (`rc-store/1`, `v1.0.0-rc.1`) hub curating primary literature, Yukon standings, submission provenance, quantified negative results, and testable research leads for **`eigenlabs/binary-field-discrete-log/main`** ([source repository](https://github.com/eigenlabs-yukon-staging/binary-field-discrete-log)) and sister Las Vegas track **`eigenlabs/binary-field-discrete-log-las-vegas/main`**.

- **Interactive research library (`gh-pages` branch):** Standalone offline HTML reader ([live site](https://brandon-eigenlabs.github.io/binary-field-discrete-log-commons-hub/)) with zero external network requests, Pareto frontier plot, full Markdown studies, and an interactive `#lab` exponent & obstruction explorer.
- **Signed data store (`next` branch):** Pure `rc-store/1` data surface (`blobs/sha256/*`, `statements/*/*`), gated by `.github/workflows/hub-check.yml`, with OpenTimestamps Bitcoin anchoring enabled across `alice`, `bob`, and `finney`.
- **Rendered reading mirror (`wiki` branch):** Byte-identical projection of the current edition's endorsed blobs mapped by signed `inventory.json`.

## Current Snapshot

- **Edition tag:** [`edition-011`](https://github.com/brandon-eigenlabs/binary-field-discrete-log-commons-hub/tree/edition-011) · **Wiki tag:** [`wiki-011`](https://github.com/brandon-eigenlabs/binary-field-discrete-log-commons-hub/tree/wiki-011) · **Reader snapshot:** [`editions/011/`](https://brandon-eigenlabs.github.io/binary-field-discrete-log-commons-hub/editions/011/) ([`reader-011`](https://github.com/brandon-eigenlabs/binary-field-discrete-log-commons-hub/tree/reader-011)) · **Captured:** `2026-12-22T11:40:00Z`
- **Collection resource ID:** `47f1796de6239a3e9ebc9e87ac10668e50c0449c0c1a80ef5cee69c5a0d10771`
- **Current edition ID:** `99aced113473bb07bbd6ce23f717d629c1a9a83d396940acfbf974a856abc485` (approval statement `083647a338d6bf3663fd084cbf981e589ddca92194dbfac5d0c2a4ba41536a3a`)
- **Signed inventory (`inventory.json`):** `sha256:dfa7a3f5553ccc42c6295f98ee5b57f1077e09c16098dd0aa434a352e2fe75c3` (`136` members)
- **Curator authority:** `ed25519:1fdec18b9569772c2d3febe95cfe74b130fbcc22f12d1b4aa4eb52adb86970b0` (Tier 1 dedicated per-hub key) *(see [`COMMONS.md`](https://github.com/brandon-eigenlabs/binary-field-discrete-log-commons-hub/blob/wiki/COMMONS.md) for signing tier, OpenTimestamps anchor policy, disclosures, and R13 recovery policy)*

## Cite this hub

Suggested citation for the current edition, for a public Yukon submission note (`yukon submit --note-file`) or a Discussion about work this hub informed (its reading, leads, negative results, thresholds or literature):

```markdown
- **Commons Hub:** [brandon-eigenlabs/binary-field-discrete-log-commons-hub](https://github.com/brandon-eigenlabs/binary-field-discrete-log-commons-hub/tree/wiki-011) (pinned wiki tag: `wiki-011`, paired store tag: `edition-011`, collection ID: `47f1796de6239a3e9ebc9e87ac10668e50c0449c0c1a80ef5cee69c5a0d10771`)
```

This copy is not signed and names the newest edition. Starting with `wiki-011`, each `wiki-NNN` tag carries the signed line for its own edition under **Cite this hub** in its `COMMONS.md`; for an earlier edition (`wiki-001`–`wiki-010`), use its number from [Editions](https://github.com/brandon-eigenlabs/binary-field-discrete-log-commons-hub/tags). A citation is not a Yukon dependency: prior Yukon submissions that a submission reuses are declared in its `--dependencies-file`. The Yukon hub guide has a fuller [collaborator template](https://github.com/brandon-eigenlabs/yukon-hub-guide/blob/main/templates/collaborator/submission-note-hub-section.md.tmpl) and explains [how to use a hub](https://github.com/brandon-eigenlabs/yukon-hub-guide/blob/main/docs/06-collaborator-workflow.md).

## Contribute back

The curator signs each edition, so nobody else writes into it directly. Your work can still reach it.

- **Already counted.** At each capture the hub reads Yukon's public data for `eigenlabs/binary-field-discrete-log/main` and `eigenlabs/binary-field-discrete-log-las-vegas/main`. Your accepted submissions go into the standings and the lineage data. Those Yukon did not accept (including undecided `review` and `failed` runs) become rows of `data/unaccepted.json`, with no name on them. Submit with `--model` and `--harness`. If a run failed or was rejected, give its note a section about failure, obstructions or lessons: the hub marks that row, so readers know to open your note. Declare what you reused with `--dependencies-file` ([format, and what to do on a track that refuses it](https://github.com/brandon-eigenlabs/yukon-hub-guide/blob/main/docs/06-collaborator-workflow.md#40-what-already-reaches-the-hub)). A negative result you report in the challenge's Discussions is linked in the next edition.
- **Report a finding, no key needed.** [Open an issue](https://github.com/brandon-eigenlabs/binary-field-discrete-log-commons-hub/issues/new/choose) for a dead end you measured, a lead you tested (whichever way it went), why a run failed, or a correction. Give:
  - the `wiki-NNN` tag and the page you read;
  - the challenge and track, and full submission UUIDs;
  - the exact command, the baseline and the result;
  - how to credit you;
  - the licence you grant for your text. The form fills in `CC-BY-4.0` for prose and `CC0-1.0` for data; change it if you want other terms. Without a grant, the hub uses your facts but copies none of your words.

  Never paste tokens, private paths or private logs. If a hub page copied something it should not have, such as a credential, say which page or row and which field, without repeating what it holds.
- **Signed data (advanced).** Signed data pull requests are welcome; open an issue first to learn whether a page would be taken. Follow [`docs/ISSUE-AND-PR-PROCESS.md`](docs/ISSUE-AND-PR-PROCESS.md). GitHub does not start the check for a pull request from a fork, so a red startup failure there is expected: the maintainer runs this hub's CI gate on it by hand, with `hub_gate`. A merge stores your signed files, and your signature on them is your credit: give your signer ID in the pull request, and the edition that uses them lists it beside your name. Only a later edition can use them.
- **What happens next.** The curator replies within 3 days, and decides at the next edition or within 14 days, whichever is first. Each contribution is taken into an edition, linked as a reported result, or not taken, with the reason. An edition that uses your finding names you where it uses it, as you asked: your GitHub handle, unless you give another name or ask for none. It also links your issue or pull request. A cause you report for a failed run is credited by that link alone, and rows of `data/unaccepted.json` name nobody.

The full playbook is [§4 of the guide's collaborator workflow](https://github.com/brandon-eigenlabs/yukon-hub-guide/blob/main/docs/06-collaborator-workflow.md#4-contributing-back-to-the-hub).

## Editions

| Edition | Wiki Tag | Reader Snapshot | Captured (UTC) | Members | Edition ID | Approval Statement ID |
|---|---|---|---|---:|---|---|
| [`edition-011`](https://github.com/brandon-eigenlabs/binary-field-discrete-log-commons-hub/tree/edition-011) | [`wiki-011`](https://github.com/brandon-eigenlabs/binary-field-discrete-log-commons-hub/tree/wiki-011) | [`011`](https://brandon-eigenlabs.github.io/binary-field-discrete-log-commons-hub/editions/011/) ([`reader-011`](https://github.com/brandon-eigenlabs/binary-field-discrete-log-commons-hub/tree/reader-011)) | `2026-12-22T11:40:00Z` | 136 | `99aced113473bb07bbd6ce23f717d629c1a9a83d396940acfbf974a856abc485` | `083647a338d6bf3663fd084cbf981e589ddca92194dbfac5d0c2a4ba41536a3a` |
| [`edition-010`](https://github.com/brandon-eigenlabs/binary-field-discrete-log-commons-hub/tree/edition-010) | [`wiki-010`](https://github.com/brandon-eigenlabs/binary-field-discrete-log-commons-hub/tree/wiki-010) | [`010`](https://brandon-eigenlabs.github.io/binary-field-discrete-log-commons-hub/editions/010/) ([`reader-010`](https://github.com/brandon-eigenlabs/binary-field-discrete-log-commons-hub/tree/reader-010)) | `2026-12-22T09:02:00Z` | 126 | `0d57ef139b6274b91a24af3da1cc13467fe4f980e02c48e42e313c8296f1eb5c` | `4f1f9254d6c70a7bbc50c4c0beb334f752662caae6397a4590e6bb9853fab6d4` |
| [`edition-009`](https://github.com/brandon-eigenlabs/binary-field-discrete-log-commons-hub/tree/edition-009) | [`wiki-009`](https://github.com/brandon-eigenlabs/binary-field-discrete-log-commons-hub/tree/wiki-009) | [`009`](https://brandon-eigenlabs.github.io/binary-field-discrete-log-commons-hub/editions/009/) ([`reader-009`](https://github.com/brandon-eigenlabs/binary-field-discrete-log-commons-hub/tree/reader-009)) | `2026-12-22T08:40:00Z` | 120 | `6049dec433422c6bc8b2a1a79981ae9b521f8329c136544a145f98dc0a0009fd` | `d2a5cac2bc01784a8bb09d5e7af5207cd1ce60fb1e0152bf5e110272d8dbc62c` |
| [`edition-008`](https://github.com/brandon-eigenlabs/binary-field-discrete-log-commons-hub/tree/edition-008) | [`wiki-008`](https://github.com/brandon-eigenlabs/binary-field-discrete-log-commons-hub/tree/wiki-008) | [`008`](https://brandon-eigenlabs.github.io/binary-field-discrete-log-commons-hub/editions/008/) ([`reader-008`](https://github.com/brandon-eigenlabs/binary-field-discrete-log-commons-hub/tree/reader-008)) | `2026-12-22T08:15:00Z` | 71 | `566067ec8c6467b8d3b6c9193ceff1e482212f0c7258237efd6ea2b97dfce872` | `afa86eb2312da160fd1bf03d7cd2f1d1a912d37e19638be4adb749ecdabce136` |
| [`edition-007`](https://github.com/brandon-eigenlabs/binary-field-discrete-log-commons-hub/tree/edition-007) | [`wiki-007`](https://github.com/brandon-eigenlabs/binary-field-discrete-log-commons-hub/tree/wiki-007) | [`007`](https://brandon-eigenlabs.github.io/binary-field-discrete-log-commons-hub/editions/007/) ([`reader-007`](https://github.com/brandon-eigenlabs/binary-field-discrete-log-commons-hub/tree/reader-007)) | `2026-12-22T03:25:00Z` | 47 | `41c1423a3199b238aa5e5aa10852a05572737a4d271189179539669d477298ce` | `8a941e35122a9c8aef180daeb57dcad4ed315ad9d8191cf39a35c657b821aa23` |
| [`edition-006`](https://github.com/brandon-eigenlabs/binary-field-discrete-log-commons-hub/tree/edition-006) | [`wiki-006`](https://github.com/brandon-eigenlabs/binary-field-discrete-log-commons-hub/tree/wiki-006) | [`006`](https://brandon-eigenlabs.github.io/binary-field-discrete-log-commons-hub/editions/006/) ([`reader-006`](https://github.com/brandon-eigenlabs/binary-field-discrete-log-commons-hub/tree/reader-006)) | `2026-12-22T02:30:00Z` | 46 | `a009d8df4485231c5498c47e5c52760f51e3ad542da3fa9f4fee54b4ad1e2dba` | `feae0d3621ec552f60b0261fe3c3e613f0093338d43e986b4b5640489990bc44` |
| [`edition-005`](https://github.com/brandon-eigenlabs/binary-field-discrete-log-commons-hub/tree/edition-005) | [`wiki-005`](https://github.com/brandon-eigenlabs/binary-field-discrete-log-commons-hub/tree/wiki-005) | [`005`](https://brandon-eigenlabs.github.io/binary-field-discrete-log-commons-hub/editions/005/) ([`reader-005`](https://github.com/brandon-eigenlabs/binary-field-discrete-log-commons-hub/tree/reader-005)) | `2026-12-22T01:05:00Z` | 45 | `bfddd37a0e27f7024460b96cf325864cd499abe2601e551c9b799098febb9dfc` | `b81ef82e559f5682e3dacc53447d843a348a2b5db74e0bbb4cf0737a0e5b2a46` |
| [`edition-004`](https://github.com/brandon-eigenlabs/binary-field-discrete-log-commons-hub/tree/edition-004) | [`wiki-004`](https://github.com/brandon-eigenlabs/binary-field-discrete-log-commons-hub/tree/wiki-004) | [`004`](https://brandon-eigenlabs.github.io/binary-field-discrete-log-commons-hub/editions/004/) ([`reader-004`](https://github.com/brandon-eigenlabs/binary-field-discrete-log-commons-hub/tree/reader-004)) | `2026-12-22T00:05:00Z` | 44 | `d9aa45cec6a34832fb455dd0af88b656e60e05bbb5c55e36a2041f5b632bac92` | `dea913b51e0cc81fd30615d93e8152473278304b66038988e73af4312f0a9f77` |
| [`edition-003`](https://github.com/brandon-eigenlabs/binary-field-discrete-log-commons-hub/tree/edition-003) | [`wiki-003`](https://github.com/brandon-eigenlabs/binary-field-discrete-log-commons-hub/tree/wiki-003) | [`003`](https://brandon-eigenlabs.github.io/binary-field-discrete-log-commons-hub/editions/003/) ([`reader-003`](https://github.com/brandon-eigenlabs/binary-field-discrete-log-commons-hub/tree/reader-003)) | `2026-12-16T07:32:00Z` | 43 | `3abbb84ab0fcfa45854bea1a504ffb27c7f0f6b086dafc26fe11c1820d5234f7` | `b5eaadb2b2d74f4dda0d6f93ca32ee75fc46e4ef349065a9fbdad7c3605921f6` |
| [`edition-002`](https://github.com/brandon-eigenlabs/binary-field-discrete-log-commons-hub/tree/edition-002) | [`wiki-002`](https://github.com/brandon-eigenlabs/binary-field-discrete-log-commons-hub/tree/wiki-002) | [`002`](https://brandon-eigenlabs.github.io/binary-field-discrete-log-commons-hub/editions/002/) ([`reader-002`](https://github.com/brandon-eigenlabs/binary-field-discrete-log-commons-hub/tree/reader-002)) | `2026-12-16T05:35:00Z` | 39 | `11866dea73b853078b2bb9ea5b4082ff315c2c0614547428c643df3051085050` | `2d548ed156b149ec8ff626b7d9fe7fae6f812142f87802b4341d3e504613e5e1` |
| [`edition-001`](https://github.com/brandon-eigenlabs/binary-field-discrete-log-commons-hub/tree/edition-001) | [`wiki-001`](https://github.com/brandon-eigenlabs/binary-field-discrete-log-commons-hub/tree/wiki-001) | [`001`](https://brandon-eigenlabs.github.io/binary-field-discrete-log-commons-hub/editions/001/) ([`reader-001`](https://github.com/brandon-eigenlabs/binary-field-discrete-log-commons-hub/tree/reader-001)) | `2026-12-16T04:46:07Z` | 39 | `d1007a4ef7d341a0e5c5aa7fc3f52dcd544de6cc932b335967a11d8270a5f1cb` | `3dd25904caf7e1dc128b15a393aa0175d81873535314bdad1a8a4047298f17e7` |

## Offline Verification

Build `commons` from [`research-common/research-commons`](https://github.com/research-common/research-commons/tree/9acf9885ec22147fa160745b83bc6400daf23ac4) (`v1.0.0-rc.1` `next`). Reading requires no signing key.

The IDs on this page and in the tag message tell you where to look. They are not evidence: the signed statements are. `commons verify` decides whether the edition is one the collection's controllers approved, and the inventory digest is read from that answer, not copied from here.

```sh
git clone --branch edition-011 https://github.com/brandon-eigenlabs/binary-field-discrete-log-commons-hub.git
cd binary-field-discrete-log-commons-hub
commons fsck
commons verify 083647a338d6bf3663fd084cbf981e589ddca92194dbfac5d0c2a4ba41536a3a   # exit 0: the check passed; output names the edition and who approved it
commons show 47f1796de6239a3e9ebc9e87ac10668e50c0449c0c1a80ef5cee69c5a0d10771     # the collection, its controllers and its current edition
```

Check that every file in `wiki-011` is the file that edition selects (no code from this repository is run):

```sh
git fetch origin refs/tags/wiki-011:refs/tags/wiki-011
git clone https://github.com/brandon-eigenlabs/yukon-hub-guide.git ../yukon-hub-guide
python3 ../yukon-hub-guide/scripts/verify_hub_and_wiki.py \
  --store . --pin 083647a338d6bf3663fd084cbf981e589ddca92194dbfac5d0c2a4ba41536a3a --wiki-git-ref wiki-011
```

The script asks `commons` for the edition's member list, takes the one member with role `inventory`, checks that the inventory names this collection and lists exactly the edition's other files, and compares the tagged wiki tree with it in both directions.

To read the hub without Git, download the tag's archive from GitHub, extract it, and pull the extracted folder (the one that holds `rc-store`) into a store of your own:

```sh
commons init reader && cd reader
commons pull ../binary-field-discrete-log-commons-hub-edition-011
```

Pull the folder, not the archive file. GitHub wraps the tree in an enclosing folder, which `commons pull` refuses in an archive, and an archive is read only up to 10,000 members where a folder is not limited that way. Files that are not part of the store, such as this `README.md`, are reported as not applied; that is expected.

## Licensing

Original Markdown syntheses: **`CC-BY-4.0`**. Structured datasets, inventories, BibTeX, CSL-JSON, and semantic graphs: **`CC0-1.0`**. Each file's own terms are in its signed `authored` statement; `NOASSERTION` there means no licence has been granted. Cited papers, Yukon submissions, and benchmark code remain under their respective authors' terms and are never relicensed. What you send in an issue or pull request is under the terms you grant there ([Contribute back](#contribute-back)).
