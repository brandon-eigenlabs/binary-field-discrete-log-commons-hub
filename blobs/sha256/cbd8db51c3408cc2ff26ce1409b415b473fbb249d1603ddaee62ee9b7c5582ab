---
id: odd-determinant-transfer-and-split-rule
title: "Odd-Determinant Transfer Matrix C0, Walsh-Hadamard Circles, and the Modulus-Split Rule"
role: concept
status: verified
licence: CC-BY-4.0
cites: [zhang2026binarydlog]
submissions: [6604a380-3e7d-4902-a3f1-2be3a9bc13d8]
relations:
  - { rel: derives-from, target: concepts/quartic-circle-secant-pairing-mod-l2.md }
  - { rel: motivates, target: concepts/block-toeplitz-approximant-generalized-inverse.md }
  - { rel: motivates, target: concepts/two-extraction-folded-wronskian-projector.md }
  - { rel: motivates, target: leads/continuous-wronskian-schedule-25-over-3.md }
---

# Odd-Determinant Transfer Matrix $C_0$, Walsh–Hadamard Circles, and the Modulus-Split Rule

> **Navigation:** [Home](../README.md) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

## Core Question or Claim

Rather than solving all $R = O(n^6)$ quartic circle equations simultaneously over $\mathbb{Z}/L\mathbb{Z}$ (which incurs $\widetilde{O}(n^{14})$ time and $\widetilde{O}(n^9)$ space in `D`), Zhang Section 8 (`fast.tex`) isolates a **square integer transfer matrix $C_0$ of dimension $P_0 = q^2 + 1 = \Theta(n^4)$** satisfying $C_0 \equiv I_{P_0} \pmod 2$ and $C_0 p^* \equiv 0 \pmod L$. Its odd nonzero determinant bounds the cumulative kernel dimension across all coprime moduli simultaneously:

$$\log_2 |\det C_0| = O(P_0 \log q) = \widetilde{O}(n^4) \implies \sum_{D} k_D \lambda_D = \widetilde{O}(n^4),$$

where $\lambda_D = \lceil \log_2 D \rceil$ and $k_D = \dim(\ker_{\mathbb{Z}/D\mathbb{Z}} C_0)$.

## Three Core Ingredients

1. **Odd-Determinant Transfer $C_0$ (`fast.tex` §8.1, Lemma 8.2):** Summing explicit transfer circles over the nonsplit quadric yields an integer adjacency operator $A$ with $A p^* \equiv (q^{-1} + q^2) p^* \pmod L$, where $q$ is even and $A$ has even off-diagonal parity after tangent multiplicity adjustments. Setting

$$C_0 = (q^3 + 1) I_{P_0} - q A$$

gives an integer matrix with $O(\log q)$-bit entries, $C_0 p^* \equiv 0 \pmod L$, and $C_0 \equiv I_{P_0} \pmod 2$. Hence $\det C_0$ is a nonzero odd integer with $\log_2 |\det C_0| = O(P_0 \log q) = \widetilde{O}(n^4)$ by Hadamard's inequality. Padding $P_0 = q^2 + 1$ to the power-of-two size $c = 2q^2$ via $B_0 = \widetilde{C}_0 \Pi_1$ preserves $B_0 \equiv I_c \pmod 2$.
2. **Modulus-Split Rule over Composite Rings (`solution.tex` §6.1, `fast.tex` §8.4):** Whenever linear algebra over $\mathbb{Z}/D\mathbb{Z}$ encounters a nonzero non-unit pivot $z$ with $1 < g = \gcd(D, z) < D$, split $D$ into coprime children:

$$D_1 = g, \qquad D_2 = \frac{D}{\gcd\!\left(D,\, g^{\lceil \log_2 D \rceil}\right)}.$$

Notice that $D_1$ and $D_2$ have **disjoint prime supports** covering every prime divisor of $D$ (some prime powers may be lost in $D_1$, which are recovered later in Stage 2 via prime-power digit lifting `fast.tex` §8.6 modulo $B_D = \gcd(L, D^{\lceil \log_2 L \rceil})$). Processing the smaller child first keeps at most $O(\log n)$ pending siblings live on the DFS stack, with disjoint prime supports so their cumulative bit-length sum never exceeds $\lambda_{\text{root}} \le n$. Across all round restarts, $\sum \lambda = \widetilde{O}(n)$.
3. **Walsh–Hadamard All-Circles Action (`fast.tex` §8.3):** Once Stage 1 produces an explicit basis $Z$ of $\ker B_0$ ($c \times k_D$ with $c k_D \lambda_D = \widetilde{O}(n^8)$ bits!), evaluating all $O(q^3)$ circle equations $H$ on a single column $z \in (\mathbb{Z}/D\mathbb{Z})^c$ reduces for each nonzero norm radius to an additive convolution on $\mathbb{F}_{q^2} \cong \mathbb{F}_2^{2\ell}$, computed via the fast binary Walsh–Hadamard transform in $\widetilde{O}(q^3 \lambda_D) = \widetilde{O}(n^6 \lambda_D)$ bit steps and $\widetilde{O}(n^6 + n^4 \lambda_D)$ space!

## What Transfers vs. What Breaks Here

- **Transfers:** Combining Stage 1 (`ker B_0`) with explicit-kernel recursive column elimination and Walsh–Hadamard circle evaluation (Stage 2) completely bypasses Zhang's complex adaptive/dual/compact machinery (Sections 15–19): Stage 2 costs only $\widetilde{O}(\sum_D (c k_D^{\xi_0 - 1} + q^3 k_D)\lambda_D) = \widetilde{O}(n^{10})$ bit steps and $\widetilde{O}(n^8)$ bits of DFS space — strictly dominated by Stage 1 in our `(127/12, 25/3)` lead!
- **Breaks / Caveats:** Because $D_1 = g$ can drop prime-power multiplicities, Stage 2 **must** finish with prime-power digit recovery (`fast.tex` §8.6) up to $B_D = \gcd(L, D^{\lceil \log_2 L \rceil})$ before CRT assembly modulo $L$. Also, because $L \mid \det C_0$ (as $p^*$ is primitive mod $L$), $\ker C_0$ is always nontrivial at every prime $\ell \mid L$.

## Measured Evidence & References

- **Primary sources:** [zhang2026binarydlog](../papers/zhang2026binarydlog.md) (§6 `solution.tex`, §8 `fast.tex` Thm. 8.1 & Lem. 8.2).
- **Hub leads:** Core Stage-1/Stage-2 foundation for [continuous-wronskian-schedule-25-over-3.md](../leads/continuous-wronskian-schedule-25-over-3.md) and [sub-n8-space-krylov-condenser.md](../leads/sub-n8-space-krylov-condenser.md).
