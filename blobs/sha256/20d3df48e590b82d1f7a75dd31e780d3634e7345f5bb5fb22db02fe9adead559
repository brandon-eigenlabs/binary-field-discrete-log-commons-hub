---
id: dixon1982exact
title: "Dixon (1982) — Exact solution of linear equations using p-adic expansions"
role: paper-note
status: verified
licence: CC-BY-4.0
cites: []
submissions: []
relations:
  - { rel: motivates, target: papers/storjohann2005shifted.md }
  - { rel: motivates, target: papers/eberly2006sparse.md }
  - { rel: bounds, target: negatives/maximal-order-trace-and-blackbox-sparse-barriers.md }
---

# Dixon (1982) — Exact solution of linear equations using p-adic expansions

> **Navigation:** [Home](../README.md) · [Bibliography](../data/bibliography.json) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

- **Authors:** John D. Dixon
- **Venue:** *Numerische Mathematik 40(1), 137-141* (1982)
- **Identifiers:** DOI `10.1007/BF01459082`
- **Domain:** `linear-algebra` · **Transfer Status:** `deployed`

## Key Locators & Claims

- **Sections 2-3 (pp. 137-140):** Computes the exact rational solution x = A^(-1) b of an N x N nonsingular integer system by lifting one p-adic digit per step via r_{k+1} = (r_k - A x_k)/p and rational reconstruction.

## What Transfers vs. What Breaks Here

- **Transfers:** Deployed directly in our unconditional (8, 4) Las Vegas proof (archived in overview/02-unconditional-las-vegas-8-4-proof.md) and in 1-bit streamed lifting of (B_hi, Q) in Streamed-B/Stored-R; if Direction 3 shrinks N below n^3 (q <= n^(3/2)), plain Dixon immediately reaches (6, 3) and dominates the entire live Las Vegas frontier.
- **Breaks / Caveats:** On a fixed N = q^2 = n^4 system with O~(N)-time matvec, 1-bit Dixon lifting cannot drop below (8, 4).
