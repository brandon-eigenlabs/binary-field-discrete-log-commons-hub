---
id: harvey2021integer
title: "Harvey & van der Hoeven (2021) — Integer multiplication in time O(n log n)"
role: paper-note
status: verified
licence: CC-BY-4.0
cites: []
submissions: []
relations:
  - { rel: bounds, target: concepts/block-toeplitz-approximant-generalized-inverse.md }
  - { rel: bounds, target: concepts/two-adic-bitstream-and-mixed-plane-lifts.md }
  - { rel: motivates, target: leads/continuous-wronskian-schedule-25-over-3.md }
---

# Harvey & van der Hoeven (2021) — Integer multiplication in time $O(n \log n)$

> **Navigation:** [Home](../README.md) · [Bibliography](../data/bibliography.json) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

- **Authors:** David Harvey, Joris van der Hoeven
- **Venue:** *Annals of Mathematics* 193(2), pp. 563–617 (2021)
- **Identifiers:** DOI `10.4007/annals.2021.193.2.4` · [Annals PDF](https://annals.math.princeton.edu/2021/193-2/p04)
- **Transfer Status:** `positive-lead`

## Key Locators & Claims

- **Theorem 1.1 (p. 564):** Two $b$-bit integers can be multiplied in $O(b \log b)$ bit operations on a deterministic multitape Turing machine with a fixed finite number of tapes (and $O(b)$ working bits).

## What Transfers vs. What Breaks Here

- **Transfers:** Directly matches the fixed-tape deterministic Turing machine model of `rules.md`, establishing $\widetilde{O}(b)$ bit-step multiplication, Barrett reciprocal modular reduction, and Kronecker-packed polynomial/cyclic convolution across all Stage-1, Bluestein, and CRT subroutines (note that Schönhage–Strassen's $O(b \log b \log\log b)$ bound already suffices for identical Big-O polynomial growth exponents).
- **Breaks / Caveats:** Affects only polylogarithmic factors, which leave the polynomial growth exponents $(t, s)$ scored by `binary-dlog-scoring-v1` unchanged.
