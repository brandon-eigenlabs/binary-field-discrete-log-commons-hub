---
id: snf-single-invariant-factor-blocks-batch-2adic
title: "Negative Result: Single Smith Invariant Factor Blocks Naive p-Column Batch 2-Adic Replacement"
role: negative-result
status: refuted-negative
licence: CC-BY-4.0
cites: [zhang2026binarydlog]
submissions: [322d7551-ad5e-4354-83f0-13b3ac3c06ea]
relations:
  - { rel: refutes, target: concepts/two-adic-bitstream-and-mixed-plane-lifts.md }
  - { rel: motivates, target: leads/sub-n8-space-krylov-condenser.md }
---

# Negative Result: Single Smith Invariant Factor Blocks Naive $p$-Column Batch 2-Adic Replacement

> **Navigation:** [Home](../README.md) · [2-Adic Bitstream Concept](../concepts/two-adic-bitstream-and-mixed-plane-lifts.md) · [Sub-$n^8$ Lead](../leads/sub-n8-space-krylov-condenser.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

## Refuted Hypothesis

In Zhang v1.3 Section 10 (`space.tex`, Theorem 10.1), each 2-adic bitstream round replaces **one** row of the odd-determinant square matrix $P \equiv I_c \pmod 2$, reducing the $D$-supported determinant $\sigma_D(\det P)$ by at least a factor of $D$ and requiring up to $\widetilde{O}(c) = \widetilde{O}(n^4)$ rounds. A natural idea to trade working space $S = 4 \to S = 4 + \alpha$ ($\alpha > 0$) for faster runtime $T < 13.2$ is to run a **batched 2-adic stream** replacing $p = \Theta(n^\alpha)$ rows simultaneously whenever $v_\ell(\det P) \ge p$, hoping to cut the number of rounds by a factor of $p$ while amortizing $p$-column matrix-vector products via fast matrix multiplication.

## Explicit Counterexample

Consider the $2 \times 2$ diagonal integer matrix (embedded in $I_c$ on the remaining $c - 2$ coordinates, with odd prime $\ell \mid D$):

$$P = \operatorname{diag}(1,\; \ell^p) \oplus I_{c-2}.$$

Check all invariants of `space.tex` (for any odd prime $\ell \mid D$ and arbitrary integer $p \ge 1$):
1. **$P \equiv I_c \pmod 2$:** Since $\ell$ is odd, $\ell^p \equiv 1 \pmod 2$, so $P$ is an odd-determinant matrix with $\det P = \ell^p$ and **$v_\ell(\det P) = p$** (arbitrarily large determinant valuation!).
2. **Mod-$\ell$ corank is strictly $1$:** Reducing modulo $\ell$ gives $P \bmod \ell = \operatorname{diag}(1, 0) \oplus I_{c-2}$, which has

$$\operatorname{corank}_{\mathbb{F}_\ell}(P \bmod \ell) = 1 \ll p.$$

3. **Adjugate / rational column space has rank $1$ modulo $\ell$:** The Smith normal form of $P$ has a **single** nontrivial invariant factor $\ell^p$ rather than $p$ factors equal to $\ell$. Consequently, the rescaled adjugate $\ell^{-(p-1)} \operatorname{adj}(P) = \operatorname{diag}(\ell, 1) \oplus \ell I_{c-2}$ has rank $1$ modulo $\ell$: **every** rational test vector $y_k = \operatorname{adj}(P) e_k / (\ell a_0)$ extracted from $P$ modulo $\ell$ is a scalar multiple of the single basis vector $e_2$!

## Quantitative Consequence

- Replacing $p$ rows simultaneously using columns of $\operatorname{adj}(P)$ yields only **one** linearly independent non-integral direction modulo $\ell$ per round, so a single batch step can only decrease $v_\ell(\det P)$ by $O(1)$ (not $p$) in worst-case Smith normal form profiles!
- Even worse, because the true vector $x^*$ is fixed modulo $D$, the violated row $a$ returned by the 3-grid failure test only witnesses failure along the single exposed cokernel direction; uncovering the next invariant-factor step $\ell^{p-1} \to \ell^{p-2}$ requires updating $P$ sequentially (or lifting higher $\ell$-adic powers directly via a full $p$-order precision solve rather than mod-$\ell$ batching).
- **Takeaway for Edition 002+:** Any successful sub-$n^8$ space algorithm beating `R14` must either use high-order $\ell$-adic / shifted-approximant lifting (as in [block-toeplitz-approximant-generalized-inverse.md](../concepts/block-toeplitz-approximant-generalized-inverse.md)) or a matrix-free Krylov condenser ([sub-n8-space-krylov-condenser.md](../leads/sub-n8-space-krylov-condenser.md)), rather than naive $p$-column batch row replacement in `space.tex`.
