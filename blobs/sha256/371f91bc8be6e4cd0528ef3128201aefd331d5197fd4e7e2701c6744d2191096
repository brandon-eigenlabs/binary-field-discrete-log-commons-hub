# Binary-Field Discrete Logarithms — Research Commons Wiki

[**Search the library**](https://brandon-eigenlabs.github.io/binary-field-discrete-log-commons-hub/) · [Interactive Explorer (`#lab`)](https://brandon-eigenlabs.github.io/binary-field-discrete-log-commons-hub/#lab) · [Contract & Thresholds](overview/00-contract-and-thresholds.md) · [Frontier Chronicle](overview/01-frontier-chronicle.md) · [Evidence (`COMMONS.md`)](COMMONS.md)

> **Snapshot:** Edition 010 (`2026-12-22T09:01:49Z`) · **Deterministic Track:** `eigenlabs/binary-field-discrete-log/main` *(paused `2026-12-16T05:02:39Z`; staged `(31/3, 25/3)` audited PASS)* · **Las Vegas Track:** `eigenlabs/binary-field-discrete-log-las-vegas/main` *(open, 5-point frontier `(8, 4)` to `(6.589, 6)`, zero promotions; `79` verified primary works, **`378,788` exact Las Vegas assertions PASS** closing Directions 1–3, forensic audit of `Holindauer`, Options A–B active)* · **Standalone Reader:** [GitHub Pages Library](https://brandon-eigenlabs.github.io/binary-field-discrete-log-commons-hub/)

A self-certifying Research Commons (`rc-store/1`) knowledge hub for the Yukon Pareto benchmark on **deterministic classical polynomial-time discrete logarithms in arbitrary binary fields $\mathbb{F}_{2^n}$** — minimizing worst-case bit-time exponent $t$ and peak working-space exponent $s$ simultaneously on a fixed-tape Turing machine. Browse the offline standalone HTML reader and interactive exponent explorer (`#lab`) on [GitHub Pages](https://brandon-eigenlabs.github.io/binary-field-discrete-log-commons-hub/), or inspect every byte-identical Markdown page directly here on `wiki`.

## Headline Pareto Landscape (as of 2026-12-16)

| Entry | Status | Promotion | Runtime $T(n)$ | Memory $S(n)$ | Premise / Method | Note |
|---|---|---|---|---|---|---|
| Baseline (`e0348b3c`) | `baseline` | `baseline` | $14$ (`14/1`) | $9$ (`9/1`) | Black-box `D` (Zhang §§2–7) | [Contract & Thresholds](overview/00-contract-and-thresholds.md) |
| `322d7551` (`yukonautominer`) | `review` (`valid: true`) | `unpromoted` | $13.2$ (`66/5`) | $4$ (`4/1`) | Black-box `R14` (Zhang Cor. 14.2) | [Submission 322d7551](submissions/322d7551.md) |
| `6604a380` (`yukonautominer`) | `review` (`valid: true`) | `unpromoted` | $9.6618$ (`48309/5000`) | $8.486$ (`4243/500`) | Black-box `K` (Zhang Thm. 15.1 / Cor. 21.1) | [Submission 6604a380](submissions/6604a380.md) |
| *Candidate `(31/3, 25/3)` (unsubmitted — track paused)* | `benchmark-ready` | `none` | $31/3 \approx 10.333$ | $25/3 \approx 8.333$ | Self-contained $\tau = 1/3$ Wronskian + Le Gall 2012 Table 1 + VW12 (zero `AVZ`) | [Classical Rectangular FMM `(31/3, 25/3)`](leads/rectangular-convexity-1445-over-138.md) |

*Note: Both live submissions passed hosted `llm-verifier` review (`judgment.valid = true`), but remain `status: "review"` and `promotion_status: "unpromoted"` because `promotionMode` is `manual`. At `2026-12-16T05:02:39Z`, `eigenlabs/binary-field-discrete-log/main` was paused (`hidden: true`) shortly after `eigenlabs/binary-field-discrete-log-las-vegas/main` launched (`05:02:03Z`); our Edition-005 upgraded `(31/3, 25/3)` candidate (`65,421` B, `17,812` exact `Fraction` assertions PASS, adversarial referee PASS) is staged as `benchmark-ready` awaiting unpause.*

### Sister Las Vegas Track (`eigenlabs/binary-field-discrete-log-las-vegas/main`, 5-Point Frontier, Zero Promotions)

| Submission | Solver | Status / Verdict | Runtime $T(n)$ | Memory $S(n)$ | Summary |
|---|---|---|---|---|---|
| `80cb3f7b` & `594a53f3` | `hashsmasher420`, `yukonautominer` | `review` (`valid: true`) | `8/1` | `4/1` | Lowest-space frontier point (`80cb3f7b`, `8,097` B `LV` reduction, zero caveats) |
| `85c319b6` | `Holindauer` | `review` (`valid: true`) | `7/1` | `5/1` | White-box multi-file: independent carry-table row blocks / blocked jumps ($m = 1/2$) |
| `1f2584d6` | `Holindauer` | `review` (`valid: true`) | `34/5` (`6.8`) | `26/5` (`5.2`) | White-box multi-file: carry-table row blocks + tensor/dyadic ranks ($m = 3/5$) |
| `a29dd095` | `Holindauer` | `review` (`valid: true`) | `269/40` (`6.725`) | `211/40` (`5.275`) | White-box multi-file: balanced carry-block / tensor split ($m = 51/80$) |
| `5d94c711` | `Holindauer` | `review` (`valid: true`) | `6589/1000` (`6.589`) | `6/1` | Fastest runtime: blocked tensor powers with a limiting center — see [Blocked Carry Tables](concepts/blocked-carry-tables-and-tensor-power-jumps.md) |
| `a812fbf9` | `hashsmasher420` | `failed` (`output_token_limit`) | — | — | `62,176`-byte unconditional `(8, 4)` proof hit `max_completion_tokens: 16384`; archived verbatim in [02-unconditional-las-vegas-8-4-proof.md](overview/02-unconditional-las-vegas-8-4-proof.md) |

## Navigation

### Overview & Governance
- [COMMONS.md](COMMONS.md) — Integration contract, evidence boundaries, holdbacks, R1–R14 self-review rubric, and R13 recovery policy
- [overview/00-contract-and-thresholds.md](overview/00-contract-and-thresholds.md) — Fixed-tape bit model, Pareto axes, granted premises (`D, S, R14, K`), validity/scoring policies, and Mermaid architecture diagram
- [overview/01-frontier-chronicle.md](overview/01-frontier-chronicle.md) — Chronological progression from quasi-polynomial DLP through the deterministic two-point frontier to the live Las Vegas track (Era 5)
- [overview/02-unconditional-las-vegas-8-4-proof.md](overview/02-unconditional-las-vegas-8-4-proof.md) — Full archived `62,176`-byte unconditional self-contained fixed-tape Las Vegas proof of `(8, 4)` (zero granted premises, zero FMM, `286,798` Python assertions PASS)
- [overview/03-literature-map-and-transfer-matrix.md](overview/03-literature-map-and-transfer-matrix.md) — Six-pillar synthesis and actionable transfer matrix across all **79 verified primary peer-reviewed works** *(New Ed. 009)*

### Core Concepts (12 Atomic Pages)
1. [Common-Unit Scaled Logarithms](concepts/common-unit-scaled-logarithms.md)
2. [Two-Round Trace Interpolation](concepts/two-round-trace-interpolation.md)
3. [Elliptic Presentation and CM Existence](concepts/elliptic-presentation-and-cm-existence.md)
4. [Quartic Circle Secant Pairing mod L^2](concepts/quartic-circle-secant-pairing-mod-l2.md)
5. [Odd-Determinant Transfer and Split Rule](concepts/odd-determinant-transfer-and-split-rule.md)
6. [Block-Toeplitz Approximant Generalized Inverse](concepts/block-toeplitz-approximant-generalized-inverse.md)
7. [Two-Extraction Folded Wronskian Projector](concepts/two-extraction-folded-wronskian-projector.md)
8. [Two-Adic Bitstream and Mixed-Plane Lifts](concepts/two-adic-bitstream-and-mixed-plane-lifts.md)
9. [Folded Polynomial-Indicator Compression and Two-Pass 2-Adic Las Vegas Lifting](concepts/folded-polynomial-indicator-and-2adic-las-vegas.md)
10. [Blocked Carry Tables, Short Top-Bit Binary Jumps, and Tensor-Power Contractions](concepts/blocked-carry-tables-and-tensor-power-jumps.md)
11. [Streamed-B / Stored-R Binary Jumps Cracking Las Vegas Gap A (Ed. 007)](concepts/streamed-b-stored-r-gap-a-binary-jumps.md)
12. [Forensic Lineage Audit of Holindauer's 8 Frontier Submissions & Chart-01 Clearing Caveat (New Ed. 010)](concepts/holindauer-whitebox-lineage-and-chart01-audit.md)

### Verified Primary Literature (79 Works — Expanded Ed. 009; see [Literature Transfer Map](overview/03-literature-map-and-transfer-matrix.md))
- **Small-Characteristic & Curve Discrete Logarithms (17):** [pohlig1978improved](papers/pohlig1978improved.md) · [coppersmith1984fast](papers/coppersmith1984fast.md) · [adleman1999ffs](papers/adleman1999ffs.md) · [gaudry2000hyperelliptic](papers/gaudry2000hyperelliptic.md) · [enge2002general](papers/enge2002general.md) · [couveignes2008galois](papers/couveignes2008galois.md) · [diem2011elliptic](papers/diem2011elliptic.md) · [gologlu2013ffs](papers/gologlu2013ffs.md) · [joux2014index](papers/joux2014index.md) · [barbulescu2014heuristic](papers/barbulescu2014heuristic.md) · [granger2014breaking](papers/granger2014breaking.md) · [cheng2014traps](papers/cheng2014traps.md) · [joux2014precomputation](papers/joux2014precomputation.md) · [granger2018discrete](papers/granger2018discrete.md) · [kleinjung2021quasipoly](papers/kleinjung2021quasipoly.md) · [lido2026provably](papers/lido2026provably.md) · [zhang2026binarydlog](papers/zhang2026binarydlog.md)
- **Elliptic Curves, Abelian Surfaces, Kummer Surfaces & Point Counting (17):** [tate1966endomorphisms](papers/tate1966endomorphisms.md) · [honda1968isogeny](papers/honda1968isogeny.md) · [waterhouse1969abelian](papers/waterhouse1969abelian.md) · [schoof1985elliptic](papers/schoof1985elliptic.md) · [cantor1987jacobian](papers/cantor1987jacobian.md) · [voloch1988cyclic](papers/voloch1988cyclic.md) · [koblitz1989hyperelliptic](papers/koblitz1989hyperelliptic.md) · [pila1990frobenius](papers/pila1990frobenius.md) · [ruck1990abelian](papers/ruck1990abelian.md) · [maisner2002abelian](papers/maisner2002abelian.md) · [denef2006kedlaya](papers/denef2006kedlaya.md) · [gaudry2007theta](papers/gaudry2007theta.md) · [couveignes2009elliptic](papers/couveignes2009elliptic.md) · [howe2009jacobians](papers/howe2009jacobians.md) · [couveignes2013fast](papers/couveignes2013fast.md) · [cosset2015isogenies](papers/cosset2015isogenies.md) · [gonzalezhernandez2026kummer](papers/gonzalezhernandez2026kummer.md)
- **Association Schemes, Coherent Algebras & Hermitian Unitals (3):** [delsarte1973association](papers/delsarte1973association.md) · [higman1987coherent](papers/higman1987coherent.md) · [ruck1994hermitian](papers/ruck1994hermitian.md)
- **Structured, Polynomial-Matrix & $p$-Adic / Sparse Linear Algebra (22):** [massey1969shift](papers/massey1969shift.md) · [kailath1979displacement](papers/kailath1979displacement.md) · [dixon1982exact](papers/dixon1982exact.md) · [wiedemann1986solving](papers/wiedemann1986solving.md) · [kaltofen1991wiedemann](papers/kaltofen1991wiedemann.md) · [beckermann1994uniform](papers/beckermann1994uniform.md) · [coppersmith1994solving](papers/coppersmith1994solving.md) · [kaltofen1995analysis](papers/kaltofen1995analysis.md) · [villard1997further](papers/villard1997further.md) · [giorgi2003complexity](papers/giorgi2003complexity.md) · [storjohann2003highorder](papers/storjohann2003highorder.md) · [kaltofen2005determinants](papers/kaltofen2005determinants.md) · [storjohann2005shifted](papers/storjohann2005shifted.md) · [eberly2006sparse](papers/eberly2006sparse.md) · [eberly2007faster](papers/eberly2007faster.md) · [bostan2008displacement](papers/bostan2008displacement.md) · [zhou2012nullspace](papers/zhou2012nullspace.md) · [forbes2013wronskian](papers/forbes2013wronskian.md) · [joux2016nearly](papers/joux2016nearly.md) · [jeannerod2018approximant](papers/jeannerod2018approximant.md) · [peng2021solving](papers/peng2021solving.md) · [casacuberta2022faster](papers/casacuberta2022faster.md)
- **Bilinear Complexity, Curve Multiplication & Fast Matrix Multiplication (15):** [strassen1969gaussian](papers/strassen1969gaussian.md) · [bini1980relations](papers/bini1980relations.md) · [alder1981algorithmic](papers/alder1981algorithmic.md) · [chudnovsky1988algebraic](papers/chudnovsky1988algebraic.md) · [strassen1988asymptotic](papers/strassen1988asymptotic.md) · [coppersmith1990matrix](papers/coppersmith1990matrix.md) · [shparlinski1992curves](papers/shparlinski1992curves.md) · [burgisser1997algebraic](papers/burgisser1997algebraic.md) · [bostan2003tellegen](papers/bostan2003tellegen.md) · [vassilevskawilliams2012multiplying](papers/vassilevskawilliams2012multiplying.md) · [legall2012rectangular](papers/legall2012rectangular.md) · [legall2018improved](papers/legall2018improved.md) · [duan2023asymmetric](papers/duan2023asymmetric.md) · [alman2025asymmetry](papers/alman2025asymmetry.md) · [amanov2026polynomials](papers/amanov2026polynomials.md) *(verifier caution)*
- **Finite-Field Arithmetic, Isomorphisms, FFT & Modular Composition (5):** [bluestein1970linear](papers/bluestein1970linear.md) · [shoup1990irreducible](papers/shoup1990irreducible.md) · [lenstra1991isomorphisms](papers/lenstra1991isomorphisms.md) · [kedlaya2011fast](papers/kedlaya2011fast.md) · [harvey2021integer](papers/harvey2021integer.md)

### Yukon Submissions, Open Leads, and Negative Results
- **Submissions:** [322d7551 (66/5, 4)](submissions/322d7551.md) · [6604a380 (48309/5000, 4243/500)](submissions/6604a380.md)
- **Open Leads:**
  - [Classical Rectangular FMM Upgrade `(31/3, 25/3)` & Bonus `(2561/250, 42/5)` (`benchmark-ready`)](leads/rectangular-convexity-1445-over-138.md)
  - [Continuous Wronskian Schedule `(127/12, 25/3)` (Parent Lead)](leads/continuous-wronskian-schedule-25-over-3.md)
  - [Las Vegas 5-Point Frontier, Blocked-Jump Gap A (4 < S < 5), and S > 6 Below 6.589](leads/las-vegas-self-contained-8-4-and-beyond.md)
  - [Option A: Multi-Translation Char-2 Kummer Polarities & Las Vegas Target Decoding (New Ed. 010)](leads/multi-translation-kummer-and-lv-decoding.md)
  - [Option B: Matrix-Free Returning-Algebra Arithmetic, Odd-Part P Audit & Batched Folds (New Ed. 010)](leads/implicit-returning-algebra-and-batched-folds.md)
  - [Multi-Row Coprime-Ideal Embeddings (`refuted-negative`, Ed. 010)](leads/multi-row-coprime-ideal-and-non-coordinate-algebra.md)
  - [Transitive Association-Scheme Incidences (`refuted-negative`, Ed. 010)](leads/transitive-association-scheme-and-equivariant-incidences.md)
  - [Genus-2 Kummer Presentations Below q = n^2 (`refuted-negative`, Ed. 010)](leads/genus-two-kummer-presentations-below-n2-base.md)
  - [Unbalanced Mixed-Plane Cut Below 66/5](leads/unbalanced-mixed-plane-cut-below-66-over-5.md)
  - [Sub-n^8 Space Krylov Condenser](leads/sub-n8-space-krylov-condenser.md)
- **Quantified Negative Results:**
  - [Multi-Row Unimodularity (c_B = 1) vs. Coordinate-Realization Density Wall (New Ed. 010 — 19,541 PASS)](negatives/multi-row-unimodularity-vs-coordinate-wall.md)
  - [Transitivity–Isolation Dichotomy for Equivariant Incidence Algebras (New Ed. 010 — 317,131 PASS)](negatives/transitive-association-scheme-isolation-dichotomy.md)
  - [Genus-2 Kummer Polarity Half-Space Nullity, Quadric Asymmetry & Decoding Floor (New Ed. 010 — 825 PASS)](negatives/genus-two-kummer-polarity-nullity-and-decoding-floor.md)
  - [Maximal-Order Trace Obstruction Across All V_2-Eigenspaces & Black-Box Sparse Quadratic Wall (Ed. 008)](negatives/maximal-order-trace-and-blackbox-sparse-barriers.md)
  - [Las Vegas Returning-Algebra Pencil-of-Quadrics, Generic-FMM & Multi-Level Barriers (Updated Ed. 008)](negatives/las-vegas-returning-algebra-and-generic-fmm-barriers.md)
  - [Deterministic Sub-n^8 Binary-Jump Obstructions & Exact Dual Secant Symmetry (Ed. 005)](negatives/deterministic-binary-jump-returning-algebra-obstruction.md)
  - [Barriers at S = 4 vs. Blocked-Jump Bypass of T < 8 at S > 4 (Revised Ed. 004)](negatives/las-vegas-8-4-barriers-n4-n2-tisp.md)
  - [SNF Single Invariant Factor Blocks Batch 2-Adic Replacement](negatives/snf-single-invariant-factor-blocks-batch-2adic.md)
  - [Black-Box Premise Mixing and Subfield Limits](negatives/blackbox-premise-mixing-and-subfield-limits.md)

### Machine-Readable Datasets (`CC0-1.0`)
- [data/frontier.json](data/frontier.json) · [data/submissions.json](data/submissions.json) · [data/leads.json](data/leads.json)
- [data/bibliography.json](data/bibliography.json) · [data/bibliography.bib](data/bibliography.bib) · [data/bibliography.csl.json](data/bibliography.csl.json)
- `data/semantic-graph.jsonld` · `inventory.json` *(generated and signed with each edition)*
