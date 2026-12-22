# COMMONS.md: Binary-Field Discrete Logarithms (`eigenlabs/binary-field-discrete-log/main`)

- **Owner:** `brandon-eigenlabs` · **Last reviewed:** 2026-12-22
- **Target hub:** `brandon-eigenlabs/binary-field-discrete-log-commons-hub` (`rc-store/1`, store branch `next`, orphan mirror `wiki`) · **Audience:** public
- **Signs as:** Tier 1 dedicated bare Ed25519 key `ed25519:1fdec18b9569772c2d3febe95cfe74b130fbcc22f12d1b4aa4eb52adb86970b0` *(one dedicated per-hub operational key; private key lives strictly outside all Git repositories)*
- **Collection(s):** `Binary-Field Discrete Logarithms Commons Hub` (genesis `47f1796de6239a3e9ebc9e87ac10668e50c0449c0c1a80ef5cee69c5a0d10771`) · **Controllers:** `["ed25519:1fdec18b9569772c2d3febe95cfe74b130fbcc22f12d1b4aa4eb52adb86970b0"]`, rule `{"any_one": true}`
- **Source benchmarks:** `eigenlabs/binary-field-discrete-log/main` (`e0348b3c1c0d6fdbbf8333af75d032bdad8aa276`, paused) and sister Las Vegas track `eigenlabs/binary-field-discrete-log-las-vegas/main` (`1dc3ae92ca7dc4511f07020ba6ca8e028a3f717f`, open)
- **Plan / rationale:** [overview/00-contract-and-thresholds.md](overview/00-contract-and-thresholds.md)
- **Licence decision:** prose `CC-BY-4.0`, data `CC0-1.0`, redistribution `permitted`, confirmed by `brandon-eigenlabs` on `2026-12-16`
- **Timestamp anchors:** stamped with `commons anchor stamp` after each edition is signed, to the calendars `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org` and `https://finney.calendar.eternitywall.com`, and upgraded hours later with `commons anchor upgrade` against the same list (`yukon-hub-guide`, `docs/03-hub-standard.md` §7.4). A pending proof is a calendar's promise; readers check an upgraded proof against Bitcoin headers they sync themselves.
- **Tool:** `commons` at `9acf9885ec22147fa160745b83bc6400daf23ac4` (the commit `hub-check.yml` pins)

## Cite this hub

Suggested citation for this edition, for a public Yukon submission note (`yukon submit --note-file`) or a Discussion about work this hub informed (its reading, leads, negative results, thresholds or literature):

```markdown
- **Commons Hub:** [brandon-eigenlabs/binary-field-discrete-log-commons-hub](https://github.com/brandon-eigenlabs/binary-field-discrete-log-commons-hub/tree/wiki-011) (pinned wiki tag: `wiki-011`, paired store tag: `edition-011`, collection ID: `47f1796de6239a3e9ebc9e87ac10668e50c0449c0c1a80ef5cee69c5a0d10771`)
```

A citation is not a Yukon dependency: prior Yukon submissions that a submission reuses are declared in its `--dependencies-file`. The Yukon hub guide has a fuller [collaborator template](https://github.com/brandon-eigenlabs/yukon-hub-guide/blob/main/templates/collaborator/submission-note-hub-section.md.tmpl), and explains [how to use a hub and contribute back](https://github.com/brandon-eigenlabs/yukon-hub-guide/blob/main/docs/06-collaborator-workflow.md).

## Contribute back

To report a dead end you measured, a lead you tested, why a run failed, or a correction, [open an issue](https://github.com/brandon-eigenlabs/binary-field-discrete-log-commons-hub/issues/new/choose). No key is needed. The [**Contribute back** section of the hub's `README.md`](https://github.com/brandon-eigenlabs/binary-field-discrete-log-commons-hub/blob/next/README.md#contribute-back) is kept current. It covers what already reaches the hub at each capture, the licence asked for issue text, signed data pull requests, how soon the curator replies, and how a contribution is credited.

**Taken into this edition:** none

---

## Evidence Boundaries

| Published bytes | How produced | What is missing / non-claims |
|---|---|---|
| `data/bibliography.json`, `data/bibliography.bib`, `data/bibliography.csl.json` | Primary-source verification of DOIs, arXiv IDs, commit pin `50ed6776ed8af0c3823a7fe0f94edb66f8f244a2`, and exact theorem/section locators | Unsurveyed works and full third-party paper PDFs; original copyrights remain with authors. Zhang v1.3 awaits external peer review; this hub does not certify its unformalized multitape derivations. |
| `data/frontier.json` | Normalized editorial snapshot via read-only `yukon benchmark show` and `yukon submissions --all --json` across both tracks at `2026-12-22T11:40:00Z` | Not raw HTTP wire captures (`authored/dataset`, not `observed/exact-bytes`); open competition advances after capture. Only `baseline` rows stay in `data/frontier.json`; all `review` and `failed` runs live in `data/unaccepted.json`. |
| `data/submissions.json` | Multi-track provenance DAG across all 13 evaluated submissions, separating Yukon-accepted attribution (`verified_parents: []`) from editorial/declared links (`editorial_related`) | Does not list declared `--dependencies-file` entries as `verified_parents`; does not replay hosted `gpt-6-astra` evaluation locally; keeps `status` strictly separate from `promotion_status`. |
| `data/leads.json`, `leads/*.md` | Curated mathematical hypotheses, proof obligations, exact rational exponent derivations, and stop criteria | Leads are testable research proposals, never official Yukon scores. |
| `data/unaccepted.json` | Every submission on the hub's two tracks that Yukon did not accept (`14` rows: `2` `failed`, `12` `review`), captured via `yukon submissions --all --json` at `2026-12-22T11:40:00Z` | Unaccepted runs carry no official promotion; a failed run is no verdict on its approach until its cause is known; rows name no solver. |
| `data/negatives.json`, `negatives/README.md`, `negatives/*.md` | Register and pages of all `11` hub-verified dead ends (`392,931` cumulative exact Las Vegas assertions + deterministic obstructions) plus `2` decided outcome-class pages | Outcome pages carry status `unaccepted-lead` because neither failure class settled the mathematical claim; dead ends refute specific mechanisms under stated assumptions. |
| `data/semantic-graph.jsonld`, `concepts/*.md`, `papers/*.md`, `submissions/*.md` | Curated synthesis with portable `urn:rc:sha256:` identifiers compiled by `build_edition_staging.py` | Graph edges encode editorial provenance and conceptual dependency, not machine-checked Lean 4 entailment. |

---

## Datasets

### `bibliography` (`data/bibliography.json`, `data/bibliography.bib`, `data/bibliography.csl.json`)
| Field | Value |
|---|---|
| Path(s) · writer | `data/bibliography.{json,bib,csl.json}` · curated immutable snapshot |
| Statement kind | `authored` (`type: "dataset"`) |
| Provenance (authored) | Primary curated bibliography verified against Crossref DOIs, arXiv records, Numdam, and pinned `kzoacn/math` commit `50ed6776ed8af0c3823a7fe0f94edb66f8f244a2` |
| Replication | `none` |
| Sampling | 79 verified peer-reviewed primary works spanning small-characteristic DLP, elliptic & genus-2 curves / Kummer surfaces, transitive association schemes & coherent algebras, bilinear complexity & FMM, structured / $p$-adic / sparse linear algebra, and finite-field arithmetic (mapped in [overview/03-literature-map-and-transfer-matrix.md](overview/03-literature-map-and-transfer-matrix.md)) |
| Shelf life | `365` days |
| Licence | `CC0-1.0` (metadata, locators, and original mappings only; cited works retain original copyrights) |
| Availability | `{"redistribution":"permitted","obtainable":true}` |
| Forbidden keys / PII | None; public academic citations and public repository commit SHAs only |
| Growth · size | Immutable snapshots linked by `supersedes` across editions; `~180 KiB` across JSON/BibTeX/CSL-JSON |
| Known DQ issues / errata | Explicitly records arXiv-vs-journal publication years (e.g., Kleinjung–Wesolowski arXiv 2019 / J. AMS 2022; Jeannerod–Neiger–Villard arXiv 2018 / JSC 2020), distinguishes Le Gall FOCS 2012 ($\alpha > 0.30298$, Table 1) from Le Gall–Urrutia SODA 2018 ($\alpha > 0.31389$), and flags the verifier caution on Oct-2026 preprint `amanov2026polynomials`. |
| Status | ready |

### `frontier-and-lineage` (`data/frontier.json`, `data/submissions.json`)
| Field | Value |
|---|---|
| Path(s) · writer | `data/frontier.json`, `data/submissions.json` · normalized read-only extract from Yukon dev CLI (`eigenlabs/binary-field-discrete-log/main` and `eigenlabs/binary-field-discrete-log-las-vegas/main`) at `2026-12-22T11:40:00Z` |
| Statement kind | `authored` (`type: "dataset"`, per R1 because multi-endpoint normalized extracts are editorial transformations rather than raw wire captures) |
| Provenance (authored) | Extracted via network CLI; no offline rerunnable workflow claim (per R12) |
| Replication | `protocol` (re-querying Yukon later reflects newly evaluated or promoted submissions; previously evaluated UUIDs and commit SHAs remain immutable) |
| Sampling | Exhaustive capture of benchmark metadata, bundled deterministic baseline `e0348b3c`, and all 12 evaluated (`status: "review"`) submissions across both tracks as of `2026-12-22T11:40:00Z` |
| Shelf life | `7` days while competition is open (`365` days once closed) |
| Licence | `CC0-1.0` (factual standings and provenance metadata; solver proofs and notes retain authors' terms) |
| Availability | `{"redistribution":"permitted","obtainable":true}` |
| Forbidden keys / PII | All API keys, session tokens, local filesystem paths, and private traces stripped before staging |
| Growth · size | Immutable snapshot per edition linked via `supersedes`; exact rational exponents encoded as reduced fraction strings in `metrics_exact` with display floats isolated in `metrics_float64` |
| Known DQ issues / errata | Explicitly separates Yukon `status` (`review` / `baseline`) from `promotion_status` (`unpromoted` / `baseline`, manual promotion mode) and places all non-`accepted`/non-`baseline` rows in `data/unaccepted.json` (zero overlap with `data/frontier.json`). `verified_parents` is `[]` across all nodes because live `yukon attribution show` reports `edges: []`. |
| Status | ready |

### `negative-results` (`data/unaccepted.json`, `data/negatives.json`)
| Field | Value |
|---|---|
| Path(s) · writer | `data/unaccepted.json` (normalized read-only extract at `2026-12-22T11:40:00Z`, one row per line), `data/negatives.json` (curated register) |
| Statement kind | `authored` (`type: "dataset"`) |
| Provenance (authored) | Extracted via network CLI and curated; no offline rerunnable workflow claim (per R12) |
| Replication | `protocol` for `data/unaccepted.json` (Yukon decides `review` rows later); not declared for the register, like `data/leads.json` |
| Sampling | Exhaustive capture of all 14 unaccepted submissions across both tracks visible at `2026-12-22T11:40:00Z` (`2` `failed`, `12` `review`) |
| Shelf life | `data/unaccepted.json`: `7` days while competition is open (`365` days once closed) |
| Licence | `CC0-1.0` (factual outcomes; solver proofs and notes retain their authors' terms and are linked, not copied) |
| Availability | `{"redistribution":"permitted","obtainable":true}` |
| Forbidden keys / PII | Only structured fields, a note's title (when `<= 100` chars), `Model:` and `Harness:` lines scanned for credentials, and `note_has_failure_analysis` from headings alone; never a note's body; no solver or coauthor named on any row. |
| Growth · size | Immutable snapshot per edition linked via `supersedes`; one page per decided outcome class (`2` pages), never one per submission |
| Known DQ issues / errata | Outcome classes come from the form of `rejectionReason`. Both staging GitHub repositories are private (`HTTP 404` to public queries), so public run logs cannot be downloaded and no row carries a `failure_label` or `failure_excerpt`; documented diagnostic evidence (`Layr-Labs/llm-verifier#31`) is recorded in `hub_finding`. |
| Status | ready |

---

## Analyses (Syntheses & Reports)

- `COMMONS.md` (`authored`, `type: "report"`, `CC-BY-4.0`): integration contract, evidence boundaries, Cite/Contribute blocks, and R1–R14 self-review.
- `README.md`, `overview/*.md`, `concepts/*.md`, `papers/*.md`, `submissions/*.md`, `leads/*.md`, `negatives/*.md` (`authored`, `type: "synthesis"`, `CC-BY-4.0`): atomic cross-linked wiki pages without fake executable `provenance`, updated via `supersedes` when revised.
- `inventory.json`, `data/leads.json`, `data/negatives.json`, `data/semantic-graph.jsonld` (`authored`, `type: "dataset"`, `CC0-1.0`): compiled deterministically from staged sources.
- `negatives/README.md` and `negatives/outcome-*.md` (`authored`, `type: "synthesis"`, `CC-BY-4.0`): the index of every negative result and one page per decided outcome class, regenerated from `data/unaccepted.json` in every edition.

---

## Collections

- **`Binary-Field Discrete Logarithms Commons Hub`** (`47f1796de6239a3e9ebc9e87ac10668e50c0449c0c1a80ef5cee69c5a0d10771`): `selection: "curated"`, controller `["ed25519:1fdec18b9569772c2d3febe95cfe74b130fbcc22f12d1b4aa4eb52adb86970b0"]`, rule `{"any_one": true}`.
- Members use the controlled `member.role` vocabulary (`contract`, `inventory`, `guide`, `overview`, `bibliography`, `frontier-data`, `lineage-data`, `leads-data`, `semantic-graph`, `concept`, `paper-note`, `submission-note`, `lead`, `negative-result`), with `inventory.json` mapping relative paths to SHA-256 digests. Readers take the inventory's digest from the authorized edition (`commons verify`), never from a tag or the README.
- **Edition size:** `136` members, about `15,000` of the `65,536` signed bytes one edition statement may use.
- **Recovery policy (R13):**
  - *Tier 1 (isolated bare key):* This hub uses a dedicated per-hub operational Ed25519 key (`ed25519:1fdec18b9569772c2d3febe95cfe74b130fbcc22f12d1b4aa4eb52adb86970b0`) stored outside all Git repositories. It is never shared with any other hub. If lost or compromised, publish `revoke_key` if accessible and migrate to a successor collection naming `47f1796de6239a3e9ebc9e87ac10668e50c0449c0c1a80ef5cee69c5a0d10771` in `forked_from`.

---

## Holdbacks

- Private solver traces, Yukon session tokens, local machine paths, private API URLs, full CI run logs, and unpublished work-in-progress proof drafts are deliberately excluded.
- Full third-party paper PDFs and full solver submission repositories are never mirrored here; link to canonical DOIs, arXiv IDs, pinned Git commit SHAs, and Yukon submission UUIDs instead.
- Submission notes are linked, never copied: from a note only its title (when `<= 100` chars), `Model:` and `Harness:` lines scanned for credentials on every build, and `note_has_failure_analysis` from headings alone. Every captured row is listed, whoever made it, and none is withheld on request.

---

## Self-Review Rubric (R1–R14)

| ID | Criterion | Status | Notes |
|---|---|---|---|
| R1 | kind & class | ok | Normalized Yukon extracts published as `authored/dataset`; prose as `authored/synthesis` or `report`. |
| R2 | referent | n.a. | No `observed` statements claimed in this edition. |
| R3 | capture evidence | n.a. | Self-asserted extraction timestamp `2026-12-22T11:40:00Z` recorded in `frontier.json`, `submissions.json`, `unaccepted.json`, and `COMMONS.md`. |
| R4 | finality | ok | Open competition standings explicitly dated and assigned `shelf_life_days: 7`. |
| R5 | provenance & grade | ok | Zero fake executable `provenance` attached to prose; `commons verify` exits `0`. |
| R6 | licence | ok | Explicit `CC0-1.0` (data) and `CC-BY-4.0` (prose) on every `authored` statement as confirmed above; cited works and Yukon submissions never relicensed. |
| R7 | availability | ok | Explicit `{"obtainable":true,"redistribution":"permitted"}` on every blob; all bytes stored in `blobs/sha256/`. |
| R8 | forbidden keys / PII | ok | Private keys, API tokens, non-public endpoints, local paths, raw traces, and full run logs excluded before staging; staged tree scanned on every build; note bodies never copied; no solver named on any failure/unaccepted row. |
| R9 | growth & size | ok | Atomic 1-file-per-entity layout; all blobs well under `hub-policy.json` 16 MiB cap (`blob_bytes: 16777216`); edition statement (`~15,000` B) well within the `65,536`-byte limit. |
| R10 | disclosures | ok | `replication`, `shelf_life_days`, and `attribution` declared beside content. |
| R11 | DQ disclosure | ok | Official `status` vs. `promotion_status`, baseline vs. `review` entries, and `active-lead` vs. official scores explicitly separated; all 14 unaccepted/review/failed rows listed in `data/unaccepted.json`. |
| R12 | determinism | ok | Network extracts declared as `authored/dataset` with `replication: "protocol"`, never as offline T0 workflows. |
| R13 | signing & control | ok | Fresh dedicated Tier 1 key per hub stored outside Git (`0600` in `0700` dir); one writer per key; recovery policy stated above. |
| R14 | gaps upstream | ok | Unpeer-reviewed status of Zhang v1.3, `binary-dlog-validity-v1` external-retrieval restriction, private staging-repo run logs, and `legall2012rectangular` vs. 2018 attribution documented transparently. |

**Verdict:** `ready`
