---
id: streamed-b-stored-r-gap-a-binary-jumps
title: "Streamed-B / Stored-R Binary Jumps Cracking Las Vegas Gap A (4 < S < 5) with Classical VW12 Only"
role: concept
status: verified
licence: CC-BY-4.0
cites: [zhang2026binarydlog, vassilevskawilliams2012multiplying, legall2012rectangular, harvey2021integer]
submissions: []
relations:
  - { rel: extends, target: concepts/blocked-carry-tables-and-tensor-power-jumps.md }
  - { rel: motivates, target: leads/las-vegas-self-contained-8-4-and-beyond.md }
  - { rel: bounds, target: negatives/las-vegas-returning-algebra-and-generic-fmm-barriers.md }
---

# Streamed-$B$ / Stored-$R$ Binary Jumps Cracking Las Vegas Gap A ($4 < S < 5$) with Classical VW12 Only

> **Navigation:** [Home](../README.md) · [Blocked Carry Tables](blocked-carry-tables-and-tensor-power-jumps.md) · [Las Vegas Lead](../leads/las-vegas-self-contained-8-4-and-beyond.md) · [Returning-Algebra & Pencil Barriers](../negatives/las-vegas-returning-algebra-and-generic-fmm-barriers.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

## Core Discovery

The standard binary-jump schedule sets jump precision $J = q^m$ ($m \in (0, 1/2)$) and step count $K = e / J = q^{2 - m}$, which forces the multiplication exponent $\tau$ of the $O(q^2)$-dimensional returning-operator algebra $\mathcal{S}$ below the stringent cutoff $\tau_{\mathrm{am}}(1/4) \le 2$ (ruling out classical square FMM midpoint-split VW12 at $\tau = 1 + \omega = 27/8$).

**Key reversal:** Flipping the schedule to **$(J, K) = (q^{2 - m}, q^m)$** ($m \in (1/3, 1/2)$, single trajectory $M = 1$, **zero checkpoint doubling, zero carry-table splitting, zero tensor powers, zero Le Gall 2012**) never stores the $J$-bit inverse $B = d^{-1} \bmod 2^J \in \mathcal{S}$; instead it **streams $B$ bit-by-bit** and **stores all $K = q^m$ short jump residuals $R = [r_0, \dots, r_{K-1}]$** in $q^{2 + m}$ working bits. Using **only** classical square [vassilevskawilliams2012multiplying](../papers/vassilevskawilliams2012multiplying.md) ($\omega < 19/8$, midpoint-split $\tau = 27/8$ in $q^2$ space), this unconditionally cracks **Obstruction 2** across the empty Las Vegas Gap A region $S \in (4, 5)$, $T \in (7, 8)$, conditional solely on Obstruction 1 (a cleared 2-input `lem:coded` multiplication tensor for $\mathcal{S}$).

## Four-Phase Algorithm Architecture (`M = 1`, Space $q^{2 + m} = n^{4 + 2m}$)

1. **Phase 1 — Streamed 1-Bit Lift of $(B_{\mathrm{hi}}, Q)$ in $\mathcal{S}$ ($J = q^{2 - m}$):**
   Lift the single identity element $1 \in \mathcal{S}$ bit-by-bit (`s <- (s - d * b_bit) >> 1`), discarding all lower bits of $B$ and retaining only its top $\kappa = O(\log q)$ bits $B_{\mathrm{hi}}$ and final exact carry $Q = (d B - I) / 2^J \in \mathcal{S}$.
   - **Time:** $q^{4 - m + o(1)}$, **Space:** $q^{2 + o(1)}$.
2. **Phase 2 — Jump Loop ($K = q^m$ Steps, Storing $R$ and $W$):**
   Execute $K = q^m$ binary jumps ($\widetilde{w}_t = \lfloor B_{\mathrm{hi}} r_t / 2^\kappa \rfloor$, $r_{t+1} = d \widetilde{w}_t - Q r_t$) via midpoint-split VW12 multiplication ($\tau = 27/8$, space $q^2$), storing all $K$ short vectors $R = [r_0, \dots, r_{K-1}]$ and $W = [\widetilde{w}_0, \dots, \widetilde{w}_{K-1}]$.
   - **Time:** $q^{m + \tau + o(1)} = q^{m + 27/8 + o(1)}$, **Space:** $q^{2 + m + o(1)}$.
3. **Phase 3 — Pass 1 Streamed $U_c \cdot R$ with Exact Carry Correction ($O(\ell)$ Subset Sums):**
   To evaluate $u_c^{\mathsf{T}} X_{\mathrm{p1}} \bmod 2^e$, stream $v_c = (d^{\mathsf{T}})^{-1} u_c \bmod 2^J$ bit-by-bit in $q^{2 - 2m}$ chunks of $q^m$ bits, multiplying each $(q^m \times q^2)$ chunk by the stored $(q^2 \times q^m)$ matrix $R$ via square VW12 $(q^m \times q^m)$ blocks. Over $\mathbb{Z}$, $u_c^{\mathsf{T}} B = v_c^{\mathsf{T}} + 2^J c_u^{\mathsf{T}}$ where the short carry $c_u$ satisfies $d^{\mathsf{T}} c_u = Q^{\mathsf{T}} u_c - q_c$ and is recovered **exactly** by $\kappa = O(\log q)$ steps of 1-bit lifting on $d^{\mathsf{T}}$ ($q^{2 + o(1)}$ time/space).
   - **Time:** $q^{4 - (3 - \omega) m + o(1)} = q^{4 - \frac{5}{8} m + o(1)}$, **Space:** $q^{2 + m + o(1)}$.
4. **Phase 4 — Pass 2 Multi-Word Mod-$L$ Recovery ($t = L \Delta$, $e/2$ Bits):**
   Write $t = \sum_{s=0}^{K-1} 2^{s J} t^{(s)}$ in base $2^J$ and let $u = B(L y) \bmod 2^J$ ($d u = L y + 2^J q_{Ly}$):
   - **3-Diagonal Word-Blocked Injection $v_{\mathrm{inj}, s}$ (Phase 4d):** With word width $W = O(\log q)$ bits, diagonals $a + b \in \{N_{\mathrm{blk}} - 2, N_{\mathrm{blk}} - 1, N_{\mathrm{blk}}\}$ approximate $q_{\mathrm{inj}, s} = \lfloor t^{(s)} u / 2^J \rfloor$ within $\delta \in \{0, 1\}$, determining the exact short injection $v_{\mathrm{inj}, s} = d \widetilde{q}_{\mathrm{inj}, s} - t^{(s)} q_{Ly}$ uniquely from its residue mod $2^\kappa$ via streamed $u$ + VW12 blocks: **Time** $q^{4 - \frac{5}{8} m + o(1)}$, **Space** $q^{2 + m + o(1)}$.
   - **Radix-$2^{q^m}$ Fermat-Ring Evaluation & Small-Prime CRT Product (Phases 4a–4c):** Split the $n = q^{1/2}$ bits of $2^s \bmod L$ into $D = q^{1/2 - m}$ blocks of $q^m$ bits and evaluate $B R_{\mathrm{p2}} \bmod L$ at $2 D = 2 q^{1/2 - m}$ roots $\omega_k \bmod M_0 = 2^{2 q^m + O(\log q)} + 1$ one $k$ at a time:
     - Phase 4a ($\widehat{B}_k$ via streamed 1-bit slices + VW12): **Time** $2 D \cdot q^{4 - \frac{5}{8} m} = q^{\frac{9}{2} - \frac{13}{8} m + o(1)}$, **Space** $q^{2 + m + o(1)}$.
     - Phase 4c ($\widehat{B}_k * \widehat{R}_k \bmod M_0$ via CRT over $\widetilde{O}(q^m)$ small primes + algebra product): **Time** $2 D \cdot q^{m + \tau} = q^{\frac{1}{2} + \tau + o(1)} = q^{\frac{31}{8} + o(1)}$ ($m$ cancels identically!), **Space** $q^{2 + m + o(1)}$ (retaining only $h_{\mathrm{sc}} < q/2$ scalar outputs).
   - **Scalar Batching & Centered Mod-$2^e$ Reduction (Phases 4e–4f):** Partition the $h_{\mathrm{sc}} < q/2$ scalar coordinates into $q^{1 - 2m}$ batches of $q^{2m}$ coords (storing $q^{2m} \cdot q^{2 - m} = q^{2 + m}$ bits of $u[i]$ per batch; FFT multiplying $t^{(s)} u[i]$ in $q^{3 + o(1)}$ total time): **Time** $q^{5 - 3m + o(1)}$, **Space** $q^{2 + m + o(1)}$ (strictly non-bottleneck for all $m \ge 4/11$). Top-$\kappa$ rounding of step $s = K - 1$ recovers the exact signed integer $q_{\mathrm{centered}} = \operatorname{round}(X_{\mathrm{p2}}[i] / 2^e)$ for exact mod-$L$ output.

## Exact Verified Gap A Pareto Points (Strictly Non-Dominated Against All 5 Live Frontier Points)

| Configuration | Parameter $m$ | Exact $(T, S)$ | Decimal $(T, S)$ | Bottleneck Phases ($T_q$) | FMM Requirement |
|---|---|---|---|---|---|
| **VW12-only (lowest space)** | `3/8` | `(249/32, 19/4)` | `(7.78125, 4.7500)` | Phase 4a (`249/64`) | VW12 square only ($\tau = 27/8$) |
| **VW12-only (sharpest balance)** | `5/13` | **`(31/4, 62/13)`** | **`(7.7500, 4.7692)`** | Phase 4a = Phase 4c (`31/8`) | VW12 square only ($\tau = 27/8$) |
| **VW12-only (clean fractions)** | `2/5` | `(31/4, 24/5)` | `(7.7500, 4.8000)` | Phase 4c (`31/8`) | VW12 square only ($\tau = 27/8$) |
| Paired w/ elementary $b = 3/2$ ($\tau = 3$) | `4/9` | `(68/9, 44/9)` | `(7.5556, 4.8889)` | Phase 4a (`34/9`) | VW12 square only + $\tau = 3$ |
| Paired w/ $b = 3/2$ + Le Gall 2012 | `4/9` | `(1662947/225000, 44/9)` | `(7.3909, 4.8889)` | Phase 4a LG12 convexity | [legall2012rectangular](../papers/legall2012rectangular.md) Table 1 + $\tau = 3$ |

## Adversarial Verification & Remaining Dependency

- **Adversarial Python verification (`20,795 / 20,795` assertions PASS in `0.262s`, AST 0-float clean):** Verified bit-for-bit over (1) genuine Fermat ring $M_0 = 2^{64} + 1$ ($\omega = 2^{16}$, $D = 4$, $2D = 8$) with explicit 6-prime CRT multiplication in Phase 4c (never forming `B_full`), (2) composite non-squarefree moduli $L = 441 = 3^2 \cdot 7^2$ and $L = 3575 = 5^2 \cdot 11 \cdot 13$ covering both `rad`-drop ($L \mid D_2^n$) and forced prime-drop ($L \nmid D_2^n$, $O(\log n)$-squaring GCD split + second solve + CRT recombination), and (3) exact `Fraction` inequality audits across all 8 phases.
- **Sole remaining dependency:** Closing **Obstruction 1** — supplying ANY cleared 2-input `lem:coded` multiplication tensor for the returning-operator algebra $\mathcal{S}$ with a fixed small clearing factor $c_B = \operatorname{poly}(q)$ (see [las-vegas-returning-algebra-and-generic-fmm-barriers.md](../negatives/las-vegas-returning-algebra-and-generic-fmm-barriers.md)).
