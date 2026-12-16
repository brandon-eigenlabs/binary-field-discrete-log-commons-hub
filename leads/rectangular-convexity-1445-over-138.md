---
id: rectangular-convexity-1445-over-138
title: "Lead: Tightening Runtime at S = 25/3 to (1445/138, 25/3) via Rectangular Convexity"
role: lead
status: proof-obligation
licence: CC-BY-4.0
cites: [vassilevskawilliams2012multiplying, legall2012rectangular, zhang2026binarydlog]
submissions: [6604a380-3e7d-4902-a3f1-2be3a9bc13d8]
relations:
  - { rel: extends, target: leads/continuous-wronskian-schedule-25-over-3.md }
  - { rel: derives-from, target: papers/legall2012rectangular.md }
  - { rel: derives-from, target: papers/vassilevskawilliams2012multiplying.md }
---

# Lead: Tightening Runtime at $S = 25/3$ to `(1445/138, 25/3)` via Rectangular Convexity

> **Navigation:** [Home](../README.md) · [Leads Data](../data/leads.json) · [Parent Lead `(127/12, 25/3)`](continuous-wronskian-schedule-25-over-3.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

## Hypothesis

In [continuous-wronskian-schedule-25-over-3.md](continuous-wronskian-schedule-25-over-3.md), the unique worst-case bottleneck reaching $127/12 \approx 10.5833$ at peak space $S = 25/3$ is the Regime-2 displacement expansion multiplying $(c \times 2 b_0) \times (2 b_0 \times c)$ at $\lambda = n$, where $c = \Theta(n^4)$ and $b_0 = c / t_0 = \Theta(n^{10/3})$ (rectangular aspect ratio $\beta = \frac{10/3}{4} = \frac{5}{6}$). Square-blocking into $t_0^2$ products of size $b_0 \times b_0$ leaves rectangular speedups unused. Applying classical rectangular matrix-multiplication convexity

$$\omega(1, \beta, 1) \le 2 + (\omega - 2)\,\frac{\beta - \alpha}{1 - \alpha}, \qquad \beta \in [\alpha, 1],$$

with $\omega < 19/8$ ([vassilevskawilliams2012multiplying](../papers/vassilevskawilliams2012multiplying.md)) directly sharpens the runtime exponent at **unchanged** working space $S = 25/3$:

| Classical Rectangular Input | $\alpha$ or Direct Bound | $\omega(1, 5/6, 1)$ Upper Bound | Total Runtime $T = \frac{4}{3} + 4\,\omega(1, 5/6, 1)$ |
|---|---|---|---|
| Square blocking (baseline lead) | $\alpha = 0$ (square blocks) | $1/3 + (5/6)\cdot(19/8) = 111/48$ | `127/12` $\approx 10.5833$ |
| Le Gall (FOCS 2012, linear convexity) | $\alpha \ge 3/10$ ($\alpha > 0.30298$) | $16/7 \approx 2.2857$ | `220/21` $\approx 10.4762$ |
| Le Gall & Urrutia (SODA 2018, linear convexity) | $\alpha \ge 31/100$ ($\alpha > 0.31389$) | $1261/552 \approx 2.2844$ | **`1445/138` $\approx 10.4710$** |
| Le Gall (FOCS 2012, direct Table 1 interpolation) | $\omega(1, 0.80, 1) < 2.22479$, $\omega(1, 0.85, 1) < 2.26083$ | $< 2.24882$ | $\approx 10.3286$ |

*(Note: As documented in [papers/legall2012rectangular.md](../papers/legall2012rectangular.md), FOCS 2012 proved $\alpha > 0.30298$ plus Table 1, while SODA 2018 proved $\alpha > 0.31389$, supplying $\alpha \ge 31/100$ for the exact rational fraction `1445/138`.)*

## Proof Obligations & Verification Protocol

1. **Exact exponent audit across all $\lambda \in [n^{1/3}, n]$:** For $\lambda = n^\ell$ ($\ell \in [1/3, 1]$), $d = (\ell + 1/3)/2$, $\beta(\ell) = (4 - d)/4 = 1 - d/4 \in [5/6, 11/12]$, verify that $1 + (d - 1/3) + 4 \omega(1, \beta(\ell), 1)$ is monotonically increasing in $\ell$ and attains its unique maximum at $\ell = 1$ ($\beta = 5/6$), giving $1445/138$ for $\alpha = 31/100$ (and $220/21$ for $\alpha = 3/10$).
2. **Uniform rectangular bilinear search:** Prove that enumerating rational rectangular bilinear formulas of ratio $6:5:6$ (or tensor-product combinations of square and $\langle m, m^\alpha, m \rangle$ formulas) up to description length $\lfloor \log_2\log_2(n + 4) \rfloor$ preserves fixed-tape uniformity, denominator coprimality ($< 12c$), and the $\widetilde{O}(n^{25/3})$ peak working-space envelope.

## Stop Criteria

Pursue as a clean Edition-003 follow-up once `(127/12, 25/3)` passes hosted `llm-verifier` evaluation; abandon only if a tighter sub-$n^8$ space algorithm supersedes the $S = 25/3$ branch first.
