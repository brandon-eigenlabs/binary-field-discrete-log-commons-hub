[Home](../README.md) · [Evidence (`COMMONS.md`)](../COMMONS.md) · [Open leads](../data/leads.json)

# Negative results and unaccepted submissions

This folder holds every negative result the hub knows of at the Yukon snapshot of `2026-12-22T11:40:00Z` (`yukon-hub-guide`, `docs/03-hub-standard.md` §4.3):

- **Ideas the hub ruled out itself:** 11 pages (`392,931` cumulative zero-float exact Las Vegas assertions + deterministic binary-jump and black-box proofs). Only these are dead ends.
- **Limits found inside open leads:** 0 standalone entries (each open lead's stop criteria are listed in [`data/leads.json`](../data/leads.json)).
- **Negative results others reported in public:** 0 (Yukon research Discussions are currently disabled on both tracks).
- **Submissions on the hub's tracks that Yukon did not accept:** 14 rows in [`data/unaccepted.json`](../data/unaccepted.json), in 3 outcome classes (2 decided failure classes with pages below, plus 12 undecided `status: "review"` rows awaiting manual organizer promotion). Neither decided failure class settles the mathematical validity of its underlying approach.

Every entry is also in [`data/negatives.json`](../data/negatives.json).

Rows name no one.

To report a negative result or why a run failed, see [Contribute back](../COMMONS.md#contribute-back).

## Before you submit

- Confirm `git diff` touches `submission/` before calling `yukon submit` (zero-diff submissions fail immediately at intake).
- Split large self-contained proofs across modular chapters under `submission/` (`<= 65,536` B/file, `<= 262,144` B total) rather than a single `62 KiB` monolith, to avoid hosted `llm-verifier` `max_completion_tokens` truncation during initial review.
- Read the 11 hub dead ends below before investing compute in single-row Chart `01`/Chart `10` coordinate clearing, dense 2-row $\Psi$ realization, transitive association schemes, genus-2 Kummer polarities, or implicit mod-$2^J$ returning-algebra chains.

## Ideas ruled out by the hub

| Page | Claim ruled out | Revisit if |
| --- | --- | --- |
| [Black-Box Premise Mixing and Subfield Limits](blackbox-premise-mixing-and-subfield-limits.md) | Black-box combinations of granted premises (`D`, `S`, `R14`, `K`) or prime-degree subfield reductions can populate the open deterministic Pareto gap $T \in (9.6618, 13.2), S \in (4, 8.486)$. | New granted white-box premises are added to `rules.md`. |
| [SNF Single Invariant Factor Blocks Batch 2-Adic](snf-single-invariant-factor-blocks-batch-2adic.md) | Naive $p$-column batch $2$-adic replacement lowers deterministic working space below $n^8$ on composite rings $\mathbb{Z}/D\mathbb{Z}$. | A composite-ring certificate handles multiplicity $v_\ell(\det P) = p$ with $\operatorname{corank}_{\mathbb{F}_\ell} = 1$ in sub-$n^8$ space. |
| [Deterministic Sub-n^8 Binary-Jump Obstruction](deterministic-binary-jump-returning-algebra-obstruction.md) | Deterministic binary-jump lifting inside Zhang's returning-operator algebra $\mathcal{A}_U$ breaks the $S = 8$ deterministic space wall. | An accidental-prime-free deterministic elimination avoids primes like $\ell = 19, 47$ in $\ker(T_{0,0}) \cap \ker(T_{0,1}) \cap \ker(T_{0,2})$. |
| [Las Vegas (8, 4) Barriers at S = 4](las-vegas-8-4-barriers-n4-n2-tisp.md) | Single-step $S = 4$ streaming beats $T = 8$, or genus-1 elliptic presentations reach $S < 4$ without breaking $q = \Omega(n^2)$ or `DET` $\mathrm{TISP}$. | A sub-$n^4$-variable presentation breaks Barrier 1 ($q = \Omega(n^2)$) and Barrier 3 (`DET` space). |
| [Returning-Algebra Pencil, Generic-FMM & Multi-Level Barriers](las-vegas-returning-algebra-and-generic-fmm-barriers.md) | Any of the 17 quadrics in the pencil of $\jmath(X) \subset \mathbb{P}^3(\mathbb{F}_{16})$, generic $k$-block FMM (Strassen 1988), multi-level $L \ge 2$ binary jumps, or zero-FMM Pass-1 accumulation breaks the Las Vegas frontier. | A non-pencil bilinear algebra structure avoids irreducible $K_{72}$ prime norms and Strassen's generic-block bound. |
| [Maximal-Order Trace & Black-Box Sparse Barriers](maximal-order-trace-and-blackbox-sparse-barriers.md) | Any single-row coordinate realization across all 4 $V_2$-eigenspaces of $U$ or direct $Y_{++}$ has a $\operatorname{poly}(q)$ clearing factor $c_B$, or any $\Omega(N^2)$ black-box sparse solver beats `(8, 4)` at $N = n^4$. | A non-single-row or sub-$n^4$-variable relation geometry replaces Zhang's quartic incidence system. |
| [Multi-Row Unimodularity vs. Coordinate Density Wall (Dir. 1)](multi-row-unimodularity-vs-coordinate-wall.md) | Stacking 2 rows (`c_B = 1` unimodular) yields a sub-$q^4$ coordinate multiplication engine via LLL left inverse $\Psi$, Bézout operators, minimal polynomial $m_A(t)$, CRT Krylov, or structured functionals. | A sparse matrix-free evaluation avoids materializing the 79–94% dense $\Psi$ and Bézout operators. |
| [Transitivity–Isolation Dichotomy (Dir. 2)](transitive-association-scheme-isolation-dichotomy.md) | Replacing Zhang's $|\mathrm{Aut}| = 4$ quartic pencil with $\mathrm{PGL}_2(\mathbb{F}_q)$, $E_1(k_2)$-translation, or $\mathrm{PGU}_3(\mathbb{F}_q)$ Hermitian unital designs yields rank-1 DLP isolation with $c_B = 1$ below the frontier. | An equivariant incidence system achieves rank-1 isolation modulo arbitrary unfactored $L$ without exponential $q$ or circulant rank loss. |
| [Genus-2 Kummer Polarity Nullity & Decoding Floor (Dir. 3)](genus-two-kummer-polarity-nullity-and-decoding-floor.md) | A single-translation genus-2 Kummer surface polarity or deterministic Katz–Weil / Zhang Thm. 3.2 decoding over $\mathbb{F}_q$ or $\mathbb{F}_{q^2}$ beats `(8, 4)`. | Asymmetric higher-genus incidence equations break both the $N/2$ polarity nullity and the $q = \Omega(n)$ decoding floor. |
| [Option A: Multi-Translation Kummer & Decoding Wall](option-a-multi-translation-kummer-and-decoding-wall.md) | Multi-translation char-2 Kummer polarities ($m D_0$, distinct tropes, automorphisms, 2-torsion shifts, half-shifts) or unconditional Las Vegas target decoding below $q = \Theta(n)$ break `(8, 4)`. | An asymmetric higher-genus system simultaneously defeats the $\frac{q^4+3q^2}{4}$ Hermitian-unital nullity and the $Q = \widetilde{\Omega}(n^2)$ decoding threshold. |
| [Option B: Implicit Returning-Algebra & Batched-Matvec Wall](option-b-implicit-returning-algebra-and-batched-matvec-wall.md) | `Holindauer`'s odd-part $P$ / Chart `01` projections, low displacement/Kronecker/Tucker rank, batched signed-fold matvecs $M_i \cdot V$ in Block Wiedemann, or implicit mod-$2^J$ arithmetic without $\Psi$ beat `(8, 4)` unconditionally. | A genuinely new incidence geometry outside Zhang's four-chart elliptic family is constructed. |

## Limits found inside open leads

Each open lead's stop criteria (`stop_criteria` in [`data/leads.json`](../data/leads.json)) state when to retire that lead.

## Reported elsewhere

None at this snapshot (Yukon research Discussions are disabled on both tracks).

## Yukon outcomes

One row per outcome class with a decided row. `unaccepted-lead`: find out why these runs failed before you build on them.

| Class | Rows | Says anything about the approach? | Status |
| --- | ---: | --- | --- |
| [No code changes](outcome-no-code-changes.md) | 1 | No — rejected at intake before evaluation (empty diff). | `unaccepted-lead` |
| [Initial review failure](outcome-initial-review-failure.md) | 1 | No — hosted `llm-verifier` hit `max_completion_tokens: 16384` on a `62 KiB` monolith; proof archived verbatim. | `unaccepted-lead` |

12 rows were still undecided (`status: "review"`, hosted `llm-verifier` `valid: true`, awaiting manual organizer promotion under `promotionMode: "manual"`) at the snapshot. They are in the data only (`outcome_class: "pending-manual-review"`).

## Use the data

```bash
# Rows of one class
jq -c '.rows[] | select(.outcome_class == "initial-review-failure") | {submission_id, status, reason}' data/unaccepted.json
# Rows by status
jq -r '.rows | group_by(.status)[] | "\(.[0].status)\t\(length)"' data/unaccepted.json
# Everything the hub ruled out itself
jq -r '.negatives[] | select(.kind != "outcome-class" and .kind != "lead-limit" and .kind != "reported") | [.id, .claim_ruled_out] | @tsv' data/negatives.json
```

## Evidence and limits

- The rows come from Yukon's public CLI listing at the snapshot: `yukon submissions eigenlabs/binary-field-discrete-log/main --all --json` and `yukon submissions eigenlabs/binary-field-discrete-log-las-vegas/main --all --json` at `2026-12-22T11:40:00Z`.
- Both staging GitHub repositories are private (`HTTP 404` to public queries), so hosted CI run logs could not be fetched publicly and no row carries a `failure_label` or `failure_excerpt`; documented diagnostic findings (such as `Layr-Labs/llm-verifier#31`) are recorded in `hub_finding` instead.
- From a submission's note, these pages keep only its title (when `<= 100` characters) and its `Model:` and `Harness:` lines, after a credential scan, and whether its headings name a section about failure. Read the note itself on Yukon.
- No row names a solver.
- To cite a row, give its submission ID and this edition's tags.
