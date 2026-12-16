---
id: two-round-trace-interpolation
title: "Two-Round Trace-Subset Polynomial Interpolation and Multiplicative Generation"
role: concept
status: verified
licence: CC-BY-4.0
cites: [zhang2026binarydlog]
submissions: []
relations:
  - { rel: extends, target: concepts/common-unit-scaled-logarithms.md }
  - { rel: motivates, target: concepts/elliptic-presentation-and-cm-existence.md }
  - { rel: motivates, target: concepts/quartic-circle-secant-pairing-mod-l2.md }
---

# Two-Round Trace-Subset Polynomial Interpolation and Multiplicative Generation

> **Navigation:** [Home](../README.md) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

## Core Question or Claim

Let $d = 2n$, $s = 2^{\lceil \log_2(32d) \rceil} = \Theta(n)$, $q = s^2 = \Theta(n^2)$, and let $\beta \in J = \mathbb{F}_{q^d}$ have degree $d$ over $k = \mathbb{F}_q$. Given the values $\lambda (1 + \beta z)^x \in J^\times$ for $z$ ranging over a trace-cut subset $\Omega_C \subset \mathbb{F}_q$ where **both** the exponent $x \in [0, q^d - 1)$ and the common nonzero scalar $\lambda \in J^\times$ are unknown, Zhang's Theorem 2.1 (`interpolation.tex`) deterministically recovers $x$ in two rounds of low-degree rational interpolation — and simultaneously proves before introducing any elliptic curve that the ratios $\{(1 + \beta z)/(1 + \beta z_0) : z \in \Omega_C\}$ generate all of $J^\times$.

## Mechanism

1. **Multiplicity Restriction (Lemma 2.2):** Writing each base-$q$ digit of $x$ in balanced/halved form $x = \sum_{j=0}^{d-1} (a_j + s b_j) q^j$ with $0 \le a_j, b_j < s$, the action of $q$-power Frobenius splits $(1 + \beta z)^x$ into a product of $s$-th powers and low-degree factors. Separating indices modulo $T^{q-1} - 1$ via Laurent trace indicators and applying the difference operator $\mathcal{D} = (1 - \mathcal{P})(1 - U\mathcal{Q})$ bounds the $s$-reduced order of vanishing of any spurious polynomial relation by $[\operatorname{ord}_\xi W]_s \le 4d + 4 < s / 4$.
2. **Round 1 (Digit Localization):** Ordered-column linear elimination over $J$ finds a minimal-degree rational pair $(F_1, D)$ interpolating the observed values on $\Omega_C$, pinning down the two halves $(a_j, b_j)$ of every base-$q$ digit to a narrow carry window.
3. **Carry-Safe Shift & Round 2 (Exact Recovery):** Multiplying the observed values by a deterministic shift $(1 + \beta z)^H$ places every base-$q$ digit inside a carry-free interior interval; a second ordered-column interpolation reads off exact quotients $(W/F_1, G/F^s)$ and $(W/F_1^s, G/F)$, determining $x \in [0, |J^\times|)$ uniquely.
4. **Generation Corollary:** Uniqueness of decoding implies that any character of $J^\times$ trivial on all ratios $\{(1 + \beta z)/(1 + \beta z_0) : z \in \Omega_C\}$ must be trivial on $J^\times$; hence those ratios generate $J^\times$, ensuring that the true logarithm vector $\beta^*$ over $\mathbb{Z}/L\mathbb{Z}$ is primitive (generates the unit ideal).

## What Transfers vs. What Breaks Here

- **Transfers:** Operates cleanly in both high-space ($\widetilde{O}(n^9)$ bit time, $\widetilde{O}(n^5)$ space per call in dense/Wronskian pipelines) and low-space ($\widetilde{O}(q^4 n^3) = \widetilde{O}(n^{11})$ bit time and $\widetilde{O}(qn) = \widetilde{O}(n^3)$ working bits via the adjugate-polynomial minor updater in `space.tex` §10.4, or $\widetilde{O}(s^4 n^2)$ via shifted polynomial matrices in `folding.tex`).
- **Breaks / Caveats:** Requires $s \ge 32d$ so that $4d + 4$ fits with strict margin inside the base-$s$ digit half-width (smaller-parameter variants in Sections 23–24 modify the trace-subset geometry and are not needed for our $\tau = 1/3$ pipeline). When used inside prime-power digit recovery (`fast.tex` §8.6), up to $n$ calls are needed per target, costing $\widetilde{O}(n^{10})$ bit time — still well below $n^{127/12}$.

## Measured Evidence & References

- **Primary sources:** [zhang2026binarydlog](../papers/zhang2026binarydlog.md) (§2 Theorem 2.1 & Lemma 2.2, `interpolation.tex`; §8.6 `fast.tex`; §10.4 `space.tex`).
- **Application in hub leads:** Directly proved self-contained in Section 3 of [continuous-wronskian-schedule-25-over-3.md](../leads/continuous-wronskian-schedule-25-over-3.md).
