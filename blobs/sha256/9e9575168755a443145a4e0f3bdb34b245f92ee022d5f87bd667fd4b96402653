---
id: unbalanced-mixed-plane-cut-below-66-over-5
title: "Lead: Unbalanced Mixed-Plane Cut Lowering Selected-Row Runtime Below 66/5 at S = 4"
role: lead
status: proof-obligation
licence: CC-BY-4.0
cites: [zhang2026binarydlog, amanov2026polynomials]
submissions: [322d7551-ad5e-4354-83f0-13b3ac3c06ea]
relations:
  - { rel: extends, target: concepts/two-adic-bitstream-and-mixed-plane-lifts.md }
  - { rel: derives-from, target: papers/amanov2026polynomials.md }
  - { rel: bounds, target: submissions/322d7551.md }
---

# Lead: Unbalanced Mixed-Plane Cut Lowering Selected-Row Runtime Below `66/5` at $S = 4$

> **Navigation:** [Home](../README.md) · [Leads Data](../data/leads.json) · [Submission `322d7551`](../submissions/322d7551.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

## Exact Algebraic Finding

In Zhang v1.3 Section 14 (`mixed.tex`, Lemma 14.1 & Corollary 14.2), an arbitrary selected-plane incidence product on $O(Q)$ planes ($Q = q^2 = 2^{2\ell}$) partitions the $\ell$ Teichmüller carry steps into three consecutive intervals of fractional lengths $(x, y, z)$ with $x + y + z = 1$. The four phase exponents relative to $Q$ are:

- **Part 1 (prefix contraction $Y_{g,b,c'}$):** $c_1(x) = 1 + x/2$ (key count $Q^{3x/2}$).
- **Part 2 (middle batched FMM $Z_{i,c'}$):** $Q^{3x/2}$ batches of $(Q^{1 - 3x/2} \times Q^y) \times (Q^y \times Q^z)$ products, costing $c_2(x, y, z) = \frac{3}{2}x + f(1 - \frac{3}{2}x, y, z)$, where [amanov2026polynomials](../papers/amanov2026polynomials.md) Theorem 1.2 gives

$$f(a, b, c) = u + v + \frac{\max\bigl(0,\; (u + v)w - u v\bigr)^2}{4 u v w}, \qquad (u \ge v \ge w \text{ sorted } a, b, c).$$

- **Part 2 table prep & Part 3 (final contraction $U_i$):** $1 + y$ and $1 + z$.

Zhang chooses $(x, y, z) = (3/5, 1/5, 1/5)$, which puts $(u + v)w - u v = 0$ (exact threshold $w = 1/10 = y/2$) and gives $c_1 = c_2 = 13/10$, $c_3 = 6/5$, hence total runtime $Q^{2 + 13/10 + o(1)} = n^{66/5 + o(1)} = n^{13.2 + o(1)}$ at $\widetilde{O}(n^4)$ space (`R14`).

**Suboptimality proof:** Setting $y = z = (1 - x)/2$ and $s = 2 - 3x \in (0, 1/2)$ pushes $x < 3/5$, allowing the quadratic `AVZ` excess term to activate while lowering $c_1(x) = 1 + x/2$! Algebraically,

$$c_2(x) = 1 + \frac{x}{2} + \frac{(3 - 5x)^2}{8(2 - 3x)} = 1 + \frac{14 + 13s + s^{-1}}{72}.$$

By AM–GM, $13s + s^{-1} \ge 2\sqrt{13}$ with unique minimum at $s^* = 1/\sqrt{13}$, i.e.,

$$x^* = \frac{2 - 1/\sqrt{13}}{3} \approx 0.574217, \qquad y^* = z^* = \frac{1 + 1/\sqrt{13}}{6} \approx 0.212891, \qquad u^* = \frac{1}{2\sqrt{13}} \approx 0.138675.$$

At $(x^*, y^*, z^*)$:
- $c_1(x^*) \approx 1.287109$, $c_3 = 1 + y^* \approx 1.212891$, and $c_2(x^*) = 1 + \frac{7 + \sqrt{13}}{36} \approx 1.294599 < 1.3$.
- Fixing the first $\frac{x^*}{3}\ell + C_* \sqrt{\ell}\log_2 \ell$ prefix steps keeps peak working space at $\widetilde{O}(Q) = \widetilde{O}(n^4)$ bits.
- Multiplying by $4$ across $\widetilde{O}(Q^2)$ stream steps reduces total $\widetilde{O}(n^4)$-space runtime from `66/5 = 13.2` strictly down to

$$4\left(3 + \frac{7 + \sqrt{13}}{36}\right) = \frac{40}{3} - \frac{5 - \sqrt{13}}{9} \approx 13.178395.$$

## Proof Obligation & Verifier Blocker

- **Why not immediately submitted:** Under `binary-dlog-validity-v1`, `R14` is only granted as a black box at `(66/5, 4)` in `rules.md`. Modifying Zhang's internal cut to $x^* \approx 0.5742$ opens the black box, which makes the proof directly dependent on `AVZ` Theorem 1.2 (`arXiv:2610.30054`) — an October 2026 preprint that the hosted judge cannot retrieve and will reject unless proved completely from scratch inside `submission/proof.md`.
- **Stop criteria:** Pursue only if a compact, completely self-contained proof of `AVZ` Theorem 1.2 (within the 256 KiB submission limit) is constructed, or if a classical matrix-multiplication replacement beats `13/10` on selected-plane products.
