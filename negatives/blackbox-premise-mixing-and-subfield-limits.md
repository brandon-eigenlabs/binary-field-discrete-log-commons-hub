---
id: blackbox-premise-mixing-and-subfield-limits
title: "Negative Result: Black-Box Premise Mixing and Prime-Degree Subfield Obstructions"
role: negative-result
status: refuted-negative
licence: CC-BY-4.0
cites: [zhang2026binarydlog]
submissions: [322d7551-ad5e-4354-83f0-13b3ac3c06ea, 6604a380-3e7d-4902-a3f1-2be3a9bc13d8]
relations:
  - { rel: bounds, target: overview/00-contract-and-thresholds.md }
  - { rel: motivates, target: leads/continuous-wronskian-schedule-25-over-3.md }
---

# Negative Result: Black-Box Premise Mixing and Prime-Degree Subfield Obstructions

> **Navigation:** [Home](../README.md) · [Contract & Thresholds](../overview/00-contract-and-thresholds.md) · [Frontier Chronicle](../overview/01-frontier-chronicle.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

## Refuted Hypothesis

Given the four reference routines `D = (14, 9)`, `S = (14, 4)`, `R14 = (66/5, 4)`, and `K = (9.6618, 8.486)` granted in `rules.md`, can a black-box wrapper algorithm (without proving any new white-box linear-algebraic or geometric algorithm) achieve a **third non-dominated Pareto point** on `eigenlabs/binary-field-discrete-log/main` — for instance by:
1. Mixing the runtime bound of one premise with the memory bound of another,
2. Calling different premises conditionally based on the smooth split $M = A L$ or subfield structure of $\mathbb{F}_{2^n}$, or
3. Running `R14` and `K` in sequence or interleaving them?

## Proof of Impossibility for Black-Box Wrappers

1. **Full-pair charging rule (`rules.md` & `binary-dlog-validity-v1`):** Whenever a uniform deterministic machine invokes a granted routine $X \in \{D, S, R14, K\}$ as a black box on a worst-case input $I$, the rules explicitly require charging **both** $T_X(n)$ and $S_X(n)$ in full ("Charge the entire stated cost pair whenever using a routine as a black box. These premises give no free preprocessing and no right to mix the cost of one implementation with the storage of another.").
2. **Prime-degree & large-cofactor worst-case inputs:** Worst-case complexity $(T(n), S(n))$ must hold for **every** $n \ge 1$, every monic irreducible $f$ of degree $n$, and every nonzero $g, h \in \mathbb{F}_{2^n}^\times$:
   - For infinitely many prime degrees $n$ (and in particular whenever $n$ is prime), $\mathbb{F}_{2^n}$ has **no proper intermediate subfields** between $\mathbb{F}_2$ and $\mathbb{F}_{2^n}$, eliminating any subfield norm/trace descent wrapper.
   - For arbitrarily large $n$, $M = 2^n - 1$ has a non-trivial large cofactor $L > 1$ coprime to all primes $\le 2q$ (indeed by Zsigmondy's theorem, for every $n > 6$, $2^n - 1$ has a primitive prime divisor $p \equiv 1 \pmod n$; and for Mersenne primes or prime degrees with $2^n - 1$ having a prime factor $> 2q$, $L > 1$ has $\Theta(n)$ bits).
3. **Worst-case lower bound on any black-box decision tree:** Let $\mathcal{A}$ be any uniform algorithm whose only mechanism for resolving the large cofactor $L$ is calling subroutines from $\{D, S, R14, K\}$ as black boxes. On each prime degree $n$ with $L > 1$, $\mathcal{A}$ must invoke at least one routine $X(n) \in \{D, S, R14, K\}$:
   - If $\mathcal{A}$ invokes `K` on infinitely many $n$, then its worst-case peak space satisfies $\limsup \frac{\log S(n)}{\log n} \ge 8.486$ and worst-case time satisfies $\limsup \frac{\log T(n)}{\log n} \ge 9.6618$, so $(t, s)$ is dominated by (or ties) [`6604a380`](../submissions/6604a380.md) $= (9.6618, 8.486)$.
   - Otherwise, for all sufficiently large $n$ with $L > 1$, $\mathcal{A}$ only invokes routines in $\{D, S, R14\}$, every one of which has runtime exponent $\ge 66/5 = 13.2$ and memory exponent $\ge 4$, so $(t, s)$ is dominated by (or ties) [`322d7551`](../submissions/322d7551.md) $= (66/5, 4)$.

## Quantitative Consequence

- The two live submissions [`322d7551`](../submissions/322d7551.md) (`R14`) and [`6604a380`](../submissions/6604a380.md) (`K`) **completely saturate** the Pareto frontier attainable by black-box wrappers around `rules.md`.
- Every strictly new non-dominated Pareto point (including our active `(127/12, 25/3)` lead [continuous-wronskian-schedule-25-over-3.md](../leads/continuous-wronskian-schedule-25-over-3.md)) **must** open the white box and provide a complete self-contained proof of its large-cofactor solver inside `submission/proof.md`!
