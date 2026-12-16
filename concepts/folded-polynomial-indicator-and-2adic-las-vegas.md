---
id: folded-polynomial-indicator-and-2adic-las-vegas
title: "Folded Polynomial-Indicator Compression and Two-Pass 2-Adic Las Vegas Lifting"
role: concept
status: verified
licence: CC-BY-4.0
cites: [zhang2026binarydlog, harvey2021integer, jeannerod2018approximant, pohlig1978improved, waterhouse1969abelian, voloch1988cyclic]
submissions: []
relations:
  - { rel: extends, target: concepts/quartic-circle-secant-pairing-mod-l2.md }
  - { rel: extends, target: concepts/odd-determinant-transfer-and-split-rule.md }
  - { rel: extends, target: concepts/two-adic-bitstream-and-mixed-plane-lifts.md }
  - { rel: derives-from, target: papers/zhang2026binarydlog.md }
  - { rel: derives-from, target: papers/harvey2021integer.md }
  - { rel: motivates, target: leads/las-vegas-self-contained-8-4-and-beyond.md }
  - { rel: bounds, target: negatives/las-vegas-8-4-barriers-n4-n2-tisp.md }
---

# Folded Polynomial-Indicator Compression and Two-Pass 2-Adic Las Vegas Lifting

> **Navigation:** [Home](../README.md) · [Overview](../overview/00-contract-and-thresholds.md) · [Frontier Chronicle](../overview/01-frontier-chronicle.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

## Core Question or Claim

Whereas Zhang's deterministic algorithms (`D`, `S`, `R14`, `K`) pay either $O(n^{13.2\text{--}14})$ time at $O(n^{4+o(1)})$ space or $O(n^{8.33\text{--}9})$ space to get below $n^{11}$ time, the Las Vegas construction (`folding.tex`–`randomized.tex`, Zhang v1.3 Theorem 13.1) achieves **$O(n^{8+o(1)})$ expected bit time and $O(n^{4+o(1)})$ sure peak working bits simultaneously**, using **no fast matrix multiplication at all**. Its engine combines five tightly coupled mechanisms:

1. **Universal sub-field parameters without large-$n$ gaps** (`b = max(4, floor((log_2 l_0)/3))`),
2. **Coded polynomial-indicator evaluation (`lem:coded`)** over a $2$-adic Teichmüller ring with cyclic-carry dynamic programming,
3. **Affine-line rank-preserving folding (`lem:fold`)** and **Toeplitz compression** preserving row-module rank over all $\ell \mid L$ via Cauchy–Binet greedy minimum weight + Schwartz–Zippel,
4. **Two-pass $2$-adic carry lifting** with subset-sum stopped-EGCD rational reconstruction of $\Delta'$ and exact Bézout certification (zero error on every accepting trial),
5. **Cyclic-rounding `PM-Basis` interpolation** over $J = \mathbb{F}_{q^2}$ using only schoolbook matrix multiplication.

## Algebraic Mechanism

### 1. Universal Parameters for Every $n \ge 4$

Set $d = 2n$, $l_0 = \lceil \log_2((32d)^2) \rceil$, $b = \max(4, \lfloor (\log_2 l_0)/3 \rfloor)$, $a = 2^b$, $H = 2 \lceil l_0 / (2b) \rceil$, $l = bH$, $q = a^H = 2^l = n^{2+o(1)}$, and $s = 2^{l/2} = q^{1/2} \ge 32d$. Because $b \ge 4$, $a^6 \ge 2^{24}$ for $l_0 < 2^{15}$ and $a^6 \ge 2^{6(\log_2 l_0)/3 - 6} = l_0^2 / 64 > 1001 H + 2$ for $l_0 \ge 2^{15}$:
- The $\mathbb{F}_{a^6}$ evaluation-code alphabet strictly exceeds $m_0 + 1 + H$ for **every** $n \ge 4$,
- $q \ge 4096 n^2$, $3(4d+5) < s$, and the per-trial Las Vegas failure probability obeys $p_{\mathrm{fail}}(I) < \frac{4n}{q} \le \frac{1}{1024 n} < \frac{1}{2}$ for all $n \ge 4$.

### 2. Coded Polynomial-Indicator Sums (`lem:coded`)

Given $m_0 \le 1000 H$ bounded-degree polynomials $P_1, \dots, P_{m_0} \in k_0[x, y, t]$ ($k_0 = \mathbb{F}_a$) over $x, y$ of dimension $\le 2H + o(H)$ and an $O(l)$-bit integer array $v(x)$, we need all sums $S(y) = \sum_{x} v(x) \sum_t \mathbf{1}[P_1(x, y, t) = \cdots = P_{m_0}(x, y, t) = 0]$ in $q^{2+o(1)}$ bit time and $q^{2+o(1)}$ bits:
1. **Sign elimination & Teichmüller lifting:** Replace signed entries by nonnegative remainders modulo $2^\tau$ ($\tau = O(l)$), lift $k_0 \hookrightarrow S = (\mathbb{Z}/2^\tau \mathbb{Z})[T]/(\widetilde{f})$ via Hensel-lifted Teichmüller representatives, and encode the $m_0$-tuple $(P_1, \dots, P_{m_0})$ over an $\mathbb{F}_{a^6}$ Reed–Solomon evaluation code of distance $\ge H + 1$.
2. **Truncated $2$-adic indicator & power-sum transforms:** Express $\mathbf{1}[\text{all } P_i = 0]$ via a degree-$O(H)$ truncated negative-binomial polynomial in the $2$-adic norm, factor $(x, y)$-monomials into one-axis power-sum transforms, and reduce each coordinate sum to a $b$-step **cyclic-carry DP** modulo $2^b - 1$. Excluding the all-ones bit string $2^b - 1$ guarantees a unique nonnegative cyclic carry bijection.

### 3. Affine-Line Rank-Preserving Folding & Toeplitz Compression (`lem:fold`)

Let $H_0 = \binom{B_0}{H_1}$ be the integerized quartic-secant system of $c = P_0 + h_{\mathrm{sc}} d \in [q^2, 2q^2]$ columns and $O(q^3)$ rows, with $B_0 \equiv I_c \pmod 2$.
1. **Supermodular single-fold loss:** A random affine line in $\mathbb{F}_a^H$ induces orthogonal idempotents $P_\lambda$ compressing $N_0$-dimensional row space into $N_0 / a$ lines. Submodularity of rank and an explicit $4.5 \le 5$ recurrence bound yield expected rank loss $\mathbb{E}[r - \dim(PV)] \le 10 a r (r / N_0)^{1/(a-1)}$ for every fixed subspace $V$ of dimension $r$ over any prime field $\mathbb{F}_\ell$.
2. **Stacked folding $S_*$ & inversion-free projective frames:** Stacking folds down to width $O(q^{3/2})$ keeps failure probability $\le 3 q^{-8}$ per prime $\ell \mid L$. Evaluating $S_* H_1$ and $(S_* H_1)^{\mathsf{T}}$ reduces via inversion-free $5 \times 5$ projective-frame equations $V_{\mathrm{fr}} c_{\mathrm{fr}} = v_5$ ($m_0 \le 160 H < 1000 H$) to $O(1)$ invocations of `lem:coded` in $q^{2+o(1)}$ bit time and space.
3. **Toeplitz compression $A = B_0 + 2 U K \equiv I_c \pmod 2$:** Multiply $K = S_* H_1$ on the left by a random Toeplitz matrix $U$ with entries $u_{r-i} \in \{0, \dots, q-1\}$ (via $O(l \log l)$ FFT / Harvey–van der Hoeven integer convolution in $q^{2+o(1)}$ time and space). By quadratic uncrossing $(c + s_i - i)^2$ and the matroid-greedy minimum-weight basis theorem, the minimal-degree monomial in the Cauchy–Binet expansion of $\det(U \bar K)$ is unique with coefficient $\pm 1$, so Schwartz–Zippel gives full row-module preservation modulo every $\ell \mid L$ simultaneously with probability $\ge 1 - n(3 q^{-8} + 2/q)$.

### 4. Two-Pass $2$-Adic Carry Lifting & Zero-Error Certification

Because $A \equiv I_c \pmod 2$, the $2$-adic inverse $A^{-1} = \sum_{k \ge 0} (I_c - A)^k$ is computed without storing $A^{-1}$ via $e = \widetilde{O}(c)$ carry steps of $v \mapsto A v$ (each step costs $q^{2+o(1)}$ time and $q^{2+o(1)}$ space, giving $e \cdot q^{2+o(1)} = n^{8+o(1)}$ total time and $n^{4+o(1)}$ peak bits):
- **Pass 1 ($t = L$):** Compute $L A^{-1} y \bmod 2^e$, then recover the denominator $\Delta'$ of the scalar coordinates via $O(l)$ subset-sum stopped-EGCD rational reconstructions ($O(l e^2) = n^{8+o(1)}$ time, $O(l e) = n^{4+o(1)}$ bits). By Lemma 5.3 (rational-lift comparison over $\mathbb{Z}_{(\ell)}$), arbitrary $\ell$-denominators in $p$ cancel identically over $\mathbb{Q}$, leaving $(b_i)_i \bmod L$ proportional to $(d_i^*)_i \bmod L$.
- **Pass 2 ($t = L \Delta'$):** Compute $L \Delta' A^{-1} y \bmod 2^e$ and accumulate centered residues modulo $L$.
- **Zero-error certification:** Verify $\sum e_z \beta_z \equiv 1 \pmod L$ and $O(q)$ field-power checks $v^{\beta_z} = V_z$ before accepting; any failed trial resets working tapes and retries independently. Expected trials $< 2$ and a deterministic every-run workspace cap $S_{\max}(n) = O(n^{4+o(1)})$ guarantee $T(n) = O(n^{8+o(1)})$ and $S(n) = O(n^{4+o(1)})$ without interchanging $\sup$ and $\mathbb{E}$.

### 5. Cyclic Rounding & Schoolbook `PM-Basis` Interpolation

To recover scaled logarithms from the trace-subset evaluation without minimum-degree ambiguity, switch $t = z^s$ to $\Omega_{c_0^s}$ (Frobenius invariance), prove $\lfloor s r_h \rfloor = a_{i,j}$ identically across all $0 \le x < N$, and telescope dyadic rounding $c_h = \operatorname{round}(2 y_h - y_{h+1}) \bmod N$. The degree-$4s$ polynomial-matrix Padé problem over $J$ is solved by divide-and-conquer `PM-Basis` ([jeannerod2018approximant](../papers/jeannerod2018approximant.md)) with ordinary schoolbook multiplication in $\widetilde{O}(s^4 n^2) = n^{6+o(1)}$ time and $\widetilde{O}(s^3 n) = n^{4+o(1)}$ bits.

## What Transfers vs. What Breaks Here

- **Transfers:** Eliminates all fast matrix multiplication (`Vassilevska Williams 2012`, `Le Gall 2012`, `AVZ 2026`), all adaptive/dual/compact Wronskian machinery, and all `S > 4` memory blow-up, yielding an unconditional self-contained `(8, 4)` Las Vegas algorithm fitting inside `62,176` bytes.
- **Breaks / Caveats:** Relies crucially on random affine-line folding and random Toeplitz multipliers (Las Vegas coins); derandomizing either step without losing the $q^{2+o(1)}$ step cost or $q^{2+o(1)}$ space envelope remains open. Furthermore, four structural walls block pushing below $T = 8$ or $S = 4$ inside this architecture (see [las-vegas-8-4-barriers-n4-n2-tisp.md](../negatives/las-vegas-8-4-barriers-n4-n2-tisp.md)).

## Measured Evidence & References

- **Primary sources:** [zhang2026binarydlog](../papers/zhang2026binarydlog.md) (§§11–13 `folding.tex`, `randomized.tex`, `online.tex`, `shortparams.tex`); [harvey2021integer](../papers/harvey2021integer.md); [jeannerod2018approximant](../papers/jeannerod2018approximant.md).
- **Local computational verification:** `286,798` independent Python assertions (`0` failures) verifying Teichmüller lifts, $\mathbb{F}_{a^6}$ codes, $b \in \{2, 3, 4\}$ cyclic-carry bijections, supermodular folding & Toeplitz Cauchy–Binet uncrossing, two-pass $2$-adic carry + stopped-EGCD reconstruction on composite/prime-power moduli ($L = 441, 3575, 1009$), $612$ cyclic-rounding recoveries, $20$ concrete `PM-Basis` instances, and 0-float exact `Fraction` universal bounds across $n \in [4, 2000]$ and $n = 2^k$ ($k \le 1000$).
