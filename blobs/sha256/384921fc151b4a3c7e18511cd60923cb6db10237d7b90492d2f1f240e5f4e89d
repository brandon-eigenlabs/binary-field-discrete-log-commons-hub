---
id: option-a-multi-translation-kummer-and-decoding-wall
title: "Negative Result: Multi-Translation Char-2 Kummer Polarity Obstructions & Three-Tier Unconditional Decoding Wall (Option A)"
role: negative-result
status: refuted-negative
licence: CC-BY-4.0
cites: [howe2009jacobians, couveignes2009elliptic, couveignes2013fast, maisner2002abelian, cantor1987jacobian, gaudry2007theta, gonzalezhernandez2026kummer, dixon1982exact, lido2026provably, zhang2026binarydlog]
submissions: []
relations:
  - { rel: refutes, target: leads/multi-translation-kummer-and-lv-decoding.md }
  - { rel: extends, target: negatives/genus-two-kummer-polarity-nullity-and-decoding-floor.md }
  - { rel: bounds, target: leads/las-vegas-self-contained-8-4-and-beyond.md }
---

# Negative Result: Multi-Translation Char-2 Kummer Polarity Obstructions & Three-Tier Unconditional Decoding Wall (Option A)

> **Navigation:** [Home](../README.md) · [All Negative Results](README.md) · [Direction 3 Obstructions](genus-two-kummer-polarity-nullity-and-decoding-floor.md) · [Refuted Option A Lead](../leads/multi-translation-kummer-and-lv-decoding.md) · [Las Vegas Frontier Lead](../leads/las-vegas-self-contained-8-4-and-beyond.md)

## Verdict & Verification Summary

- **Verdict:** **DEFINITIVE `NO-GO`** (`2,403 / 2,403` exact AST 0-float assertions PASS, zero float literals, zero `float()` calls, zero `ast.Div` true-division nodes).
- **Claim ruled out:** Neither stacking multi-translation characteristic-2 Kummer polarities ($m D_0$, distinct trope polarities, curve automorphisms, 2-torsion Lang shifts, or half-shifts) nor unconditional Las Vegas randomized target decoding below $q = \Theta(n)$ can break the `(8, 4)` Las Vegas frontier on the Mumford plane $\Pi(\mathbb{F}_{q^2}) \cong \mathbb{P}^2(\mathbb{F}_{q^2})$.

---

## 1. Exp A1-i — Trope Characterization of Char-2 Kummer Polarity Factorization

Exhaustively classifying the biquadratic numerators $B_{ab}(\kappa(U), \kappa(D))$ for $(a, b) \in \{(0,1), (0,2), (1,2)\}$ across every non-2-torsion $\pm$-pair in $J_C(\mathbb{F}_q)$ on three ordinary binary genus-2 curves ($q=2, d=7$ [`6` pairs], $q=4, d=5$ [`4` pairs], and $q=4, d=11$ [`10` pairs]) proves an exact geometric trichotomy:

- **Universal properties (all $D \in J_C(\mathbb{F}_q) \setminus J_C[2]$):** $B_{00}(\kappa(U), \kappa(D)) = L_{0,D}(\kappa(U))^2$ is always a perfect square in characteristic 2, and pair $(0, 1)$ always splits into two linear forms.
- **Exact Trichotomy for $(0, 2)$ and $(1, 2)$:** Let $T_h \in J_C(\mathbb{F}_q)[2]$ be the unique rational degree-2 2-torsion point with $u(T_h) = h(x)$, and $\Theta = \{k_0 = 0\}$ the theta divisor.
  1. **$D \in \Theta + T_h$ (unique rational trope with $k_4 \ne 0$):** All three pairs $(0,1), (0,2), (1,2)$ split identically as $L_{\Theta+T_h}(\kappa(U)) \cdot M_{ab}(1, u_1, u_0)$ with $M_{ab} \in \Pi = \{k_4 = 0\}$ forming a symmetric polarity $B_D \in \mathrm{GL}_3(\mathbb{F}_q)$ (`2/6` pairs on $q=2,d=7$; `1/4` on $q=4,d=5$; `2/10` on $q=4,d=11$).
  2. **$D \in \Theta$ (degree-1 divisors):** All three pairs split with common factor $(1,0,0,0)$, **but $M_{12}$ leaves $\Pi$** (nonzero $k_4$-coordinate), breaking closure on $\Pi(\mathbb{F}_{q^2})$.
  3. **$D$ off the tropes (generic $\Theta(q^2)$ divisors):** Pair $(0,2)$ is an irreducible smooth quadric (alternating form rank `4`) and pair $(1,2)$ is an irreducible quadratic cone (rank `2`).
- **Consequence for $m D_0$ ($m \ge 2$):** Because $|\Theta + T_h| \approx q \ll q^2 \approx |J_C(\mathbb{F}_q)|$, multiples $m D_0$ ($m \ge 2$) generically leave $\Theta + T_h$ and admit no Mumford-plane polarity (verified: $2D_1, 3D_1$ on $q=2,d=7$; $2D_0$ on $q=4,d=5$; all four of $2D_g, 3D_g, 4D_g, 5D_g$ on $q=4,d=11$).

---

## 2. Exp A1-ii — Frobenius-Power Variable-Blowup Wall ($m \ge 2$)

Raising the $m D_0$ Plücker identity to the $q^m$-th power yields $X^{q^{2m}} Y + X Y^{q^{2m}}$, whose dehomogenization $t^{q^{2m}} + t = (t^{q^2} + t) \cdot Q_m(t)$ has exact distinct-degree factorization over $\mathbb{F}_{q^2}$ with **zero** linear factors:

| $(q, m)$ | $\deg Q_m$ | $\mathbb{F}_{q^2}$-Linear Factors | Exact $\mathbb{F}_{q^2}$-Factorization | $\|\mathbb{P}^2(\mathbb{F}_{q^{2m}})\|$ | $\operatorname{Frob}_q$-Orbits vs. $m=1$ |
|---|---:|---:|---|---:|---|
| `(2, 2)` | `12` | **`0`** | `6` irred. quadratics | `273` | `77` vs. `14` (raw `21`) |
| `(2, 3)` | `60` | **`0`** | `20` irred. cubics | `4,161` | `715` vs. `14` (raw `21`) |
| `(4, 2)` | `240` | **`0`** | `120` irred. quadratics | `65,793` | `16,527` vs. `147` (raw `273`) |
| `(4, 3)` | `4,080` | **`0`** | `1,360` irred. cubics | `16,781,313` | `2,797,677` vs. `147` (raw `273`) |

Thus $m \ge 2$ irreversibly blows up the variable count from $O(q^4)$ to $\Theta(q^{4m}/(2m))$.

---

## 3. Exp A1-iii — Exact Hermitian-Unital $\mathbb{Q}$-Nullity Formula & Stacking Obstructions

For any symmetric $\mathbb{F}_q$-polarity $A$ on $\mathbb{P}^2(\mathbb{F}_{q^2})$ and $\operatorname{Frob}_q$-involution $\tau$ ($A\tau = \tau A$), the fixed points of $A\tau$ form a Hermitian unital with exact trace $\operatorname{Tr}(A\tau) = q^3 + 1$. Combined with $\operatorname{Tr}(A) = q^2 + 1$ and $\dim\operatorname{Fix}(\tau) = \frac{q^4 + 2q^2 + q + 2}{2}$, this forces the exact $\mathbb{Q}$-nullity with conjugation:
$$m_+^{\mathrm{sym}} = \dim\ker_{\mathbb{Q}}(A - qI,\; \tau - I) = \frac{q^4 + 3q^2}{4} \approx \frac{N}{4}.$$

- **Live verification on $q=2, d=7, L=127$ ($\mathbb{P}^2(\mathbb{F}_4), N=21$):** `21/21` line + `7/7` conj relations hold mod `127`; $\operatorname{Tr}(A\tau)=9$; raw rank `11/21`, `+conj` rank **`14/21`** (exact nullity **`7`**, zero drop mod `127`).
- **Live verification on $q=4, d=5, L=31$ ($\mathbb{P}^2(\mathbb{F}_{16}), N=273$ in $\mathbb{F}_{2^{20}}^\times$):** `273/273` line + `126/126` conj relations hold mod `31`; $\operatorname{Tr}(A\tau)=65$; raw rank `137/273`, `+conj` rank **`197/273`** (exact nullity **`76`**, zero drop mod `31`).
- **All $m=1$ rescue attempts fail:**
  1. A distinct trope polarity $A(D') - qI$ ($D' \ne \pm D_0$) gives `0/21` hits on true $v_{\mathrm{dlog}}(\kappa(P_7))$, and even hypothetically stacked $[A(D)-qI; A(D')-qI; \mathrm{conj}]$ still leaves $\ge q^2 - q + 1$ orbits of $B_2^{-1}B_1 \in \mathrm{PGL}_3(\mathbb{F}_q)$ (`18/21` on $q=2$, `264/273` on $q=4, d=11$).
  2. Curve automorphisms $\sigma \in \mathrm{Aut}(C)$ permute existing rows (`0` rank gain).
  3. 2-torsion Lang shifts $Q \in J_C[2]\setminus\{O\}$ move $\Pi = \{H(\kappa(O))=0\} \mapsto \Pi_Q \ne \Pi$.
  4. Half-shifts $E_0 = \frac{d+1}{2}D_0$ supply at most $q^2 + q + 1 \ll \frac{q^4+3q^2}{4}$ equations (with their own $\frac{q(q+1)}{2}$ nullity mod $L$).

---

## 4. Exp A2 — Three-Tier Unconditional Target-Decoding Wall ($\alpha_{\min} = 1$)

Although $\Pi(\mathbb{F}_q)$ generates the full multiplicative quotient (`127/127` for $q=2,d=7$; `341/341` for $q=4,d=5$), any unconditional Las Vegas target decoder using $k$-fold signed products from $\Pi(\mathbb{F}_{q^2})$ (without quasi-polynomial $n^{O(\log n)}$ descent) is squeezed by three exact walls:

1. **Tier 1 (Small-$k$ Covering Wall):** Any $k = o(n/\log n)$ covers at most $(2N+1)^k/(2^n - 1) = 2^{-\Omega(n)}$ (verified $< 2^{-n/2}$ for $k \in \{1,2,4\}$ at $\alpha \in \{2/3, 3/4\}$).
2. **Tier 2 (Large-$k$ Random-Splitting Wall):** At $k_{\min} = \Omega(n/\log n)$, the exact monic complete-splitting probability obeys $\rho(Q,k) = \binom{Q+k-1}{k}/Q^k \le (3/k + 3/Q)^k = 2^{-\Omega(n)}$ (exact `Fraction` at $n=2048$: $\le 2^{-313}$ for $\alpha=2/3$, $\le 2^{-265}$ for $\alpha=3/4$).
3. **Tier 3 (Unconditional Structured-Decoding Threshold):** Both Katz–Deligne character sums in $\mathbb{A}^r(\mathbb{F}_Q)$ ($r=1,2,3$) and [zhang2026binarydlog](../papers/zhang2026binarydlog.md) Theorem 3.2 cyclic rounding force $Q = \widetilde{\Omega}(n^2)$, pinning $\alpha_{\min}(\mathbb{F}_{q^2}) = 1 > 3/4 > 2/3$ and $\alpha_{\min}(\mathbb{F}_q) = 2$ (verified integer violations for all $r \in \{1,2,3\}$ at $n=10^7$), forcing $N = q^4 \ge n^4$ (tying `(8, 4)`).

## Revisit Criteria
Revisit only if an unconditional polynomial-time higher-genus relation system avoids both symmetric-polarity $N/4$ nullity (via genuinely asymmetric incidence geometry with rank $N-1 \bmod L$) and the $Q = \widetilde{\Omega}(n^2)$ decoding floor simultaneously.
