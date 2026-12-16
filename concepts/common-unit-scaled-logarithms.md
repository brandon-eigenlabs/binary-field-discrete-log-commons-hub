---
id: common-unit-scaled-logarithms
title: "Common-Unit Scaled Logarithms, Smooth Splitting, and Exact Order Assembly"
role: concept
status: verified
licence: CC-BY-4.0
cites: [pohlig1978improved, zhang2026binarydlog]
submissions: [322d7551-ad5e-4354-83f0-13b3ac3c06ea, 6604a380-3e7d-4902-a3f1-2be3a9bc13d8]
relations:
  - { rel: bounds, target: overview/00-contract-and-thresholds.md }
  - { rel: derives-from, target: papers/pohlig1978improved.md }
  - { rel: motivates, target: concepts/two-round-trace-interpolation.md }
---

# Common-Unit Scaled Logarithms, Smooth Splitting, and Exact Order Assembly

> **Navigation:** [Home](../README.md) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

## Core Question or Claim

To compute both $e = \operatorname{ord}(g)$ and the least nonnegative $x$ with $g^x = h$ (or certify $g^e = 1 \ne h^e$) in $F^\times = (\mathbb{F}_2[T]/(f))^\times$ of order $M = 2^n - 1$ **without knowing a primitive element $\gamma$ or factoring the large cofactor $L$**, it suffices to recover residues

$$a \equiv \kappa \log_\gamma(g) \pmod L, \qquad b \equiv \kappa \log_\gamma(h) \pmod L$$

for **any** unknown common unit $\kappa \in (\mathbb{Z}/L\mathbb{Z})^\times$. Because $\kappa$ is invertible modulo $L$, it cancels completely from both the order and the congruence:

$$r = \gcd(a, L) = \gcd(\log_\gamma(g), L), \qquad E_L = \frac{L}{r}, \qquad a x \equiv b \pmod L \iff \log_\gamma(g)\, x \equiv \log_\gamma(h) \pmod L.$$

## Exact Outer Reduction & Edge Cases

1. **Tiny fields ($n < 4$):** $M = 2^n - 1 \le 7$. Direct sequential multiplication $1, g, g^2, \dots$ until the first return to $1$ handles $n = 1$, $g = 1$, proper subgroups, and nonmembership in $O(1)$ bit steps and $O(1)$ working bits.
2. **Deterministic smooth split ($M = A L$):** For $n \ge 4$, trial-divide $M$ by every integer $2, 3, \dots, P_{\max}$ (where $P_{\max} = 2q = \Theta(n^2)$ in `rules.md`, or $P_{\max} = 12c = 24q^2 = \Theta(n^4)$ in self-contained Stage-1 solvers), peeling off the full power $m = p^j$ whenever $p$ divides the remaining cofactor. Every successful divisor is necessarily prime because all smaller prime factors have already been removed. Thus $\gcd(A, L) = 1$ with zero factoring of $L$.
3. **Small prime-power projections ([pohlig1978improved](../papers/pohlig1978improved.md)):** For each recorded $m = p^j$, project $G = g^{M/m}$, $H = h^{M/m}$. Compute $E_p = \operatorname{ord}(G) = p^i$ by successive $p$-th powering; test membership $H^{E_p} = 1$ (valid by uniqueness of subgroups in a cyclic group). Crucially, **even on membership failure, continue computing all component orders** so the exact global order $e$ is preserved. When $H^{E_p} = 1$ and $E_p > 1$, recover base-$p$ digits $z \in \{0, \dots, p-1\}$ via $(H G^{-v})^{p^{i-1-\ell}} = (G^{p^{i-1}})^z$ by deterministic linear scan (zero lookup tables; $O(n)$ live bits).
4. **Large-cofactor congruence & CRT assembly:** If $L = 1$, set $E_L = 1$ with no constraint. Otherwise, given $(a, b) \bmod L$, compute $r = \gcd(a, L)$ and $E_L = L/r$ (valid even when $a = 0$, giving $r = L, E_L = 1$). Solvability holds iff $r \mid b$; when solvable and $E_L > 1$, the unique residue modulo $E_L$ is $(a/r)^{-1}(b/r) \bmod E_L$ via extended gcd. Because $\{E_p\}$ and $E_L$ divide pairwise coprime moduli, their product $e = E_L \prod_p E_p$ equals $\operatorname{ord}(g)$ unconditionally. On universal success, incremental CRT returns the least $x \in [0, e)$; on any component failure, cyclicity implies $g^e = 1$ while $h^e \ne 1$.

## What Transfers vs. What Breaks Here

- **Transfers:** Identical outer framework works for every large-cofactor routine (`D`, `S`, `R14`, `K`, and our self-contained $\tau = 1/3$ solver). Raising $P_{\max}$ from $2q = \Theta(n^2)$ to $12c = \Theta(n^4)$ costs only $O(n^7)$ bit steps and $O(n^2)$ working bits — completely dominated by all large-cofactor solvers.
- **Breaks / Caveats:** Dropping order computation early upon a membership failure breaks `binary-dlog-validity-v1` (which requires exact $e = \operatorname{ord}(g)$ even on failure). Treating a per-digit Pohlig–Hellman scan as $O(1)$ instead of $O(p)$ undercounts bit time (caught in `6604a380`'s critique, though still $O(n^5)$ for $P_{\max} = 2q$ and $O(n^7)$ for $P_{\max} = 12c$).

## Measured Evidence & References

- **Primary sources:** [pohlig1978improved](../papers/pohlig1978improved.md) (§II); [zhang2026binarydlog](../papers/zhang2026binarydlog.md) (§1, §6.2–6.3, `short-proof.md`).
- **Yukon submissions:** Deployed in baseline `e0348b3c`, [`322d7551`](../submissions/322d7551.md) (`review`, `valid: true`, `unpromoted`), and [`6604a380`](../submissions/6604a380.md) (`review`, `valid: true`, `unpromoted`).
