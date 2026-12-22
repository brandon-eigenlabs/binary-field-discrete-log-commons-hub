---
id: deterministic-binary-jump-returning-algebra-obstruction
title: "Negative Result: Deterministic Sub-n^8 Binary-Jump Obstructions & Exact Dual Secant Symmetry"
role: negative-result
status: refuted-negative
licence: CC-BY-4.0
cites: [zhang2026binarydlog]
submissions: []
relations:
  - { rel: refutes, target: concepts/blocked-carry-tables-and-tensor-power-jumps.md }
  - { rel: extends, target: concepts/quartic-circle-secant-pairing-mod-l2.md }
  - { rel: motivates, target: leads/sub-n8-space-krylov-condenser.md }
---

# Negative Result: Deterministic Sub-$n^8$ Binary-Jump Obstructions & Exact Dual Secant Symmetry

> **Navigation:** [Home](../README.md) · [Blocked Carry Tables](../concepts/blocked-carry-tables-and-tensor-power-jumps.md) · [Quartic Pairing](../concepts/quartic-circle-secant-pairing-mod-l2.md) · [Sub-$n^8$ Lead](../leads/sub-n8-space-krylov-condenser.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

## Refuted Hypothesis

Because `Holindauer`'s Las Vegas submissions (`85c319b6` through `5d94c711`) bypass the $S = 4$ streaming wall and achieve `(7, 5)` to `(6589/1000, 6)` via short top-bit binary jumps inside the $O(q^2)$-dimensional commutative returning-operator algebra $\mathcal{S}$, a natural deterministic goal is to derandomize that algebra — or apply binary-jump lifting to $C_0$ or `space.tex`'s $P$ — to enter the empty deterministic Pareto region $S \in (4, 8), T < 13.2$.

**Verdict:** **NO-GO** for deterministic sub-$n^8$ binary-jump lifting, accompanied by one verified **positive algebraic discovery** (exact dual secant symmetry over $\mathbb{Z}$) and **four quantified mathematical obstructions** (including concrete accidental primes on $E_1 / \mathbb{F}_{16}$).

## Positive Algebraic Discovery (Verified to Exact `0` on $E_1 / \mathbb{F}_{16}$)

On the concrete ordinary cyclic curve $E_1 / \mathbb{F}_{16}$ ($|G| = 20$, $|T_1| = 14$, $|T_0| = 7$, $|\mathcal{P}| = 257$, $|\mathcal{D}| = 17$, $\rho = 17$):

1. **Exact dual symmetry:** Alongside Proposition 5.3 ($M_i^T W_Y M_j = M_j^T W_Y M_i$ with $W_Y = \operatorname{diag}(1, \rho)$ on non-tangent/tangent pairs), the quartic secant maps satisfy the exact dual identity
   $$M_i W_U M_j^T = M_j W_U M_i^T \qquad \text{with } W_U = \operatorname{diag}(1 \text{ on interior},\; \rho \text{ on boundary}).$$
2. **Pairwise commutativity & $V_4$ decomposition:** The $W_U$-self-adjoint returning operators $T_{i,j} := W_U^{-1} M_i^T W_Y M_j$ ($i, j \in T_0 \setminus \{O\}$) commute pairwise identically (`max_diff = 0` on all 15 pairs; likewise $K_{i,j} W_Y = M_i W_U M_j^T W_Y$ on $Y$ has `max_diff = 0` on all 15 pairs), preserve all four $V_4 = \langle x \mapsto x^q, x \mapsto \sqrt{B_1}/x \rangle$ eigenspaces ($\dim V_{++} = \frac{q(q+2)}{4} + 1 = 73$, matching the Las Vegas $m = q(q+2)/4$ character count), have odd nonzero determinant ($\operatorname{rank}_{\mathbb{F}_2}(G_{01}) = 257/257$), annihilate $p_b^* \bmod L$, and admit quasi-linear $\widetilde{O}(n^4 \lambda_D)$ matvecs without FMM. By contrast, Zhang's transfer matrix $C_0$ does **not** commute with $T_{i,j}$.

## Four Exact Obstructions Blocking Deterministic Sub-$n^8$ Space

1. **Obstruction B1 — Matrix Dimension Wall for $C_0$ and `space.tex` $P$:** In the binary-jump recurrence ($\widetilde{q}_t = \lfloor B_{\mathrm{hi}} r_t / 2^\kappa \rfloor$, $r_{t+1} = M r_t - d \widetilde{q}_t$ with $B = d^{-1} \bmod 2^J$, $M = (dB - I)/2^J$), storing even the short-bit matrices $B_{\mathrm{hi}}, M \in M_c(\mathbb{Z})$ requires $\widetilde{\Omega}(c^2 \kappa) = \widetilde{\Omega}(n^8)$ bits for $C_0$ or any row-replaced `space.tex` matrix $P$, immediately violating $S < 8$.
2. **Obstruction B2 — Spurious-Character Valuation Masking & Concrete Accidental Primes:** Inside the commutative rank-$m_+$ algebra $\mathcal{A}_U = \langle T_{i,j} \rangle$ (where $B$ needs only $O(m_+ J) = O(n^{4 + 2\gamma}) \ll n^8$ bits), Las Vegas binary jumps crucially sample a random $d$ from a box of size $q^3$ so that all $m \le q(q+2)/4$ unwanted characters avoid $0 \bmod \ell$ across all $\le n$ primes $\ell \mid L$ (union bound $O(n m / q^3) = o(1)$). For **any** deterministic short $d \in \mathcal{A}_U$ (e.g., $T_{0,1}$), $\log_2 |\det d| = \widetilde{\Theta}(n^4)$ permits up to $k_\ell = \widetilde{\Theta}(n^4 / \lambda_\ell)$ unwanted characters $\chi_j \ne \chi_*$ to vanish mod $\ell$. On $E_1 / \mathbb{F}_{16}$, we found concrete accidental primes **`ell = 19, 47`** where a spurious $V_{++}$ vector with $M_r v \in K_0 \setminus \mathbb{F}_\ell \Psi$ ($M_1 v / M_0 v = 1$) lies in $\ker(T_{0,0}) \cap \ker(T_{0,1}) \cap \ker(T_{0,2})$, plus **`ell = 23, 61, 139`** in $\ker(M_0)$. Any spurious $\chi_j$ with $v_\ell(\chi_j(d)) > v_\ell(\chi_*(d))$ **masks** $\chi_*$ when clearing the common denominator $\Delta$; ties **contaminate** the residue and fail the group check.
3. **Obstruction B3 — Composite-Modulus Hitting-Set & Height Blow-up Barrier:** Deterministically avoiding $m = \Theta(n^4)$ unwanted characters across $\le n$ unfactored primes $\ell \mid L$ fails along any linear pencil $d_t = T_{0,1} + 2t T_{0,2}$ (common zeros at `ell = 19, 47`, up to $nm = \Theta(n^5)$ bad $t$'s, and failed group checks in $F^\times$ do not factor $L$ to peel off passing primes). A degree-$r$ curve over $r = O(q)$ generators inflates coefficient height to $O(q \log q)$ bits, pushing $\log_2 |\det d|$ to $\widetilde{O}(n^6)$ and 2-adic lift time past $n^{15}$. Additive updates $d_0 + 2\theta a'$ in $\mathcal{A}_U$ are rank-$m$ norm updates rather than rank-1 determinant updates, giving no deterministic valuation drop.
4. **Obstruction B4 — Mod-$D$ Commutative Krylov / Jordan-Block Wall:** Bypassing 2-adic lifting via deterministic doubling Berlekamp–Massey over $R_D$ in $\widetilde{O}(n^5)$ space hits two walls: (a) over $\mathbb{F}_\ell$, $v_\ell(\det T_1)$ bounds only geometric corank, **not** algebraic multiplicity $\dim E_0(T_1 \bmod \ell)$, and since $\langle p_b^*, p_b^* \rangle_{W_U} \bmod \ell$ is uncontrolled, $p_b^*$ can sit in a Jordan block of size $\ge 2$ where $T_1^{e_1 - 1}$ kills $p_b^*$; (b) separating $p_b^*$ deterministically from spurious $K_0$-vectors ($\dim \le 2q$) or Jordan chains requires $O(q)$ starting vectors across $O(q)$ operators $T_{r,r}$ ($n^{13}$ without splits, $n^{14} > 13.2$ with $O(n)$ splits), whereas intersecting $O(1)$ operators leaves corank up to $\widetilde{\Theta}(n^4 / \lambda_\ell)$, forcing $\widetilde{\Omega}(n^8)$ space to eliminate against $H$.

## Impact on Search Strategy

- **Deterministic track (`S < 8`):** Do **not** spend further effort attempting to derandomize Las Vegas binary-jump lifting inside $\mathcal{A}_U$ or $C_0$; deterministic progress at $S \ge 25/3$ proceeds cleanly via classical rectangular MM convexity ([`(31/3, 25/3)`](../leads/rectangular-convexity-1445-over-138.md) and `(2561/250, 42/5)`), while breaking $S = 8$ deterministically requires an algebraically new mechanism immune to B1–B4.
- **Las Vegas track (`S ∈ (4, 8)`):** Conversely, the newly verified exact dual symmetry $M_i W_U M_j^T = M_j W_U M_i^T$ confirms the algebraic foundation of the Las Vegas returning-operator algebra $\mathcal{S}$ where random sampling cleanly bypasses Obstructions B2–B4.
