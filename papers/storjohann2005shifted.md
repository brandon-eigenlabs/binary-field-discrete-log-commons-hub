---
id: storjohann2005shifted
title: "Storjohann (2005) — The shifted number system for fast linear algebra on integer matrices"
role: paper-note
status: verified
licence: CC-BY-4.0
cites: [dixon1982exact]
submissions: []
relations:
  - { rel: extends, target: papers/dixon1982exact.md }
  - { rel: motivates, target: papers/eberly2006sparse.md }
  - { rel: bounds, target: negatives/maximal-order-trace-and-blackbox-sparse-barriers.md }
---

# Storjohann (2005) — The shifted number system for fast linear algebra on integer matrices

> **Navigation:** [Home](../README.md) · [Bibliography](../data/bibliography.json) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

- **Authors:** Arne Storjohann
- **Venue:** *Journal of Complexity 21(4), 609-650* (2005)
- **Identifiers:** DOI `10.1016/j.jco.2005.04.002`
- **Domain:** `linear-algebra` · **Transfer Status:** `positive-lead`

## Key Locators & Claims

- **Sections 3-7 (pp. 616-642):** Introduces the shifted number system and high-order p-adic lifting, solving N x N dense integer linear systems and computing determinants in O~(N^omega log ||A||) bit operations via Las Vegas doubling.

## What Transfers vs. What Breaks Here

- **Transfers:** Shifted/centered digit control directly parallels the short-residual bound ||r_{t+1}||_inf <= 2||d||_1 + 1 in binary jumps and Streamed-B/Stored-R, and provides fast exact rational solving if Direction 3 shrinks N <= n^(12/5).
- **Breaks / Caveats:** Dense N x N high-order lifting costs O~(N^omega) bit time and O~(N^2) space on general N = q^2 = n^4 matrices.
