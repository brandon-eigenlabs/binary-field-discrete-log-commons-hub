---
id: frontier-chronicle
title: "Frontier Chronicle: From Quasi-Polynomial DLP to the Binary-Field Pareto Gap"
role: overview
status: verified
licence: CC-BY-4.0
cites: [pohlig1978improved, couveignes2009elliptic, joux2014index, barbulescu2014heuristic, granger2018discrete, kleinjung2021quasipoly, zhang2026binarydlog, dixon1982exact, casacuberta2022faster, vassilevskawilliams2012multiplying, legall2012rectangular, alman2025asymmetry, amanov2026polynomials]
submissions: [322d7551-ad5e-4354-83f0-13b3ac3c06ea, 6604a380-3e7d-4902-a3f1-2be3a9bc13d8]
relations:
  - { rel: extends, target: overview/00-contract-and-thresholds.md }
  - { rel: extends, target: overview/02-unconditional-las-vegas-8-4-proof.md }
  - { rel: extends, target: concepts/blocked-carry-tables-and-tensor-power-jumps.md }
  - { rel: extends, target: concepts/streamed-b-stored-r-gap-a-binary-jumps.md }
  - { rel: motivates, target: leads/continuous-wronskian-schedule-25-over-3.md }
  - { rel: motivates, target: leads/rectangular-convexity-1445-over-138.md }
  - { rel: motivates, target: leads/sub-n8-space-krylov-condenser.md }
  - { rel: motivates, target: leads/las-vegas-self-contained-8-4-and-beyond.md }
  - { rel: refutes, target: negatives/deterministic-binary-jump-returning-algebra-obstruction.md }
  - { rel: refutes, target: negatives/las-vegas-returning-algebra-and-generic-fmm-barriers.md }
  - { rel: refutes, target: negatives/maximal-order-trace-and-blackbox-sparse-barriers.md }
  - { rel: motivates, target: leads/multi-row-coprime-ideal-and-non-coordinate-algebra.md }
  - { rel: motivates, target: leads/transitive-association-scheme-and-equivariant-incidences.md }
  - { rel: motivates, target: leads/genus-two-kummer-presentations-below-n2-base.md }
---

# Frontier Chronicle: From Quasi-Polynomial DLP to the Binary-Field Pareto Gap

> **Navigation:** [Home](../README.md) · [Contract & Thresholds](00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

## Era 1 — Pre-Polynomial Foundations (1978–2022)

1. **Smooth Reduction ([pohlig1978improved](../papers/pohlig1978improved.md)):** Pohlig and Hellman (1978) reduced discrete logarithms in any cyclic group to prime-power subgroups via digit extraction and Chinese Remainder Theorem (CRT) assembly. For binary fields $\mathbb{F}_{2^n}^\times$, this removes all small prime powers up to any polynomial cutoff $P_{\max} = \operatorname{poly}(n)$ in deterministic polynomial time and $O(n^2)$ working bits, leaving an unfactored large cofactor $L$.
2. **Elliptic Presentations & Quasi-Polynomial Time ([kleinjung2021quasipoly](../papers/kleinjung2021quasipoly.md)):** Building on Joux and Barbulescu–Gaudry–Joux–Thomé, Kleinjung and Wesolowski (arXiv 2019; J. AMS 2022) proved unconditionally that fixed-characteristic discrete logarithms run in expected quasi-polynomial time $(p^n)^{2 \log_2 n + O(1)}$ by embedding $\mathbb{F}_{q^d}$ via a Frobenius-translation fiber on an ordinary elliptic curve guaranteed by [waterhouse1969abelian](../papers/waterhouse1969abelian.md) and [voloch1988cyclic](../papers/voloch1988cyclic.md).

## Era 2 — Zhang's Deterministic Polynomial-Time Framework (December 2026)

In Preprint v1.3 ([zhang2026binarydlog](../papers/zhang2026binarydlog.md), commit `50ed6776ed8af0c3823a7fe0f94edb66f8f244a2`, awaiting peer review), Kaiyi Zhang introduced four successive deterministic fixed-tape algorithms for computing common-unit scaled logarithms modulo $L$ without factoring $L$:

1. **Dense Elimination `D` = $(14, 9)$ (Sections 2–7):** Solves $R = O(n^6)$ quartic plane-section equations over $C = \Theta(n^4)$ variables via batched composite-ring elimination, plus two-round trace interpolation ([two-round-trace-interpolation.md](../concepts/two-round-trace-interpolation.md)) and $\bmod L^2$ secant pairing ([quartic-circle-secant-pairing-mod-l2.md](../concepts/quartic-circle-secant-pairing-mod-l2.md)). Installed as the Yukon benchmark's starting baseline (`e0348b3c`).
2. **2-Adic Streaming `S` = $(14, 4)$ (Section 10):** Replaces dense storage with an odd-determinant square system $P \equiv I \pmod 2$ solved one bit at a time via carry propagation, cutting peak working space from $\widetilde{O}(n^9)$ to $\widetilde{O}(n^4)$ bits at unchanged $\widetilde{O}(n^{14})$ time.
3. **Selected-Row Mixed-Plane Lift `R14` = $(66/5, 4)$ (Section 14, Corollary 14.2):** Accelerates each streaming step on $O(q^2)$ selected planes to $Q^{13/10+o(1)}$ bit time using Teichmüller lifting, carry dynamic programming, and fast rectangular matrix multiplication from [amanov2026polynomials](../papers/amanov2026polynomials.md) (or $n^{40/3+o(1)}$ without FMM).
4. **Adaptive Kernel + Two-Extraction Wronskian Projector `K` = $(9.6618, 8.486)$ (Sections 15–21):** Combines the odd-determinant transfer $C_0$, block-Toeplitz shifted approximant generalized inverses ([jeannerod2018approximant](../papers/jeannerod2018approximant.md)), folded Wronskian rank condensers ([forbes2013wronskian](../papers/forbes2013wronskian.md)), adaptive grid selection, and `AVZ` rectangular matrix multiplication to push runtime below $n^{9.6618}$ at $\widetilde{O}(n^{8.486})$ working space.

## Era 3 — Yukon Dev Competition (`eigenlabs/binary-field-discrete-log/main`, Dec 16, 2026)

| Timestamp (UTC) | Submission | Solver | $(t, s)$ Exact | Status / Promotion | Key Milestone |
|---|---|---|---|---|---|
| `2026-12-16T02:23:59Z` | Baseline (`e0348b3c`) | `eigenlabs` | `(14/1, 9/1)` | `baseline` / `baseline` | Reference wrapper around `D` |
| `2026-12-16T03:17:04Z` | [`322d7551`](../submissions/322d7551.md) | `yukonautominer` | `(66/5, 4/1)` | `review` (`valid: true`) / `unpromoted` | Black-box `R14` wrapper; strictly dominates `D` and `S` |
| `2026-12-16T03:17:51Z` | [`6604a380`](../submissions/6604a380.md) | `yukonautominer` | `(48309/5000, 4243/500)` | `review` (`valid: true`) / `unpromoted` | Black-box `K` wrapper; best runtime, establishes 2-point frontier |

Both live submissions exhausted what is achievable via black-box wrappers around the granted premises (see [blackbox-premise-mixing-and-subfield-limits.md](../negatives/blackbox-premise-mixing-and-subfield-limits.md)), leaving **every point in the open rectangle $T \in (9.6618, 13.2)$, $S \in (4, 8.486)$** completely unpopulated.

> **Benchmark Status Update (`2026-12-16T05:02:39Z`):** Thirty-six seconds after the launch of the sister Las Vegas track `eigenlabs/binary-field-discrete-log-las-vegas/main` (`2026-12-16T05:02:03Z`, expected bit time & peak working bits over random coins, baseline score `8`), the deterministic benchmark `eigenlabs/binary-field-discrete-log/main` was set to `status: "paused"` (`hidden: true`) on the Yukon dev server. Official evaluated standings remain frozen at the three rows above pending unpause.

## Era 4 — Opening the White Box (Active Research Frontier)

Four concrete research directions define Edition 002+ progress:

1. **Self-Contained $\tau = 1/3$ Wronskian Schedule Upgraded to `(31/3, 25/3)` — `benchmark-ready` ([rectangular lead](../leads/rectangular-convexity-1445-over-138.md), [parent lead](../leads/continuous-wronskian-schedule-25-over-3.md)):** Edition 005 upgrades our staged deterministic candidate from `(127/12, 25/3)` to **`(31/3, 25/3)`** ($\approx (10.3333, 8.3333)$) in a single `65,421`-byte `submission/proof.md` with zero `AVZ` and zero granted black-box premises, by unifying Regime 1 around direct-mod-$D_0$ Lemma 7.3 (dropping Regime 1 from `21/2` to `61/6`) and slicing stacked displacement products $\mathbf{D}\mathbf{V}$ into $O(c^{1/6}/t_0)$ strips via one uniform classical rectangular FMM formula ($\omega_{\mathbb{Q}}(1, 5/6, 1) < 9/4$ from [legall2012rectangular](../papers/legall2012rectangular.md) Table 1 + [vassilevskawilliams2012multiplying](../papers/vassilevskawilliams2012multiplying.md)). Passed `llm-verifier check/intake/experiments`, `17,812/17,812` AST 0-float exact `Fraction` assertions, and independent adversarial refereeing (plus a verified bonus 2nd classical Pareto point `(2561/250, 42/5)` at $\sigma = 2/5$). Live submission awaits server unpause.
2. **Deterministic Sub-$n^8$ Binary-Jump Obstruction — `refuted-negative` ([negative](../negatives/deterministic-binary-jump-returning-algebra-obstruction.md)):** Edition 005 discovers and verifies exact dual secant symmetry $M_i W_U M_j^T = M_j W_U M_i^T$ (`max_diff = 0` on all 15 pairs on $E_1 / \mathbb{F}_{16}$, $\dim V_{++} = 73$) while proving **NO-GO** for deterministic sub-$n^8$ binary-jump lifting via four obstructions (including concrete accidental primes `ell = 19, 47` in $\ker(T_{0,0})\cap\ker(T_{0,1})\cap\ker(T_{0,2})$).
3. **Unbalanced Mixed-Plane Cut Below `66/5` at $S = 4$ ([lead](../leads/unbalanced-mixed-plane-cut-below-66-over-5.md)):** Demonstrates mathematically that Zhang's $x = 3/5$ cut is suboptimal under `AVZ` (optimal $x = (2 - 1/\sqrt{13})/3 \approx 0.5742$ yields $40/3 - (5 - \sqrt{13})/9 \approx 13.1784$ at $S = 4$), contingent on proving `AVZ` self-contained.
4. **Breaking the $S = 8$ Wall ([lead](../leads/sub-n8-space-krylov-condenser.md)):** Investigates algebraically new mechanisms to enter $S \in (4, 8)$ deterministically after ruling out both naive batch 2-adic replacement ([SNF negative](../negatives/snf-single-invariant-factor-blocks-batch-2adic.md)) and deterministic binary-jump lifting in $\mathcal{A}_U$ ([returning-algebra negative](../negatives/deterministic-binary-jump-returning-algebra-obstruction.md)).

## Era 5 — Sister Las Vegas Track (`eigenlabs/binary-field-discrete-log-las-vegas/main`, Editions 003–004)

With the deterministic track still paused (`status: "paused"`, `hidden: true`), live competition advanced rapidly on `eigenlabs/binary-field-discrete-log-las-vegas/main` (`status: "open"`, `promotionMode: "manual"`, **zero promotions** as of `2026-12-22T00:05:00Z`). On `2026-12-16T21:44:12Z`, the pinned harness updated from `e019a22c` to `sourceRef: 1dc3ae92ca7dc4511f07020ba6ca8e028a3f717f` (`activeEvaluationId: 16184340-3e9d-4f70-9fdc-1e032d22aa47`) following our verifier token-budget issue (upstream companion: `Layr-Labs/llm-verifier#31`, open).

### Current 5-Point Las Vegas Pareto Frontier (All `status: "review"`, `valid: true`, `promotionStatus: null`)

| Frontier | Timestamp (UTC) | Submission UUID | Solver | $(t, s)$ Exact | Eval Source | Mechanism |
|---|---|---|---|---|---|---|
| **1 (lowest space)** | `2026-12-16T07:31:09Z` | `80cb3f7b` (`hashsmasher420`) & `594a53f3` (`yukonautominer`) | `hashsmasher420`, `yukonautominer` | `(8/1, 4/1)` | `e019a22c` | Granted `LV` reduction (`80cb3f7b`, `8,097` B, zero caveats) |
| **2** | `2026-12-16T16:50:21Z` | `85c319b6-508f-4ceb-afad-22c623284c26` | `Holindauer` | `(7/1, 5/1)` | `e019a22c` | White-box multi-file: independent carry-table row blocks / blocked jumps ($m = 1/2$, $q^{7/2}$ time, $q^{5/2}$ space) |
| **3** | `2026-12-16T17:36:42Z` | `1f2584d6-884f-4aa0-a59a-83814be7e9fd` | `Holindauer` | `(34/5, 26/5)` | `1dc3ae92` | White-box multi-file: blocked carry table + dyadic/universal tensor ranks ($m = 3/5$, `(6.8, 5.2)`) |
| **4** | `2026-12-16T16:58:53Z` | `a29dd095-35a2-43cd-92e8-d6a7b49256c5` | `Holindauer` | `(269/40, 211/40)` | `e019a22c` | White-box multi-file: balanced carry-block / tensor split ($m = 51/80$, `(6.725, 5.275)`) |
| **5 (fastest time)** | `2026-12-16T17:07:20Z` | `5d94c711-45ba-464f-82cb-243252f3b2b0` | `Holindauer` | `(6589/1000, 6/1)` | `1dc3ae92` | White-box multi-file: blocked tensor powers with a limiting center (`(6.589, 6)`) |

- **Dominated `valid: true` Las Vegas submissions (`Holindauer`):** `362bd6f9` `(7, 16/3)` (dominated by `85c319b6`), `dfa0b537` `(689/100, 26/5)` (dominated by `1f2584d6`), `88322148` `(20619/3125, 50000/8119)` and `ab256c72` `(41229/6250, 100000/16229)` (both dominated by `5d94c711`).
- **Failed Las Vegas submissions:** `1092e4e0` (`yukonautominer`, no code changes); `a812fbf9-257b-4633-afc7-9592f4767682` (`hashsmasher420`, our `62,176`-byte unconditional `(8, 4)` proof that hit `gpt-6-astra` `max_completion_tokens: 16384` at `35,043` prompt tokens, `judgment: null`; archived verbatim in [02-unconditional-las-vegas-8-4-proof.md](02-unconditional-las-vegas-8-4-proof.md)).

### Editions 003–007 Synthesis Additions
1. **Archived Unconditional `(8, 4)` Proof ([02-unconditional-las-vegas-8-4-proof.md](02-unconditional-las-vegas-8-4-proof.md)):** Full `62,176`-byte self-contained fixed-tape Las Vegas proof (zero granted premises, zero FMM, `286,798/286,798` Python assertions PASS, 2 adversarial referee rounds PASS).
2. **Folded Polynomial-Indicator & Two-Pass $2$-Adic Concept ([folded-polynomial-indicator-and-2adic-las-vegas.md](../concepts/folded-polynomial-indicator-and-2adic-las-vegas.md)):** Universal parameters, `lem:coded`, `lem:fold`, Toeplitz Cauchy–Binet, two-pass $2$-adic lifting, and schoolbook `PM-Basis`.
3. **Blocked Carry Tables & Tensor-Power Jumps ([blocked-carry-tables-and-tensor-power-jumps.md](../concepts/blocked-carry-tables-and-tensor-power-jumps.md)):** Synthesizes the returning-operator algebra $\mathcal{S}$, short top-bit binary-jump recurrence $r_{t+1} = d \widetilde{w}_t - Q r_t$, $T + S = 12$ row-block tradeoff, and tensor-power contractions powering `Holindauer`'s `(7, 5)` to `(6.589, 6)` frontier.
4. **Streamed-$B$ / Stored-$R$ Gap A Breakthrough ([streamed-b-stored-r-gap-a-binary-jumps.md](../concepts/streamed-b-stored-r-gap-a-binary-jumps.md), New Ed. 007):** Flips $(J, K) = (q^{2-m}, q^m)$ ($M = 1$) to crack Obstruction 2 for Gap A at **`(31/4, 62/13) ≈ (7.750, 4.769)`**, `(31/4, 24/5)`, and `(249/32, 19/4)` using ONLY classical square VW12 ($\tau = 27/8$, zero tensor powers, zero LG12), fully audited bit-for-bit (`20,795/20,795` PASS in `0.262s`) over genuine Fermat ring $M_0 = 2^{64} + 1$ with 6-prime CRT and composite non-squarefree $L \in \{441, 3575\}$.
5. **Revised Barriers Record ([las-vegas-8-4-barriers-n4-n2-tisp.md](../negatives/las-vegas-8-4-barriers-n4-n2-tisp.md)):** Scopes Barrier 2 ($T = 8$ wall) strictly to single-step $S = 4$ streaming after `Holindauer`'s $S \in [5, 6]$ bypass, while confirming Barriers 1 ($q = \Omega(n^2)$), 3 ($S < 4$), and 4 (black-box dominance) remain unbroken.
6. **Returning-Algebra Pencil-of-Quadrics, Generic-FMM & Multi-Level Barriers ([las-vegas-returning-algebra-and-generic-fmm-barriers.md](../negatives/las-vegas-returning-algebra-and-generic-fmm-barriers.md), Expanded Ed. 007):** Synthesizes `41,119/41,119` verified assertions proving $\mathcal{S} \cong \mathbb{Q} \times K_{72}$ is irreducible on $E_1/\mathbb{F}_{16}$ (`|G| = 12, 20`) and exhausting all `17` quadrics in the pencil of $\jmath(X) \subset \mathbb{P}^3(\mathbb{F}_{16})$ (`0/365` smooth rows across all 5 non-split quadrics, `0/81` on `Y_{++}`, `0/72` on `Y_{+-}`, `0` on cones, shifted $D_4$, 2-isogeny, and twist swap), alongside generic $k$-block FMM (Strassen 1988 barrier) and multi-level $L \ge 2$ Pass-1 collapse.
7. **Active Frontier Gaps ([las-vegas-self-contained-8-4-and-beyond.md](../leads/las-vegas-self-contained-8-4-and-beyond.md)):** Gap A `(31/4, 62/13)` is ready modulo a non-pencil / non-single-row realization of Obstruction 1; Gap B ($S > 6, T < 6.589$) and Gap C remain open.

### Edition 008 — Maximal-Order Trace & Black-Box Sparse Barriers, +20-Paper Bibliography Expansion, and 3-Pillar Post-Pencil Roadmap (`2026-12-22T08:15:00Z`)
1. **Definitive Single-Row & Black-Box Refutation ([maximal-order-trace-and-blackbox-sparse-barriers.md](../negatives/maximal-order-trace-and-blackbox-sparse-barriers.md)):** Proves the Order-Independent Maximal-Order Trace Theorem (`172/172` new AST 0-float assertions PASS in `test9`; `41291` cumulative), ruling out all 4 $V_2$-eigenspaces of $U$ (`0/257`, including irreducible $K_{64}$ on `U_(-1,-1)`), direct $Y_{++}$ (`0/81`, including true $\mathrm{cov}_1$ branch orbits `(b+, b+)` and `(b+, b-)` and `(\infty, \infty)` rank drop mod `184409`), and all $\Omega(N^2)$ black-box sparse solvers ([dixon1982exact](../papers/dixon1982exact.md) through [casacuberta2022faster](../papers/casacuberta2022faster.md) at `T = 8.8524`).
2. **Primary Literature Bibliography Expanded (`11 -> 31` Verified Peer-Reviewed Papers):** Added 20 verified primary papers spanning small-characteristic DLP ([couveignes2009elliptic](../papers/couveignes2009elliptic.md), [joux2014index](../papers/joux2014index.md), [barbulescu2014heuristic](../papers/barbulescu2014heuristic.md), [granger2018discrete](../papers/granger2018discrete.md)), sparse/p-adic linear algebra ([dixon1982exact](../papers/dixon1982exact.md), [wiedemann1986solving](../papers/wiedemann1986solving.md), [coppersmith1994solving](../papers/coppersmith1994solving.md), [kaltofen1995analysis](../papers/kaltofen1995analysis.md), [villard1997further](../papers/villard1997further.md), [storjohann2005shifted](../papers/storjohann2005shifted.md), [eberly2006sparse](../papers/eberly2006sparse.md), [eberly2007faster](../papers/eberly2007faster.md), [peng2021solving](../papers/peng2021solving.md), [casacuberta2022faster](../papers/casacuberta2022faster.md)), bilinear complexity & FMM ([bini1980relations](../papers/bini1980relations.md), [alder1981algorithmic](../papers/alder1981algorithmic.md), [strassen1988asymptotic](../papers/strassen1988asymptotic.md), [legall2018improved](../papers/legall2018improved.md), [alman2025asymmetry](../papers/alman2025asymmetry.md)), and fast polynomial composition ([kedlaya2011fast](../papers/kedlaya2011fast.md)).
3. **Three New Post-Pencil Las Vegas Research Directions:** [Multi-Row Coprime-Ideal Embeddings](../leads/multi-row-coprime-ideal-and-non-coordinate-algebra.md) (`test9` verified 2-row `[L_{x_*} | L_1]` kills `655273, 2939, 184409` and 3-row matches `ALL_73_rows`), [Transitive Association-Scheme Incidences](../leads/transitive-association-scheme-and-equivariant-incidences.md) ($c_B = 1$ by construction), and [Genus-2 Kummer Presentations Below $q = n^2$](../leads/genus-two-kummer-presentations-below-n2-base.md) (breaking Barrier 1).
