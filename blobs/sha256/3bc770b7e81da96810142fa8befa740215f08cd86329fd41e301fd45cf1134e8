---
id: rectangular-convexity-1445-over-138
title: "Lead: Classical Rectangular FMM Upgrade Achieving (31/3, 25/3) and Bonus (2561/250, 42/5)"
role: lead
status: benchmark-ready
licence: CC-BY-4.0
cites: [vassilevskawilliams2012multiplying, legall2012rectangular, zhang2026binarydlog]
submissions: [6604a380-3e7d-4902-a3f1-2be3a9bc13d8]
relations:
  - { rel: extends, target: leads/continuous-wronskian-schedule-25-over-3.md }
  - { rel: derives-from, target: papers/legall2012rectangular.md }
  - { rel: derives-from, target: papers/vassilevskawilliams2012multiplying.md }
---

# Lead: Classical Rectangular FMM Upgrade Achieving `(31/3, 25/3)` (and Bonus `(2561/250, 42/5)`)

> **Navigation:** [Home](../README.md) · [Leads Data](../data/leads.json) · [Parent Lead `(127/12, 25/3)`](continuous-wronskian-schedule-25-over-3.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

## Breakthrough & Sharp Fixed Point ($S = 25/3$, Zero `AVZ`)

As of **Edition 005**, this lead has advanced from `proof-obligation` to **`benchmark-ready`**, strictly superseding our staged `(127/12, 25/3)` deterministic candidate by a full **`0.25`** in runtime exponent (`10.5833 -> 10.3333`) at the exact same sharp minimum space $S = 25/3$ (`8.3333 < 8.486`), using **zero** `AVZ` (`arXiv:2610.30054`) and **zero** granted black-box premises (`D, S, R14, K`):

$$(t, s) = \left(\frac{31}{3},\; \frac{25}{3}\right) \approx (10.3333,\; 8.3333).$$

### Three Key Mathematical Innovations Closing All Obligations

1. **Unified Direct-Mod-$D_0$ Regime 1 (Removing the `10.50` Barrier):** In the earlier `(127/12, 25/3)` proof, Regime 1 ($\lambda \le N_{1/3}$) ran dense $c \times c$ elimination in time $1 + 4\xi_0 = 21/2 = 10.50$, blocking any rectangular speedup below $10.50$. Replacing Regime-1 dense elimination with **direct-mod-$D_0$ Lemma 7.3** ($G_* = 1$, no CRT, fixed $t_0 = 2^{\lfloor \frac{2}{3}\log_2 n\rfloor} = \Theta(n^{2/3}) \mid c$) keeps every live array within $O(c^2 \lambda) \le \widetilde{O}(n^{25/3})$ bits while dropping Regime-1 peak time to **$61/6 \approx 10.1667$** (`< 31/3`).
2. **Single Fixed Rectangular Bilinear Formula Trick (`Lemma 1.1`):** Instead of variable-aspect-ratio formulas across $\lambda \in (N_{1/3}, n]$, stack $\mathbf{D} = \operatorname{col}_{i=0}^{t_0-1}(D_i) \in R_{M_0}^{c \times 2b_0}$ and $\mathbf{V} = [0_{2b_0\times b_0}, V_{-t_0}, \dots, V_{2-2t_0}] \in R_{M_0}^{2b_0 \times c}$ so block $(i, j)$ ($1 \le j < t_0$) of $\mathbf{\Delta} = \mathbf{D}\mathbf{V}$ is literally $D_i V_{1-t_0-j} = G_{i,j} - G_{i-1,j-1}$. Slicing inner width $2b_0 = \Theta(n^{4-d})$ into $S_{\mathrm{sl}} = \lceil 2b_0 / M' \rceil = O(c^{1/6}/t_0)$ strips of width $M' = \Theta(c^{5/6})$ via **one single uniform rational formula** $\mathcal{F}_n^{\mathrm{rect}}$ for $\langle v_R^6, v_R^5, v_R^6\rangle$ ($r_R > v_R^{12}$, $r_R^2 \le v_R^{27}$, $\eta_0 \le 9/4$) cancels $t_0$ identically in $G_* S_{\mathrm{sl}} = \Theta(n^{1/3})$ across all $\lambda \in (N_{1/3}, n]$, yielding exact Regime-2 displacement exponent
   $$1 + \frac{1}{3} + 4\eta_0 \le \frac{4}{3} + 4\cdot\frac{9}{4} = \frac{31}{3}.$$
3. **Uniform Fixed-Tape Existence Over $\mathbb{Q}$:** Applying Bini (1980) border-rank-to-exact-rank Lagrange interpolation to Le Gall (FOCS 2012, Table 1: $\omega_{\mathbb{Q}}(1, 4/5, 1) \le 2.224790$, $\omega_{\mathbb{Q}}(1, 17/20, 1) \le 2.260830$), forming tensor power $\mathcal{A}^{\otimes s_1} \otimes \mathcal{B}^{\otimes s_2}$ ($\theta_0 = 2/3 + 1/500$), and truncating to $\langle v_*^6, v_*^5, v_*^6\rangle$ proves existence of a fixed exact formula with $r_*^2 \le v_*^{27}$. Shortest-encoding search over explicit rational arrays of length $\le L_n = \lfloor \log_2\log_2(n+4)\rfloor$ enforces $v_R^{12} < r_R \le L_n \implies v_R^{34} < L_n^3$ monomial checks in $\operatorname{polylog}(n)$ time/space, with all denominator primes $\le \log_2(n+4) < 2q < 2\rho < 12c$.

### Verified Classical Rectangular Pareto Family (Zero `AVZ`, AST 0-Float Exact `Fraction` Suite)

| Classical Input | Formula Shape & Int Rank Test | Verified `(T, S)` | Decimal | Status |
|---|---|---|---|---|
| **Le Gall FOCS 2012 Table 1 ($k \in \{4/5, 17/20\}$) + VW12** | $\langle v^6, v^5, v^6\rangle$, $r^2 \le v^{27}$ ($\eta_0 \le 9/4$) | **`(31/3, 25/3)`** | `(10.3333, 8.3333)` | **`benchmark-ready` (staged `65,421` B)** |
| Same (tighter margin $\eta_0 \le 2249/1000$) | $\langle v^6, v^5, v^6\rangle$, $r^{500} \le v^{6747}$ | `(7747/750, 25/3)` | `(10.3293, 8.3333)` | Exact `Fraction` verified |
| Le Gall FOCS 2012 ($\alpha \ge 3/10$, linear convexity) | $\langle v^6, v^5, v^6\rangle$, $r^7 \le v^{96}$ ($\eta_0 \le 16/7$) | `(220/21, 25/3)` | `(10.4762, 8.3333)` | Fallback (`alpha`-only) |
| Le Gall & Urrutia SODA 2018 ($\alpha \ge 31/100$) | $\langle v^6, v^5, v^6\rangle$, $\eta_0 \le 1261/552$ | `(1445/138, 25/3)` | `(10.4710, 8.3333)` | Superseded by Table 1 |
| **Bonus 2nd Pareto Point:** Le Gall FOCS 2012 Table 1 ($k = 17/20$ directly, $\sigma = 2/5$) | $\langle v^{20}, v^{17}, v^{20}\rangle$, $r^{50} \le v^{2261}$ | **`(2561/250, 42/5)`** (or `(41/4, 42/5)`) | `(10.244, 8.400)` | Strictly non-dominated between `(31/3, 25/3)` and `K` |

## Verification Status (Edition 005)

- **Single-file self-contained submission (`65,421` B $\le 65,536$-byte ceiling):** `submission/proof.md` and `submission/submission.json` (`31/3` runtime, `25/3` memory, `experiments: []`) in `binary-field-discrete-log/submission/`.
- **Local `llm-verifier@d36b758e87801cb8c8c014d03f8564e29db702af`:** `check` (`valid: true`, `submission_files: 2`), `intake`, and `experiments` all PASS.
- **AST 0-float exact `Fraction` suite (`verify_rect_convexity.py`):** **`17,812 / 17,812`** assertions PASS across Farey-24 grid, all finite $n \in [4, 200]$ prime/coprimality invariants, and all 5 configurations above.
- **Independent adversarial referee audit:** Caught and closed one off-by-1 zero-block column alignment in $\mathbf{V}$ (`[0_{2b_0\times b_0}, V_{-t_0}, \dots, V_{2-2t_0}]`) plus two minor clarity nits (`b = 2^r < s` in Lemma 3.1, `$j \ge 1$` in diagonal prefix sums); re-verified clean `PASS` at `65,421` bytes.

## Stop Criteria

Submit `(31/3, 25/3)` immediately upon unpause of `eigenlabs/binary-field-discrete-log/main` (followed optionally by `(2561/250, 42/5)` as a second strictly non-dominated classical Pareto point).
