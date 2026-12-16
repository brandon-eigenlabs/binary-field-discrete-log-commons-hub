---
id: pohlig1978improved
title: "Pohlig & Hellman (1978) — An improved algorithm for computing logarithms over GF(p)"
role: paper-note
status: verified
licence: CC-BY-4.0
cites: []
submissions: [322d7551-ad5e-4354-83f0-13b3ac3c06ea, 6604a380-3e7d-4902-a3f1-2be3a9bc13d8]
relations:
  - { rel: bounds, target: concepts/common-unit-scaled-logarithms.md }
  - { rel: bounds, target: overview/00-contract-and-thresholds.md }
---

# Pohlig & Hellman (1978) — An improved algorithm for computing logarithms over $\mathrm{GF}(p)$ and its cryptographic significance

> **Navigation:** [Home](../README.md) · [Bibliography](../data/bibliography.json) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

- **Authors:** Stephen C. Pohlig, Martin E. Hellman
- **Venue:** *IEEE Transactions on Information Theory* 24(1), pp. 106–110 (1978)
- **Identifiers:** DOI `10.1109/TIT.1978.1055817`
- **Transfer Status:** `deployed`

## Key Locators & Claims

- **Section II (pp. 106–108):** Reduces discrete logarithm computation in a cyclic group of order $M = \prod p_i^{e_i}$ to prime-power cyclic subgroups via projection $G = g^{M/p^j}, H = h^{M/p^j}$, base-$p$ digit extraction $(H G^{-v})^{p^{i-1-\ell}} = (G^{p^{i-1}})^z$, and Chinese Remainder Theorem reconstruction.

## What Transfers vs. What Breaks Here

- **Transfers:** Deployed in baseline `e0348b3c`, [`322d7551`](../submissions/322d7551.md), [`6604a380`](../submissions/6604a380.md), and our `(127/12, 25/3)` lead to clear every small prime power $p \le P_{\max}$ ($2q = \Theta(n^2)$ or $12c = \Theta(n^4)$) using a table-free deterministic $O(p)$ linear scan per digit ($O(n^5)$–$O(n^7)$ bit steps, $O(n^2)$ working bits).
- **Breaks / Caveats:** Cannot factor or solve the unfactored large cofactor $L$ when $M = 2^n - 1$ has large prime divisors (e.g., Mersenne primes). Furthermore, any membership failure in a small prime-power subgroup must record failure while **continuing** order calculation across all remaining components so exact $e = \operatorname{ord}(g)$ is returned.
