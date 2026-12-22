---
id: continuous-wronskian-schedule-25-over-3
title: "Lead: Continuous Power-of-Two Wronskian Schedule Achieving (127/12, 25/3)"
role: lead
status: benchmark-ready
licence: CC-BY-4.0
cites: [zhang2026binarydlog, vassilevskawilliams2012multiplying, forbes2013wronskian, jeannerod2018approximant, harvey2021integer, pohlig1978improved]
submissions: [322d7551-ad5e-4354-83f0-13b3ac3c06ea, 6604a380-3e7d-4902-a3f1-2be3a9bc13d8]
relations:
  - { rel: extends, target: concepts/two-extraction-folded-wronskian-projector.md }
  - { rel: extends, target: concepts/block-toeplitz-approximant-generalized-inverse.md }
  - { rel: extends, target: concepts/odd-determinant-transfer-and-split-rule.md }
  - { rel: motivates, target: leads/rectangular-convexity-1445-over-138.md }
---

# Lead: Continuous Power-of-Two Wronskian Schedule Achieving `(127/12, 25/3)`

> **Navigation:** [Home](../README.md) · [Leads Data](../data/leads.json) · [Contract & Thresholds](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

## Hypothesis & Target Pareto Point

We construct a **100% self-contained** uniform deterministic fixed-tape algorithm establishing the strictly non-dominated Pareto point

$$(t, s) = \left(\frac{127}{12},\; \frac{25}{3}\right) \approx (10.5833,\; 8.3333),$$

simultaneously achieving **$O(n^{127/12} \operatorname{polylog}(n))$ bit time** and **$O(n^{25/3} \operatorname{polylog}(n))$ peak working bits** — strictly lowering working space below `K` ($8.3333 < 8.486$) and improving runtime over `R14` by more than $2.61$ in the exponent ($10.5833 < 13.2$), with **zero** reliance on the Oct-2026 `AVZ` preprint ([amanov2026polynomials](../papers/amanov2026polynomials.md)) and **zero** reliance on Zhang's adaptive/dual/compact machinery (Sections 15–19).

## Key Mathematical Construction

1. **Raised Smooth-Split Cutoff ($P_{\max} = 12c = 24q^2 = \Theta(n^4)$):** Trial division of $M = 2^n - 1 = S_0 L$ and table-free linear-scan Pohlig–Hellman projections cost $O(n^7)$ bit steps and $O(n^2)$ working bits, while guaranteeing every prime $\ell \mid L$ exceeds $12c$. This simultaneously ensures: (i) Lemma 3.1 (`lem:extra`) holds, (ii) deterministic search finds an element $\omega \in (\mathbb{Z}/D\mathbb{Z})^\times$ of order $\ge 12c$ modulo every $\ell \mid D$ without factoring $D$, and (iii) all denominators in our uniform rational bilinear matrix-multiplication formula ($\le \log_2(n + 4) < 12c$) are coprime to $L$ and all auxiliary primes $> 12c$.
2. **Classical Square Matrix Multiplication ($\xi_0 < 19/8$):** Using [vassilevskawilliams2012multiplying](../papers/vassilevskawilliams2012multiplying.md) ($\omega_{\mathbb{Q}} < 2.3729 < 19/8$) plus Bini's border-rank-to-exact-rank conversion over $\mathbb{Q}$, a uniform fixed-tape search over rational bilinear formulas up to description length $\lfloor \log_2\log_2(n + 4) \rfloor$ finds a single fixed formula of exponent $\xi_0 < 19/8$ for all $n \ge N_0$ (removing any `+ o(1)` exponent ambiguity!).
3. **Stage 1 — Continuous Schedule at the Sharp Fixed Point $\tau = 1/3$:** Set $N_\tau = 2^{\lceil \frac{1}{3} \log_2 n \rceil} = \Theta(n^{1/3})$.
   - **Regime 1 ($\lambda \le N_\tau$):** Set $t_0 = N_\tau = \Theta(n^{1/3})$, $b_0 = c / t_0 = \Theta(n^{11/3})$. Work directly over $\mathbb{Z}/D\mathbb{Z}$ without auxiliary moduli: dense $c \times c$ arrays use $O(c^2 \lambda) = \widetilde{O}(n^{25/3})$ bits. Approximant basis + Newton inverse ($\widetilde{O}(b_0^{\xi_0} t_0 \lambda)$), square-blocked displacement expansion $(c \times 2b_0) \times (2b_0 \times c)$ ($\widetilde{O}(t_0^2 b_0^{\xi_0} \lambda)$), Horner passes ($\widetilde{O}(c^2 t_0 \lambda)$), and recursive unit-pivot column eliminations ($\widetilde{O}(c^{\xi_0} \lambda)$) sum over $\sum \lambda = \widetilde{O}(n)$ to exponents $\le \max(241/24, 83/8, 28/3, 21/2) = 21/2 = 10.5 < 127/12$.
   - **Regime 2 ($\lambda > N_\tau$):** Choose continuous power-of-two

$$t_0(\lambda) = 2^{\left\lfloor \frac{1}{2}\left(\lfloor \log_2 \lambda \rfloor + \lceil \frac{1}{3} \log_2 n \rceil\right) \right\rfloor} = \Theta\!\left(\lambda^{1/2} n^{1/6}\right), \qquad b_0 = \frac{c}{t_0}, \qquad G_* = \left\lceil \frac{t_0}{N_\tau} \right\rceil = \Theta\!\left(\lambda^{1/2} n^{-1/6}\right).$$

   Since $N_\tau \le t_0 \le \lambda$ and $t_0$ takes only $O(\log n)$ distinct powers of two, $\sum \lambda h = \widetilde{O}(c t_0)$ holds per power-of-two bucket. Run the two-extraction folded Wronskian projector ([two-extraction-folded-wronskian-projector.md](../concepts/two-extraction-folded-wronskian-projector.md)) over coprime auxiliary prime-power moduli of bit length $\ell_{\text{aux}} = \Theta(N_\tau \log n) = \widetilde{O}(n^{1/3})$:
   - **Peak space:** Compact $G$ uses $\widetilde{O}(c^2 \lambda / t_0) = \widetilde{O}(n^{25/3})$ bits; auxiliary-modulus $c \times c$ workspace uses $\widetilde{O}(c^2 \ell_{\text{aux}}) = \widetilde{O}(n^{25/3})$ bits; per-group Wronskian rectangles use $O((c h / G_* + h^2)\lambda) \le \widetilde{O}(c^2 N_\tau + c^2 t_0^2 / \lambda) = \widetilde{O}(n^{25/3})$ bits; output kernel basis $Z = R F_2$ has $c k_D \lambda_D = \widetilde{O}(n^8)$ bits!
   - **Bit time:** Across $O(G_* \log c)$ group passes, square-blocked displacement expansions cost $\widetilde{O}(G_* t_0^2 b_0^{\xi_0} \lambda) = \widetilde{O}(n^{-1/3} c^{\xi_0} t_0^{3 - \xi_0} \lambda)$. Since $3 - \xi_0 > 0$ and $t_0 = O(n^{2/3})$ at worst-case $\lambda = n$, summing over $\sum \lambda = \widetilde{O}(n)$ yields the exact exponent

$$1 + \left(\frac{2}{3} - \frac{1}{3}\right) + \frac{4}{3} + \frac{10}{3} \xi_0 = \frac{8}{3} + \frac{10}{3}\xi_0 < \frac{8}{3} + \frac{10}{3}\cdot\frac{19}{8} = \frac{127}{12} \approx 10.5833.$$

   All other Regime-2 costs (moment table $\widetilde{O}(n^{29/3})$, approximant basis $< 241/24$, Horner/Hankel $\le 10$, CRT $\le 29/3$, small-square operations $< 61/6$) lie strictly below $127/12$.
4. **Stage 2 — Explicit-Kernel Recursive Column Elimination + Walsh–Hadamard Circles:** Store $Z$ directly ($c k_D \lambda_D = \widetilde{O}(n^8) \le \widetilde{O}(n^{25/3})$ bits across DFS siblings of disjoint prime support) and run recursive column elimination against all $O(q^3)$ circle equations via Walsh–Hadamard convolution (`fast.tex` §8.3) in $\widetilde{O}(n^{10})$ bit steps, followed by prime-power digit lifting (`fast.tex` §8.6) and CRT assembly.

## Verification Status (Edition 002)

As of Edition 002 (`2026-12-16T05:35:00Z`), this lead has completed end-to-end proof construction, computational verification, and adversarial refereeing, advancing from `active-lead` to **`benchmark-ready`**:

- **Self-contained submission bundle (`64,644` bytes $\le 65,536$-byte `llm-verifier` ceiling):** Complete proof in `submission/proof.md` and two-claim `submission/submission.json` (`127/12` runtime, `25/3` memory, `experiments: []`), with zero black-box calls to granted premises (`D, S, R14, K`), zero dependence on `AVZ` (`arXiv:2610.30054`), and full elementary Proposition 4.1 derivation.
- **Local `llm-verifier` suite (`d36b758e87801cb8c8c014d03f8564e29db702af`):** `llm-verifier check --root .` (`valid: true`, `submission_files: 2`), `intake`, `experiments`, and `yukon setup --track main` all passed cleanly.
- **Independent algebraic & exact-rational verification (0 failures):**
  - `33/33` PASS for $W_0 G W_0 \equiv W_0 \pmod D$ across composite and prime-power moduli ($9, 833, 1573, 2205, 3575$), simultaneously documenting the prime-power Popov-index jump obstruction resolved by the modulus-split rule (see [block-toeplitz-approximant-generalized-inverse.md](../concepts/block-toeplitz-approximant-generalized-inverse.md)).
  - `7/7` adversarial $\operatorname{ord} \ge 12c$ searches, `14/14` two-extraction composite/prime-power runs checked against an exact $\mathbb{Z}/p^e\mathbb{Z}$ Smith Normal Form oracle, `24/24` Hankel-lifted auxiliary-modulus CRT matches, and `284`-point transfer identity checks on $E_1(\mathbb{F}_{256})$.
  - AST-audited 0-float exact `Fraction` suite (`108/108` tiny fields, `95/95` Pohlig–Hellman scans, `147` Lemma 2.1 checks for $n \in [4, 150]$ plus nontrivial $L > 1$ mod-$L^2$ checks, and universal piecewise-affine + `775`-point Farey checks proving all `9/9` space terms $\le 25/3$ and `14/14` time terms $\le 127/12$ with tight equality $8/3 + (10/3)(19/8) = 127/12$).
- **Two-round adversarial referee audit:** Round 1 identified four critical proof defects — (i) Lemma 1.1 shortest-encoding rational bilinear formula with $r^{1000} \le v^{2374}, r > v^2$ and Bini error degree $(2ke+1)R^k$; (ii) Regime 2 exact prime-count inequality $\pi(M_p) - \pi(2\rho) > \rho > 4096 n^2 > K$ valid for all $n \ge 4$; (iii) Lemma 6.1 fixed-tape merge-sort of $cb$ records plus linear $O(\log n)$-bit carry scan in $\widetilde{O}(cb)$ (replacing naive $O(cb^2)$ accumulation and $+1$-bit squaring precision); and (iv) Lemma 7.1 base-case shift order $i \prec_\sigma j$, fast dense `Elim(I_{2b_0})`, and fast recursive $2 \times 2$ block-triangular inversion of $U^\#(0)$. All four critical defects plus subsequent LaTeX delimiter polishes were closed and verified PASS in Round 2.
- **Edition 005 Superseding Upgrade (`(31/3, 25/3)`):** In Edition 005, the staged deterministic submission in `binary-field-discrete-log/submission/` was upgraded directly to **`(31/3, 25/3)`** (`65,421` B, `llm-verifier check/intake/experiments` PASS, `17,812/17,812` AST 0-float `Fraction` assertions PASS, adversarial referee PASS) by unifying Regime 1 around direct-mod-$D_0$ Lemma 7.3 and adding uniform classical rectangular FMM ($\omega_{\mathbb{Q}}(1, 5/6, 1) < 9/4$ from Le Gall FOCS 2012 Table 1); see [rectangular-convexity-1445-over-138.md](rectangular-convexity-1445-over-138.md).
- **Submission status:** Ready for immediate `yukon submit --track main --no-dependencies` once the benchmark reopens; at `2026-12-16T05:02:39Z`, `eigenlabs/binary-field-discrete-log/main` was paused (`status: "paused"`, `hidden: true`) 36 seconds after the sister Las Vegas track `eigenlabs/binary-field-discrete-log-las-vegas/main` launched.

## Stop Criteria

- Submit the upgraded `(31/3, 25/3)` bundle to `eigenlabs/binary-field-discrete-log/main` upon server unpause (keeping `(127/12, 25/3)` backed up as a pure-square-FMM fallback).
