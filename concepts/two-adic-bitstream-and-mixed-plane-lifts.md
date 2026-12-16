---
id: two-adic-bitstream-and-mixed-plane-lifts
title: "2-Adic Bitstream Elimination, Teichmuller Lifts, and Mixed-Plane Products"
role: concept
status: verified
licence: CC-BY-4.0
cites: [zhang2026binarydlog, amanov2026polynomials, harvey2021integer]
submissions: [322d7551-ad5e-4354-83f0-13b3ac3c06ea]
relations:
  - { rel: derives-from, target: concepts/odd-determinant-transfer-and-split-rule.md }
  - { rel: motivates, target: leads/unbalanced-mixed-plane-cut-below-66-over-5.md }
  - { rel: bounds, target: negatives/snf-single-invariant-factor-blocks-batch-2adic.md }
---

# 2-Adic Bitstream Elimination, Teichmüller Lifts, and Mixed-Plane Products

> **Navigation:** [Home](../README.md) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

## Core Question or Claim

How do Zhang's small-space routines `S` = $(14, 4)$ and `R14` = $(66/5, 4)$ solve an $O(n^4) \times O(n^4)$ linear system modulo an $n$-bit modulus $L$ using only $\widetilde{O}(n^4)$ working bits — less than a single dense $c \times c$ binary matrix? By maintaining an **odd-determinant square integer matrix $P \equiv I_c \pmod 2$** stored solely by $O(c)$ short geometric row descriptions, solving rational systems **one binary digit at a time** via 2-adic carry propagation, and accelerating arbitrary selected-plane matrix-vector products via Teichmüller lifts in $(\mathbb{Z}/2^{\tau_0}\mathbb{Z})[T]/(f_K)$.

## Mechanism

1. **2-Adic Bitstream Solve (`space.tex` §10.3):** Because $P \equiv I_c \pmod 2$, the linear system $P v = r$ is uniquely solvable over the 2-adic integers $\mathbb{Z}_2$ via the trivial digit-by-digit carry recurrence:

$$v_j = [r_j - C]_2, \qquad C \leftarrow \left\lfloor \frac{C + P v_j}{2} \right\rfloor.$$

Each carry entry is bounded by the row $1$-norm $U_1 = O(q^3)$, taking only $O(\log n)$ bits! Rational fractions $h / s'$ with $|h|, s' < 2^B$ ($B = \widetilde{O}(c)$) are tested for integrality by checking whether bits $B$ through $2B + 1$ of their 2-adic expansion are constant (sign extension).
2. **Single-Row Determinant Replacement (`space.tex` §10.2):** Whenever the current candidate logarithm vector fails a local 3-grid power check, a violated row $a$ of $H_0$ has $a y \notin \mathbb{Z}$. Replacing row $k$ of $P$ by $(B_0)_{k,:} + 2\theta a$ ($\theta \in \{0, 1\}$) preserves $P \equiv I_c \pmod 2$ and strictly decreases the $D$-supported part $\sigma_D(\det P)$ by a factor of $D$, bounding total rounds by $O(\log L + \log |\det B_0|) = \widetilde{O}(c) = \widetilde{O}(n^4)$.
3. **Teichmüller Lift & Carry DP for Single Transfer / Single Grid (`mixed.tex` §14.1–14.2):** Lifting the quadric plane indicator $B = c X \bar X + u X + \bar u \bar X + w \in \mathbb{F}_q$ into $\mathcal{R} = (\mathbb{Z}/2^{\tau_0}\mathbb{Z})[T]/(f_K)$ ($\tau_0 = 3\ell + O(1)$) via $2\ell$-step squaring lifts $[x]$, expressing the indicator as $1 - \sum_{h=\tau_0}^{2\tau_0 - 1} \binom{2\tau_0 - 1}{h} Z^h (1 - Z)^{2\tau_0 - 1 - h}$, transforming to power sums by Bluestein cyclic convolution ($ij = \binom{i+j}{2} - \binom{i}{2} - \binom{j}{2}$) with integer Kronecker slot packing ([harvey2021integer](../papers/harvey2021integer.md)), and running a $2\ell$-step cyclic carry DP executes one $B_0$ or single-grid product in $\widetilde{O}(Q) = \widetilde{O}(n^4)$ bit steps and $\widetilde{O}(n^4)$ space!
4. **Arbitrary Selected-Plane Products (`mixed.tex` §14.3, Lemma 14.1):** For $O(Q)$ arbitrary planes (whose parameters $(u, \bar u, w)$ span $q^3$ triples), cutting the $\ell$ bit positions into three parts $(x, y, z) = (3/5, 1/5, 1/5)$ reduces the middle contraction to $Q^{9/10+o(1)}$ batches of $(Q^{1/10} \times Q^{1/5}) \times (Q^{1/5} \times Q^{1/5})$ matrix products. Invoking [amanov2026polynomials](../papers/amanov2026polynomials.md) Theorem 1.2 ($\alpha_{\mathbb{F}} \ge 1/2$) gives $Q^{13/10 + o(1)}$ per stream, and across $\widetilde{O}(Q^2)$ bit steps yields $Q^{33/10+o(1)} = n^{66/5+o(1)}$ (`R14`, Corollary 14.2). Without fast matrix multiplication, a $(2/3, 1/3)$ split gives $Q^{4/3+o(1)}$ per stream and $n^{40/3+o(1)}$ overall.

## What Transfers vs. What Breaks Here

- **Transfers:** The single-transfer Teichmüller + Bluestein + carry-DP routine (§14.1–14.2) uses **zero** fast matrix multiplication and **zero** `AVZ` assumptions, transferring directly into Stage 1 of our self-contained `(127/12, 25/3)` lead!
- **Breaks / Caveats:**
  1. Naive attempts to batch $p$ row replacements per stream in `space.tex` fail because $v_\ell(\det P) = p$ does not guarantee $\operatorname{corank}_{\mathbb{F}_\ell}(P \bmod \ell) \ge p$ (see [snf-single-invariant-factor-blocks-batch-2adic.md](../negatives/snf-single-invariant-factor-blocks-batch-2adic.md)).
  2. Zhang's $(3/5, 1/5, 1/5)$ cut is strictly suboptimal under `AVZ` (see [unbalanced-mixed-plane-cut-below-66-over-5.md](../leads/unbalanced-mixed-plane-cut-below-66-over-5.md)), but improving `R14` outside a black-box call requires proving `AVZ` self-contained.

## Measured Evidence & References

- **Primary sources:** [zhang2026binarydlog](../papers/zhang2026binarydlog.md) (§10 `space.tex` Thm. 10.1, §14 `mixed.tex` Lem. 14.1 & Cor. 14.2); [amanov2026polynomials](../papers/amanov2026polynomials.md) (Thms. 1.1–1.2).
- **Yukon submissions:** Black-box `R14` deployed in [`322d7551`](../submissions/322d7551.md) (`66/5, 4`).
