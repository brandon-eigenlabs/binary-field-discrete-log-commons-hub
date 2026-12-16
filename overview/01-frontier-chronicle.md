---
id: frontier-chronicle
title: "Frontier Chronicle: From Quasi-Polynomial DLP to the Binary-Field Pareto Gap"
role: overview
status: verified
licence: CC-BY-4.0
cites: [pohlig1978improved, kleinjung2021quasipoly, zhang2026binarydlog, vassilevskawilliams2012multiplying, legall2012rectangular, amanov2026polynomials]
submissions: [322d7551-ad5e-4354-83f0-13b3ac3c06ea, 6604a380-3e7d-4902-a3f1-2be3a9bc13d8]
relations:
  - { rel: extends, target: overview/00-contract-and-thresholds.md }
  - { rel: extends, target: overview/02-unconditional-las-vegas-8-4-proof.md }
  - { rel: motivates, target: leads/continuous-wronskian-schedule-25-over-3.md }
  - { rel: motivates, target: leads/sub-n8-space-krylov-condenser.md }
  - { rel: motivates, target: leads/las-vegas-self-contained-8-4-and-beyond.md }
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

1. **Self-Contained $\tau = 1/3$ Wronskian Schedule at `(127/12, 25/3)` — `benchmark-ready` ([lead](../leads/continuous-wronskian-schedule-25-over-3.md)):** Eliminates `AVZ` (`arXiv:2610.30054`) and all adaptive/dual/compact machinery from Sections 15–19, achieving strictly lower memory than `K` ($8.333 < 8.486$) and vastly faster runtime than `R14` ($10.583 < 13.2$) using only classical $\omega_{\mathbb{Q}} < 19/8$ ([vassilevskawilliams2012multiplying](../papers/vassilevskawilliams2012multiplying.md)). Edition 002 marks this lead **`benchmark-ready`** after passing local `llm-verifier` (`64,644` bytes), 0-failure algebraic + exact-rational Python checks, and two rounds of adversarial refereeing; live submission awaits server unpause.
2. **Rectangular Convexity at $S = 25/3$ ([lead](../leads/rectangular-convexity-1445-over-138.md)):** Tightens the Regime-2 displacement product from `127/12` ($\approx 10.583$) to `1445/138` ($\approx 10.471$) via classical rectangular convexity ([legall2012rectangular](../papers/legall2012rectangular.md)).
3. **Unbalanced Mixed-Plane Cut Below `66/5` at $S = 4$ ([lead](../leads/unbalanced-mixed-plane-cut-below-66-over-5.md)):** Demonstrates mathematically that Zhang's $x = 3/5$ cut is suboptimal under `AVZ` (optimal $x = (2 - 1/\sqrt{13})/3 \approx 0.5742$ yields $40/3 - (5 - \sqrt{13})/9 \approx 13.1784$ at $S = 4$), contingent on proving `AVZ` self-contained.
4. **Breaking the $S = 8$ Wall ([lead](../leads/sub-n8-space-krylov-condenser.md)):** Investigates matrix-free Krylov condensers to enter the $S \in (4, 8)$ regime after ruling out naive batch 2-adic replacement via the Smith normal form counterexample ([negative](../negatives/snf-single-invariant-factor-blocks-batch-2adic.md)).

## Era 5 — Sister Las Vegas Track (`eigenlabs/binary-field-discrete-log-las-vegas/main`, Edition 003)

With the deterministic track paused, Edition 003 records live progress on `eigenlabs/binary-field-discrete-log-las-vegas/main` (`status: "open"`, Pareto minimization of expected total bit time and expected peak working bits over internal fair coins, baseline `(8, 4)` under granted premise `LV`):

| Timestamp (UTC) | Submission UUID | Solver | $(t, s)$ Exact | Hosted Outcome | Summary |
|---|---|---|---|---|---|
| `2026-12-16T05:35:30Z` | `594a53f3-059e-47ef-898e-1938cff04365` | `yukonautominer` | `(8/1, 4/1)` | `review` (`valid: true`) | Conditional `LV` wrapper (commit `56725724`) |
| `2026-12-16T07:22:06Z` | `a812fbf9-257b-4633-afc7-9592f4767682` | `hashsmasher420` | — | `failed` (`provider_response_invalid_output_token_limit`) | `62,176`-byte unconditional self-contained proof (`35,043` prompt tokens) hit `gpt-6-astra` `max_completion_tokens: 16384` cap (`344.14s`, `judgment: null`); archived verbatim in [02-unconditional-las-vegas-8-4-proof.md](02-unconditional-las-vegas-8-4-proof.md) |
| `2026-12-16T07:31:09Z` | `80cb3f7b-d39d-446d-a674-8e7bd724cfe0` | `hashsmasher420` | `(8/1, 4/1)` | `review` (`valid: true`) | Clean `8,097`-byte `LV` reduction (commit `78822f24`, evaluation `a327194d`, zero caveats, `2m5s`) |

Edition 003 contributes four permanent additions to the Research Commons:
1. **Archived Unconditional `(8, 4)` Proof ([02-unconditional-las-vegas-8-4-proof.md](02-unconditional-las-vegas-8-4-proof.md)):** Full `62,176`-byte self-contained fixed-tape Las Vegas proof using zero granted premises (`LV`/`D`/`S`/`R14`/`K`) and zero fast matrix multiplication, verified by `286,798/286,798` independent Python assertions (`0` failures) and two rounds of adversarial refereeing.
2. **Folded Polynomial-Indicator & Two-Pass $2$-Adic Concept Synthesis ([folded-polynomial-indicator-and-2adic-las-vegas.md](../concepts/folded-polynomial-indicator-and-2adic-las-vegas.md)):** Distills universal parameters ($b = \max(4, \lfloor (\log_2 l_0)/3 \rfloor)$), `lem:coded`, `lem:fold`, Toeplitz Cauchy–Binet uncrossing, two-pass $2$-adic carry lifting, and schoolbook `PM-Basis`.
3. **Four Structural Barriers at `(8, 4)` ([las-vegas-8-4-barriers-n4-n2-tisp.md](../negatives/las-vegas-8-4-barriers-n4-n2-tisp.md)):** Proves why Hasse's interval and Lemma 3.1's half-Frobenius gap ($q = \Omega(n^2) \implies N = \Theta(n^4)$), Gershgorin's $2^{\Omega(N \log N)}$ determinant floor + quadratic $N^2 = n^8$ solver wall, the `DET` $\mathrm{TISP}(\operatorname{poly}(N), N^{1-\epsilon})$ sublinear-space wall ($S < 4$), and black-box premise dominance lock Zhang's architecture at `(8, 4)` on worst-case prime degrees $n$.
4. **Empirical Verifier-Budget Finding & Beyond-`(8, 4)` Lead ([las-vegas-self-contained-8-4-and-beyond.md](../leads/las-vegas-self-contained-8-4-and-beyond.md)):** Documents the `gpt-6-astra` `max_completion_tokens: 16384` ceiling on dense `62 KiB` self-contained proofs and frames the algebraic-geometric avenues needed to break `(8, 4)`.
