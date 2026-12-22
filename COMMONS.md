# COMMONS.md: Binary-Field Discrete Logarithms (`eigenlabs/binary-field-discrete-log/main`)

- **Owner:** `brandon-eigenlabs` · **Last reviewed:** 2026-12-22
- **Target hub:** `brandon-eigenlabs/binary-field-discrete-log-commons-hub` (`rc-store/1`, store branch `next`, orphan mirror `wiki`) · **Audience:** public
- **Signs as:** Tier 1 dedicated bare Ed25519 key `ed25519:1fdec18b9569772c2d3febe95cfe74b130fbcc22f12d1b4aa4eb52adb86970b0` *(one dedicated per-hub operational key; private key lives strictly outside all Git repositories)*
- **Collection(s):** `Binary-Field Discrete Logarithms Commons Hub` (genesis `47f1796de6239a3e9ebc9e87ac10668e50c0449c0c1a80ef5cee69c5a0d10771`) · **Controllers:** `["ed25519:1fdec18b9569772c2d3febe95cfe74b130fbcc22f12d1b4aa4eb52adb86970b0"]`, rule `{"any_one": true}`
- **Source benchmark:** `eigenlabs/binary-field-discrete-log/main` · https://github.com/eigenlabs-yukon-staging/binary-field-discrete-log (evaluator commit `e0348b3c1c0d6fdbbf8333af75d032bdad8aa276`)
- **Plan / rationale:** [overview/00-contract-and-thresholds.md](overview/00-contract-and-thresholds.md)

---

## Evidence Boundaries

| Published bytes | How produced | What is missing / non-claims |
|---|---|---|
| `data/bibliography.json`, `data/bibliography.bib`, `data/bibliography.csl.json` | Primary-source verification of DOIs, arXiv IDs, commit pin `50ed6776ed8af0c3823a7fe0f94edb66f8f244a2`, and exact theorem/section locators | Unsurveyed works and full third-party paper PDFs; original copyrights remain with authors. Zhang v1.3 explicitly awaits external peer review; this hub does not certify its unformalized multitape derivations. |
| `data/frontier.json` | Normalized editorial snapshot via read-only `yukon benchmark show` and `yukon submissions --all --json` at `2026-12-16T04:46:07Z` | Not raw HTTP wire captures (`authored/dataset`, not `observed/exact-bytes`); open competition advances after capture. Both live submissions have `status: "review"` and `promotion_status: "unpromoted"` (manual promotion pending). |
| `data/submissions.json` | Provenance DAG combining verified Yukon attribution (`yukon attribution show`) for `verified_parents` with editorial links (`editorial_related`) | Does not replay hosted `gpt-6-astra` evaluation locally; keeps `status` strictly separate from `promotion_status`. |
| `data/leads.json`, `leads/*.md`, `negatives/*.md` | Curated mathematical hypotheses, proof obligations, exact rational exponent derivations, and counterexamples | Leads are testable research proposals, never official Yukon scores; negative results refute specific mechanisms under stated assumptions, not all future algorithms. |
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
| Path(s) · writer | `data/frontier.json`, `data/submissions.json` · normalized read-only extract from Yukon dev CLI (`eigenlabs/binary-field-discrete-log/main`) at `2026-12-16T04:46:07Z` |
| Statement kind | `authored` (`type: "dataset"`, per R1 because multi-endpoint normalized extracts are editorial transformations rather than raw wire captures) |
| Provenance (authored) | Extracted via network CLI; no offline rerunnable workflow claim (per R12) |
| Replication | `protocol` (re-querying Yukon later reflects newly evaluated or promoted submissions; previously evaluated UUIDs and commit SHAs remain immutable) |
| Sampling | Exhaustive capture of benchmark metadata, bundled baseline `e0348b3c`, and all visible submissions (`322d7551`, `6604a380`) on track `main` as of `2026-12-16T04:46:07Z` |
| Shelf life | `7` days while competition is open (`365` days once closed) |
| Licence | `CC0-1.0` (factual standings and provenance metadata; solver proofs and notes retain authors' terms) |
| Availability | `{"redistribution":"permitted","obtainable":true}` |
| Forbidden keys / PII | All API keys, session tokens, local filesystem paths, and private traces stripped before staging |
| Growth · size | Immutable snapshot per edition linked via `supersedes`; exact rational exponents encoded as reduced fraction strings in `metrics_exact` (`"66/5"`, `"4/1"`, `"48309/5000"`, `"4243/500"`) with display floats isolated in `metrics_float64` |
| Known DQ issues / errata | Explicitly separates Yukon `status` (`review`) from `promotion_status` (`unpromoted`, manual promotion mode) and distinguishes official benchmark baseline (`baseline`) from live review entries. |
| Status | ready |

---

## Analyses (Syntheses & Reports)

- `COMMONS.md` (`authored`, `type: "report"`, `CC-BY-4.0`): integration contract, evidence boundaries, and R1–R14 self-review.
- `README.md`, `overview/*.md`, `concepts/*.md`, `papers/*.md`, `submissions/*.md`, `leads/*.md`, `negatives/*.md` (`authored`, `type: "synthesis"`, `CC-BY-4.0`): atomic cross-linked wiki pages without fake executable `provenance`, updated via `supersedes` when revised.
- `inventory.json`, `data/leads.json`, `data/semantic-graph.jsonld` (`authored`, `type: "dataset"`, `CC0-1.0`): compiled deterministically from staged sources.

---

## Collections

- **`Binary-Field Discrete Logarithms Commons Hub`** (`47f1796de6239a3e9ebc9e87ac10668e50c0449c0c1a80ef5cee69c5a0d10771`): `selection: "curated"`, controller `["ed25519:1fdec18b9569772c2d3febe95cfe74b130fbcc22f12d1b4aa4eb52adb86970b0"]`, rule `{"any_one": true}`.
- Members use the controlled `member.role` vocabulary (`contract`, `inventory`, `guide`, `overview`, `bibliography`, `frontier-data`, `lineage-data`, `leads-data`, `semantic-graph`, `concept`, `paper-note`, `submission-note`, `lead`, `negative-result`), with `inventory.json` mapping relative paths to SHA-256 digests.
- **Recovery policy (R13):**
  - *Tier 1 (isolated bare key):* This hub uses a dedicated per-hub operational Ed25519 key (`ed25519:1fdec18b9569772c2d3febe95cfe74b130fbcc22f12d1b4aa4eb52adb86970b0`) stored outside all Git repositories. It is never shared with any other hub. If lost or compromised, publish `revoke_key` if accessible and migrate to a successor collection naming `47f1796de6239a3e9ebc9e87ac10668e50c0449c0c1a80ef5cee69c5a0d10771` in `forked_from`.

---

## Holdbacks

- Private solver traces, Yukon session tokens, local machine paths, private API URLs, and unpublished work-in-progress proof drafts are deliberately excluded.
- Full third-party paper PDFs and full solver submission repositories are never mirrored here; link to canonical DOIs, arXiv IDs, pinned Git commit SHAs, and Yukon submission UUIDs instead.

---

## Self-Review Rubric (R1–R14)

| ID | Criterion | Status | Notes |
|---|---|---|---|
| R1 | kind & class | ok | Normalized Yukon extracts published as `authored/dataset`; prose as `authored/synthesis` or `report`. |
| R2 | referent | n.a. | No `observed` statements claimed in Edition 001. |
| R3 | capture evidence | n.a. | Self-asserted extraction timestamp `2026-12-16T04:46:07Z` recorded in `frontier.json`, `submissions.json`, and `COMMONS.md`. |
| R4 | finality | ok | Open competition standings explicitly dated and assigned `shelf_life_days: 7`. |
| R5 | provenance & grade | ok | Zero fake executable `provenance` attached to prose; `commons verify` exits `0`. |
| R6 | licence | ok | Explicit `CC0-1.0` (data) and `CC-BY-4.0` (prose) on every `authored` statement; cited works and Yukon submissions never relicensed. |
| R7 | availability | ok | Explicit `{"obtainable":true,"redistribution":"permitted"}` on every blob; all bytes stored in `blobs/sha256/`. |
| R8 | forbidden keys / PII | ok | Private keys, API tokens, non-public endpoints, local paths, and raw traces excluded before staging. |
| R9 | growth & size | ok | Atomic 1-file-per-entity layout; all blobs well under `hub-policy.json` 16 MiB cap (`blob_bytes: 16777216`). |
| R10 | disclosures | ok | `replication`, `shelf_life_days`, and `attribution` declared beside content. |
| R11 | DQ disclosure | ok | Official `status: "review"` vs. `promotion_status: "unpromoted"`, baseline vs. live entries, and `active-lead` vs. official scores explicitly separated. |
| R12 | determinism | ok | Network extracts declared as `authored/dataset` with `replication: "protocol"`, never as offline T0 workflows. |
| R13 | signing & control | ok | Fresh dedicated Tier 1 key per hub stored outside Git (`0600` in `0700` dir); recovery policy documented above. |
| R14 | gaps upstream | ok | Unpeer-reviewed status of Zhang v1.3, `binary-dlog-validity-v1` external-retrieval restriction, and `legall2012rectangular` vs. 2018 attribution documented transparently. |

**Verdict:** `ready`
