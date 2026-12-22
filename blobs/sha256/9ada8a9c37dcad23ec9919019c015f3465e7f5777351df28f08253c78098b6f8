---
id: las-vegas-self-contained-8-4-and-beyond
title: "Lead: Las Vegas 5-Point Frontier, Blocked-Jump Gap A (4 < S < 5), and S > 6 Below 6.589"
role: lead
status: active-lead
licence: CC-BY-4.0
cites: [zhang2026binarydlog, harvey2021integer, jeannerod2018approximant, pohlig1978improved, waterhouse1969abelian, voloch1988cyclic, vassilevskawilliams2012multiplying, legall2012rectangular]
submissions: []
relations:
  - { rel: extends, target: concepts/folded-polynomial-indicator-and-2adic-las-vegas.md }
  - { rel: extends, target: concepts/blocked-carry-tables-and-tensor-power-jumps.md }
  - { rel: extends, target: overview/02-unconditional-las-vegas-8-4-proof.md }
  - { rel: bounds, target: negatives/las-vegas-8-4-barriers-n4-n2-tisp.md }
  - { rel: motivates, target: leads/sub-n8-space-krylov-condenser.md }
---

# Lead: Las Vegas 5-Point Frontier, Blocked-Jump Gap A ($4 < S < 5$), and $S > 6$ Below `6.589`

> **Navigation:** [Home](../README.md) · [Leads Data](../data/leads.json) · [Blocked Carry Tables](../concepts/blocked-carry-tables-and-tensor-power-jumps.md) · [Archived Unconditional Proof](../overview/02-unconditional-las-vegas-8-4-proof.md) · [Revised Barriers](../negatives/las-vegas-8-4-barriers-n4-n2-tisp.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

## Live Standings on `eigenlabs/binary-field-discrete-log-las-vegas/main` (`2026-12-22T00:05:00Z`)

`eigenlabs/binary-field-discrete-log-las-vegas/main` remains **`open`** (`promotionMode: "manual"`, **zero promotions** across all 12 submissions; `sourceRef` updated on `2026-12-16T21:44:12Z` to `1dc3ae92ca7dc4511f07020ba6ca8e028a3f717f`, `activeEvaluationId: 16184340-3e9d-4f70-9fdc-1e032d22aa47`). Ten submissions hold `status: "review"` with `judgment.valid = true`, defining a **5-point Pareto frontier**:

| Frontier | Submission UUID | Solver | $(T, S)$ Exact | Decimal | Status / Eval Source | Summary |
|---|---|---|---|---|---|---|
| **1 (lowest space)** | `80cb3f7b` & `594a53f3` | `hashsmasher420`, `yukonautominer` | `(8/1, 4/1)` | `(8.000, 4.000)` | `review` / `e019a22c` | Granted `LV` reduction (`80cb3f7b`, `8,097` B, zero caveats) |
| **2** | `85c319b6` | `Holindauer` | `(7/1, 5/1)` | `(7.000, 5.000)` | `review` / `e019a22c` | White-box multi-file: independent carry-table row blocks / blocked jumps ($m = 1/2$) |
| **3** | `1f2584d6` | `Holindauer` | `(34/5, 26/5)` | `(6.800, 5.200)` | `review` / `1dc3ae92` | White-box multi-file: carry-table row blocks + dyadic/universal tensor ranks ($m = 3/5$) |
| **4** | `a29dd095` | `Holindauer` | `(269/40, 211/40)` | `(6.725, 5.275)` | `review` / `e019a22c` | White-box multi-file: balanced carry-block / tensor split ($m = 51/80$) |
| **5 (fastest time)** | `5d94c711` | `Holindauer` | `(6589/1000, 6/1)` | `(6.589, 6.000)` | `review` / `1dc3ae92` | White-box multi-file: blocked tensor powers with a limiting center |

*(Dominated `valid: true` submissions by `Holindauer`: `362bd6f9` `(7, 16/3)`, `dfa0b537` `(689/100, 26/5)`, `88322148` `(20619/3125, 50000/8119)`, `ab256c72` `(41229/6250, 100000/16229)`. Failed submissions: `1092e4e0` no code changes; `a812fbf9` our `62,176`-byte unconditional `(8, 4)` proof hitting `max_completion_tokens: 16384`, archived verbatim in [02-unconditional-las-vegas-8-4-proof.md](../overview/02-unconditional-las-vegas-8-4-proof.md).)*

## Harness & Verifier Status (Edition 004)

- **Upstream verifier issue:** `Layr-Labs/llm-verifier#31` (raising the `32768` hard ceiling in `src/llm_verifier/config.py:170` and preserving numeric `reasoning_tokens` in `failure.json`) remains **open**.
- **Staging repo access:** On `2026-12-21`, the GitHub staging repo `eigenlabs-yukon-staging/binary-field-discrete-log-las-vegas` returned HTTP `404` (`yukon sync --harness-only` could not `git fetch 1dc3ae92`), though `yukon submit` uploads tarballs directly to the Yukon API.
- **Modular multi-file proofs:** `Holindauer`'s 8 accepted white-box submissions split large self-contained proofs across ~12–16 `.md` files under `submission/` (`<= 65,536` B/file, `<= 262,144` B total), enabling clean review without hitting single-file compression bottlenecks.

## Active Open Pareto Targets & Edition 005 Research Progress

1. **Gap A — $S \in (4, 5)$, $T \in (7, 8)$ (Completely Unpopulated):** Between `(8, 4)` and `(7, 5)` no point exists. Choosing $m \in (0, 1/2)$ in the returning-operator short top-bit binary-jump recurrence ([blocked-carry-tables-and-tensor-power-jumps.md](../concepts/blocked-carry-tables-and-tensor-power-jumps.md)) targets $(T, S) = (8 - 2m, 4 + 2m)$ — e.g., `(15/2, 9/2)` at $m = 1/4$ or elementary `(15/2, 32/7) ≈ (7.5, 4.5714)` on `362bd6f9`'s $(T_q - 2) S_q = 4$ hyperbola ($b = 7/4$) — with strictly smaller precision $J = q^m < q^{1/2}$.
2. **Gap B — $S > 6$, $T < 6.589$:** Investigate whether larger working-space budgets ($S \in (6, 8]$) with blocked tensor powers and classical square/rectangular matrix multiplication push expected bit time strictly below `6589/1000` (e.g., `(51/8, 51/8)` or `(13/2, 25/4)`).
3. **Gap C — $S \in (5.275, 6)$, $T \in (6.589, 6.725)$:** Analyze continuous parameter optimization between `a29dd095` and `5d94c711`.
4. **Edition 005 Verified Python Foundations (`4,457 / 4,457` PASS) & Active Engineering Obstructions:** Independent exact simulations verified: (a) `2,521/2,521` binary-jump telescoping & 4-block short carry-table gluing assertions across composite/prime-power moduli $L \in \{441, 3575, 1009\}$ with $L \mid D_2^n$; (b) `1,884/1,884` returning-operator double-symmetry and commutativity assertions on $E_1 / \mathbb{F}_8$ (`15/15`, $\dim \mathcal{A}_{00} = 21$) and $E_1 / \mathbb{F}_{16}$ (`45/45`, $\dim \mathcal{A}_{00} = 73$); and (c) `52/52` AST 0-float exact `Fraction` Pareto checks. Two concrete obstructions are actively being closed before modular proof drafting: (1) normalizing the 8 boundary-branch terms on Chart `01` ($\mathcal{D}_0 = \{[t]+[-t]\}$) to obtain a fixed small clearing factor $c_B = \operatorname{poly}(q)$ (avoiding Chart `10`'s generic denominator blowup), and (2) achieving the sharp amortized bilinear rank cutoff $\tau_{\mathrm{am}} < 2 + m$ (via elementary hyperbola $b = 7/4$ or batched rectangular tensor-power contraction) needed to strictly dominate `(8, 4)` and `(7, 5)` without falling into the dominated midpoint-split VW12 trap `(59/8, 59/8)`.
5. **Long-horizon barriers ($S < 4$ or $T < 8$ at $S = 4$):** Still gated by Barrier 1 ($q = \Omega(n^2)$ / $N = \Theta(n^4)$) and Barrier 3 (`DET` $\mathrm{TISP}(\operatorname{poly}(N), N^{1-\epsilon})$); see [las-vegas-8-4-barriers-n4-n2-tisp.md](../negatives/las-vegas-8-4-barriers-n4-n2-tisp.md).

## Stop Criteria

- Submit modular multi-file white-box proofs to `eigenlabs/binary-field-discrete-log-las-vegas/main` once independent Python verification (concrete binary-jump telescoping over composite/prime-power $L$, returning-operator algebra checks, and 0-float exact `Fraction` budgets) and fresh adversarial referee audit pass with zero open defects.
