---
id: contract-and-thresholds
title: "Benchmark Contract, Fixed-Tape Bit Model, Granted Premises, and Pareto Thresholds"
role: overview
status: verified
licence: CC-BY-4.0
cites: [zhang2026binarydlog, pohlig1978improved, harvey2021integer, amanov2026polynomials]
submissions: [322d7551-ad5e-4354-83f0-13b3ac3c06ea, 6604a380-3e7d-4902-a3f1-2be3a9bc13d8]
relations:
  - { rel: bounds, target: concepts/common-unit-scaled-logarithms.md }
  - { rel: bounds, target: negatives/blackbox-premise-mixing-and-subfield-limits.md }
  - { rel: motivates, target: leads/continuous-wronskian-schedule-25-over-3.md }
---

# Benchmark Contract, Fixed-Tape Bit Model, Granted Premises, and Pareto Thresholds

> **Navigation:** [Home](../README.md) · [Frontier Chronicle](01-frontier-chronicle.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

## 1. Mathematical Problem & Fixed-Tape Bit Model

The Yukon challenge **`eigenlabs/binary-field-discrete-log/main`** (source commit `e0348b3c1c0d6fdbbf8333af75d032bdad8aa276`) asks for **one uniform deterministic classical algorithm** solving the complete discrete logarithm and order problem in arbitrary binary fields:

- **Input ($n \ge 1$):** A monic irreducible polynomial $f \in \mathbb{F}_2[T]$ of degree $n$ and two nonzero elements $g, h \in F = \mathbb{F}_2[T]/(f)$ given in the power basis (increasing degree order, blocks of $n+1$, $n$, and $n$ bits).
- **Output (in binary):** Exact base order $e = \operatorname{ord}(g)$ **and** either the least integer $x \ge 0$ satisfying $g^x = h$, or a nonmembership flag $\bot$ together with a proof that $g^e = 1$ and $h^e \ne 1$.
- **Unrestricted Domain:** Every valid input must be handled uniformly, including $n = 1$, $g = 1$, proper subgroups, nonmembership, and prime degrees $n$. No generator, factorization of $M = 2^n - 1$, smoothness promise, advice string, randomness, quantum step, or cross-instance amortization is permitted.
- **Machine Model:** Deterministic multitape Turing machine with a **fixed finite number of tapes**, finite alphabet, read-only input tape, and write-only output tape.
  - $T(n)$ = worst-case bit steps across **all** phases (head movement, sorting/indexing, field construction, tables, preparation from scratch, recovery).
  - $S(n)$ = peak simultaneously live work-tape bits across all phases.

## 2. Pareto Objectives & Verifier Policies

Yukon minimizes the two polynomial growth exponents simultaneously:

$$t = \limsup_{n \to \infty} \frac{\log \max(1, F_T(n))}{\log n}, \qquad s = \limsup_{n \to \infty} \frac{\log \max(1, F_S(n))}{\log n},$$

where $T(n) = O(F_T(n))$ and $S(n) = O(F_S(n))$ hold **simultaneously on the same uniform machine** (`runtime_exponent` first, `memory_exponent` second). Equal exponents tie even when constants or $\operatorname{polylog}(n)$ factors differ; dominance requires $(t_1, s_1) \le (t_2, s_2)$ coordinatewise with strict inequality on at least one axis.

### Hosted Verifier Rules (`verifier.json`, `gpt-6-astra`)
- **`binary-dlog-validity-v1`:**
  - Accepts the four reference subroutines `D`, `S`, `R14`, `K` strictly as stated in `rules.md` when declared and charged in full.
  - **Rejects any additional unsupported nonstandard premise.** The hosted reviewer cannot retrieve external URLs or PDFs, so citing an unproved 2026 preprint (such as [amanov2026polynomials](../papers/amanov2026polynomials.md)) without a self-contained proof risks rejection.
  - Checks all edge cases ($n = 1$, $g = 1$, proper subgroups, nonmembership, exact order even on failure, least nonnegative solution, fixed-tape uniformity, and composite zero divisors).
  - Forbids mixing the runtime of one routine with the space of another, or claiming independent algorithms for the two bounds.
- **`binary-dlog-scoring-v1`:**
  - Requires exactly two scored claims (Claim 0 = `runtime`, Claim 1 = `memory`) in `submission/submission.json`, each with a reduced rational `numerator`/`denominator` pair and an exact 4-field `structured` Big-O record (`notation`, `resource`, `variable`, `bound`) matching both the claim statement and `submission/proof.md`.
  - No partial scoring; any discrepancy invalidates both claims.
  - `promotionMode` is `"manual"`, so a passing automated review (`status: "review"`, `judgment.valid: true`) remains `promotion_status: "unpromoted"` until manual promotion.

## 3. Granted Reference Premises (`rules.md`)

For $n \ge 4$, define $M = 2^n - 1$, $d = 2n$, $u = 2^{\lceil \log_2(32d) \rceil} = \Theta(n)$, and $q = u^2 = \Theta(n^2)$. Write $M = A L$ where $A$ collects the exact full prime powers of $M$ supported on primes $p \le 2q$, leaving $\gcd(A, L) = 1$. Given the input and this split, for $L > 1$ each granted subroutine from [zhang2026binarydlog](../papers/zhang2026binarydlog.md) returns $a, b \bmod L$ satisfying $a \equiv k \log_\gamma(g) \pmod L$ and $b \equiv k \log_\gamma(h) \pmod L$ for a conceptual primitive element $\gamma \in F^\times$ and an unknown common unit $k \in (\mathbb{Z}/L\mathbb{Z})^\times$:

| Premise | Zhang v1.3 Locator | Worst-Case Bit Time $T(n)$ | Peak Working Space $S(n)$ | Pareto Point $(t, s)$ |
|---|---|---|---|---|
| **Dense `D`** | §§2–7, eqs. (6.2), (7.2) | $\widetilde{O}(n^{14})$ | $\widetilde{O}(n^9)$ | $(14, 9)$ |
| **Streaming `S`** | §10, Theorem 10.1 | $\widetilde{O}(n^{14})$ | $\widetilde{O}(n^4)$ | $(14, 4)$ |
| **Selected-Row `R14`** | §14, Corollary 14.2 | $n^{66/5 + o(1)}$ | $\widetilde{O}(n^4)$ | $(66/5, 4) = (13.2, 4)$ |
| **Kernel `K`** | §15 Thm. 15.1 & §21 Cor. 21.1 | $n^{9.6618 + o(1)}$ | $\widetilde{O}(n^{8.486})$ | $(48309/5000, 4243/500)$ |

Using any premise as a black box requires charging its **entire** cost pair; see [blackbox-premise-mixing-and-subfield-limits.md](../negatives/blackbox-premise-mixing-and-subfield-limits.md) for why no black-box wrapper can produce a third non-dominated point beyond `R14` and `K`.

## 4. End-to-End Architecture & Pareto Landscape

```mermaid
flowchart LR
    Input["Input: f (deg n), g, h in F_2[T]/(f)"] --> Tiny{"n < 4?"}
    Tiny -->|Yes| Enum["Direct Enumeration O(1) steps"]
    Tiny -->|No| Split["Smooth Split M = 2^n - 1 = A * L (trial div <= P_max)"]
    Split --> Small["Small Prime Powers m = p^j: Pohlig-Hellman Linear Scan O(n^7), O(n^2) bits"]
    Split --> Large["Large Cofactor L > 1: Common-Unit Scaled Logs (a, b mod L)"]

    subgraph LargeSolvers ["Large-Cofactor Solver Regimes (Time t, Space s)"]
        D["Dense D: (14, 9) Baseline"]
        S["Streaming S: (14, 4)"]
        R14["Selected-Row R14: (66/5, 4) [Sub 322d7551]"]
        Lead["Active Lead tau=1/3 Wronskian: (127/12, 25/3)"]
        K["Adaptive Kernel K: (9.6618, 8.486) [Sub 6604a380]"]
    end

    Large --> LargeSolvers
    LargeSolvers --> Cong["Linear Congruence a*x = b (mod L), E_L = L / gcd(a, L)"]
    Small --> CRT["Incremental CRT + Exact Order e = E_L * prod E_p"]
    Cong --> CRT
    CRT --> Out["Output: e = ord(g), least x in [0, e) or (g^e=1, h^e!=1)"]
```

## 5. Key Parameter Thresholds in Self-Contained Solvers

When opening the black box to improve the Pareto frontier, four structural thresholds govern time and space simultaneously:

1. **Geometric matrix dimension:** $c = 2q^2 = \Theta(n^4)$ columns for the odd-determinant transfer matrix $C_0 = (q^3 + 1)I - qA$ (see [odd-determinant-transfer-and-split-rule.md](../concepts/odd-determinant-transfer-and-split-rule.md)).
2. **Smooth-split cutoff $P_{\max}$:** Raising trial division from $2q = \Theta(n^2)$ to $12c = 24q^2 = \Theta(n^4)$ still fits in $O(n^7)$ bit time and $O(n^2)$ working space while ensuring every prime $\ell \mid L$ exceeds $12c$ (needed both for deterministic folded Wronskian order-$\ge 12c$ search and for coprimality of rational bilinear matrix-multiplication denominators).
3. **Determinant weight budget:** $\log_2 |\det C_0| = \widetilde{O}(c) = \widetilde{O}(n^4)$ implies $\sum \lambda_D k_D = \widetilde{O}(n^4)$ across coprime terminal moduli, bounding the explicit kernel basis storage by $c k_D \lambda_D = \widetilde{O}(n^8)$ bits.
4. **Two-extraction fixed point $\tau = 1/3$:** Choosing continuous power-of-two block count $t_0(\lambda) = \Theta(\lambda^{1/2} n^{1/6})$ balances compact coefficient space $c^2 \lambda / t_0$, auxiliary-modulus space $c^2 n^\tau$, and grouped Wronskian window space $(c h / G_* + h^2)\lambda$ at the exact algebraic threshold $S = n^{8 + 1/3} = n^{25/3}$.
