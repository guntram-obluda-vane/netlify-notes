# Work, Energy & Power

## School Level Notes + Derivations

### 1. Scalar Product (Dot Product)
For two vectors $\vec{A}$ and $\vec{B}$ inclined at angle $\theta$:
$$\vec{A} \cdot \vec{B} = AB\cos\theta = A_x B_x + A_y B_y + A_z B_z$$

* Commutative: $\vec{A} \cdot \vec{B} = \vec{B} \cdot \vec{A}$
* Distributive: $\vec{A} \cdot (\vec{B} + \vec{C}) = \vec{A} \cdot \vec{B} + \vec{A} \cdot \vec{C}$
* $\hat{i}\cdot\hat{i} = \hat{j}\cdot\hat{j} = \hat{k}\cdot\hat{k} = 1$; $\hat{i}\cdot\hat{j} = \hat{j}\cdot\hat{k} = \hat{k}\cdot\hat{i} = 0$

### 2. Work Done by a Force
Work is said to be done when a force displaces its point of application in the direction of the force (or has a non-zero component along displacement).

#### Constant Force
$$W = \vec{F} \cdot \vec{s} = Fs\cos\theta$$

* **Positive work ($0^\circ \le \theta < 90^\circ$):** Force assists motion (e.g., gravity on a falling ball).
* **Zero work ($\theta = 90^\circ$ or $s = 0$ or $F = 0$):** Centripetal force in uniform circular motion, normal reaction on a block sliding on a horizontal floor.
* **Negative work ($90^\circ < \theta \le 180^\circ$):** Force opposes motion (e.g., kinetic friction, gravity on a ball thrown upward).

#### Variable Force
For a varying force $F(x)$ from $x_i$ to $x_f$:
$$W = \int_{x_i}^{x_f} F(x)\,dx$$
Graphically, **work done = signed area under the $F$-$x$ curve**.

### 3. Kinetic Energy & Work–Energy Theorem
Kinetic energy of a body of mass $m$ moving with speed $v$:
$$K = \frac{1}{2}mv^2 = \frac{p^2}{2m}$$

**Work–Energy Theorem (Variable Force Derivation):**
$$W = \int_{x_i}^{x_f} F\,dx = \int_{x_i}^{x_f} m\frac{dv}{dt}\,dx = \int_{v_i}^{v_f} mv\,dv = \frac{1}{2}mv_f^2 - \frac{1}{2}mv_i^2 = \Delta K$$

> Holds for all forces (conservative and non-conservative), both constant and variable, in inertial frames.

### 4. Conservative vs Non-Conservative Forces
| Property | Conservative Force | Non-Conservative Force |
| :--- | :--- | :--- |
| Path dependence | Independent of path | Depends on path |
| Closed loop work | $\oint \vec{F}\cdot d\vec{r} = 0$ | $\oint \vec{F}\cdot d\vec{r} \neq 0$ |
| Potential energy | Defined ($F = -\frac{dU}{dx}$) | Not defined |
| Examples | Gravity, spring force, electrostatic | Friction, air drag, viscous force |

### 5. Potential Energy & Conservation of Mechanical Energy
For a conservative force, change in potential energy is the negative of work done by the conservative force:
$$\Delta U = -W_c \implies F(x) = -\frac{dU}{dx}$$

* **Gravitational PE (near Earth's surface):** $U = mgh$
* **Elastic (Spring) PE:** For Hooke's law $F_s = -kx$:
  $$U_s = \frac{1}{2}kx^2$$

**Total Mechanical Energy:** $E = K + U$. If only conservative forces do work:
$$K_i + U_i = K_f + U_f = \text{constant}$$

### 6. Power
Rate of doing work (or energy transfer):
* **Average power:** $P_{\text{avg}} = \frac{W}{t}$
* **Instantaneous power:** $P = \frac{dW}{dt} = \vec{F}\cdot\vec{v} = Fv\cos\theta$
* **SI Unit:** Watt ($\text{W} = \text{J/s}$). Also $1\text{ hp} = 746\text{ W}$.

### 7. Collisions
Total linear momentum is always conserved if net external impulse is zero:
$$m_1 u_1 + m_2 u_2 = m_1 v_1 + m_2 v_2$$

Coefficient of restitution:
$$e = \frac{v_2 - v_1}{u_1 - u_2}$$

* **Elastic ($e = 1$):** Both momentum and kinetic energy conserved.
* **Inelastic ($0 < e < 1$):** Momentum conserved; some KE lost as heat/sound/deformation.
* **Perfectly inelastic ($e = 0$):** Bodies stick together; maximum possible KE loss.

---

## Derivations

### 1. Work–Energy Theorem (Constant Force)
From the kinematic relation:
$$v^2 - u^2 = 2as$$
Multiply both sides by $\frac{1}{2}m$:
$$\frac{1}{2}mv^2 - \frac{1}{2}mu^2 = (ma)s$$
Since $F = ma$:
$$K_f - K_i = Fs = W_{\text{net}}$$

### 2. Work–Energy Theorem (Variable Force)
By definition, in 1D:
$$W = \int_{x_i}^{x_f} F\,dx$$
Substitute Newton's second law $F = m\frac{dv}{dt}$:
$$W = \int_{x_i}^{x_f} m\frac{dv}{dt}\,dx = \int_{v_i}^{v_f} m\left(\frac{dx}{dt}\right)dv = \int_{v_i}^{v_f} mv\,dv$$
$$W = \left[\frac{1}{2}mv^2\right]_{v_i}^{v_f} = \frac{1}{2}mv_f^2 - \frac{1}{2}mv_i^2 = \Delta K$$

### 3. Potential Energy of a Spring
Restoring force of an ideal spring stretched/compressed by $x$ from natural length: $F_s = -kx$.
Work done by the spring force from $x = 0$ to $x = x_m$:
$$W_s = \int_0^{x_m} (-kx)\,dx = -\frac{1}{2}kx_m^2$$
Since $\Delta U = -W_s$ (taking $U(0) = 0$):
$$U(x) = \frac{1}{2}kx^2$$

### 4. Conservation of Mechanical Energy (Freely Falling Body)
Let a body of mass $m$ fall from rest from height $H$:
* **At A (height $H$):** $v = 0 \implies K_A = 0,\ U_A = mgH \implies E_A = mgH$.
* **At B (fallen by $x$, height $H - x$):** $v^2 = 2gx \implies K_B = mgx,\ U_B = mg(H-x) \implies E_B = mgH$.
* **At C (ground, height $0$):** $v^2 = 2gH \implies K_C = mgH,\ U_C = 0 \implies E_C = mgH$.

Hence $E_A = E_B = E_C = mgH$.

### 5. Final Velocities in 1D Elastic Collision
From conservation of momentum:
$$m_1(u_1 - v_1) = m_2(v_2 - u_2) \quad \text{(1)}$$
From conservation of KE:
$$m_1(u_1^2 - v_1^2) = m_2(v_2^2 - u_2^2) \quad \text{(2)}$$
Dividing (2) by (1):
$$u_1 + v_1 = v_2 + u_2 \implies v_2 - v_1 = u_1 - u_2 \quad \text{(3)}$$
Solving (1) and (3) simultaneously:
$$v_1 = \left(\frac{m_1 - m_2}{m_1 + m_2}\right)u_1 + \left(\frac{2m_2}{m_1 + m_2}\right)u_2$$
$$v_2 = \left(\frac{2m_1}{m_1 + m_2}\right)u_1 + \left(\frac{m_2 - m_1}{m_1 + m_2}\right)u_2$$

### 6. Loss of KE in 1D Perfectly Inelastic Collision
For $m_2$ initially at rest ($u_2 = 0$), both move together with common velocity $v = \frac{m_1 u_1}{m_1 + m_2}$.
$$\Delta K = K_i - K_f = \frac{1}{2}m_1 u_1^2 - \frac{1}{2}(m_1 + m_2)\left(\frac{m_1 u_1}{m_1 + m_2}\right)^2$$
$$\Delta K = \frac{1}{2}\left(\frac{m_1 m_2}{m_1 + m_2}\right)u_1^2$$

---

## Short Notes

### Core Formulas
* **Work:** $W = \vec{F}\cdot\vec{s} = \int \vec{F}\cdot d\vec{r}$ (Area under $F$-$x$ graph)
* **KE & Momentum:** $K = \frac{1}{2}mv^2 = \frac{p^2}{2m}$
* **Work–Energy Theorem:** $W_{\text{all}} = \Delta K$
* **Potential Energy:** $F = -\frac{dU}{dx}$; $U_g = mgh$; $U_s = \frac{1}{2}kx^2$
* **Power:** $P = \vec{F}\cdot\vec{v} = \frac{dW}{dt}$ ($1\text{ hp} = 746\text{ W}$, $1\text{ kWh} = 3.6 \times 10^6\text{ J}$)

### Equilibrium Points ($F = -\frac{dU}{dx} = 0$)
* **Stable:** $\frac{d^2U}{dx^2} > 0$ (local minimum of $U$)
* **Unstable:** $\frac{d^2U}{dx^2} < 0$ (local maximum of $U$)
* **Neutral:** $\frac{d^2U}{dx^2} = 0$ (flat $U$)

### Vertical Circular Motion (String of length $R$)
* Min speed at **bottom** to complete circle: $u_{\min} = \sqrt{5gR}$
* Speed at **top** (at critical condition): $v_{\text{top}} = \sqrt{gR}$ ($T_{\text{top}} = 0$)
* Speed at **horizontal**: $v_{\text{mid}} = \sqrt{3gR}$
* Tension difference: $T_{\text{bottom}} - T_{\text{top}} = 6mg$
* **Massless rod** (min speed at bottom to reach top): $u_{\min} = \sqrt{4gR}$

### 1D Collisions
* **Restitution:** $e = \frac{v_2 - v_1}{u_1 - u_2}$ ($e=1$ elastic, $0<e<1$ inelastic, $e=0$ perfectly inelastic)
* **Equal masses elastic ($m_1 = m_2$):** Velocities swap ($v_1 = u_2$, $v_2 = u_1$).
* **KE loss (general 1D):** $\Delta K = \frac{1}{2}\mu (u_1 - u_2)^2 (1 - e^2)$, where $\mu = \frac{m_1 m_2}{m_1 + m_2}$.

---

## NCERT Solutions

### Problem 1: Sign of Work Done
Indicate whether work done is positive or negative:
1. **Man lifting a bucket out of a well (by man / by gravity):** By man = **positive** (force and displacement upward); by gravity = **negative**.
2. **Friction on a body sliding down an inclined plane:** **Negative** (friction opposes displacement).
3. **Applied force on a body moving with uniform velocity on a rough horizontal plane:** **Positive** (applied force is along displacement).
4. **Resistive force of air on a vibrating pendulum:** **Negative** (always opposes motion).

### Problem 2: Bullet Stopping in a Block
A bullet of mass $0.012\text{ kg}$ and horizontal speed $70\text{ m/s}$ strikes a block of wood of mass $0.4\text{ kg}$ and instantly comes to rest with respect to the block. Suspended by a thin wire, calculate the height to which the block rises.

**Solution:**
1. **Momentum conservation:**
   $$m u = (m + M) v \implies v = \frac{0.012 \times 70}{0.012 + 0.4} = \frac{0.84}{0.412} \approx 2.04\text{ m/s}$$
2. **Energy conservation after collision:**
   $$h = \frac{v^2}{2g} = \frac{(2.04)^2}{2 \times 9.8} \approx 0.212\text{ m} = 21.2\text{ cm}$$

### Problem 3: Work Done Against Variable Force (Lift / Pump)
A pump on the ground floor of a building can pump up water to fill a tank of volume $30\text{ m}^3$ in $15\text{ min}$. If the tank is $40\text{ m}$ above the ground and efficiency of the pump is $30\%$, how much electric power is consumed?

**Solution:**
* Mass of water: $m = \rho V = 1000 \times 30 = 3 \times 10^4\text{ kg}$
* Useful output power:
  $$P_{\text{out}} = \frac{mgh}{t} = \frac{3 \times 10^4 \times 9.8 \times 40}{15 \times 60} = 13066.7\text{ W}$$
* Input electric power ($\eta = 0.30$):
  $$P_{\text{in}} = \frac{P_{\text{out}}}{0.30} \approx 43.56\text{ kW}$$

---

## JEE Main Notes

### 1. Frame Dependence of Work & KE
* Work done by a force depends on the **reference frame** because displacement depends on the frame.
* The **Work–Energy Theorem** holds in **non-inertial frames** if you include the work done by the **pseudo force**:
  $$W_{\text{real}} + W_{\text{pseudo}} = \Delta K_{\text{non-inertial}}$$
* **Internal spring work** is frame-independent because it depends only on relative extension $\Delta x$.

### 2. Potential Energy Curve Analysis
* Force points in the direction of **decreasing potential energy** ($F = -\frac{dU}{dx}$).
* **Maximum kinetic energy** occurs at the minimum of $U(x)$.
* **Turning points** occur where $U(x) = E$ (so $K = 0$).

### 3. Constant Power Motion
If a particle of mass $m$ starts from rest under constant power $P$:
$$Fv = P \implies m v \frac{dv}{dt} = P \implies v = \sqrt{\frac{2Pt}{m}}$$
Integrating again:
$$x = \frac{2}{3}\sqrt{\frac{2P}{m}}\, t^{3/2} \implies x \propto t^{3/2},\quad v \propto t^{1/2},\quad a \propto t^{-1/2}$$

### 4. Collision Shortcuts
* **Maximum compression of a spring** between two blocks moving with $u_1, u_2$:
  At max compression both share the common velocity $v_c = \frac{m_1 u_1 + m_2 u_2}{m_1 + m_2}$.
  $$\frac{1}{2}k x_{\max}^2 = \frac{1}{2}\mu (u_1 - u_2)^2$$
* **Oblique collision** (smooth spheres): Momentum is conserved along both axes; restitution applies **only along the line of impact**.
* **Rebound height** after $n$ bounces from height $h_0$ with floor ($e$):
  $$h_n = e^{2n} h_0, \qquad \text{Total distance} = h_0\left(\frac{1 + e^2}{1 - e^2}\right)$$

---

## JEE Main Questions

### Q1. Constant Power Acceleration
A body of mass $2\text{ kg}$ is driven by an engine delivering a constant power of $1\text{ J/s}$. The body starts from rest and moves in a straight line. After $9\text{ s}$, the distance moved by the body is:

**Solution:**
Using $x = \frac{2}{3}\sqrt{\frac{2P}{m}}\, t^{3/2}$:
$$x = \frac{2}{3}\sqrt{\frac{2 \times 1}{2}}\, (9)^{3/2} = \frac{2}{3}(1)(27) = \mathbf{18\text{ m}}$$

### Q2. Variable Force Work
A force $\vec{F} = (2x\hat{i} + 3y^2\hat{j})\text{ N}$ acts on a particle moving from $(0,0)$ to $(2\text{ m}, 1\text{ m})$. Find the work done.

**Solution:**
$$W = \int_0^2 2x\,dx + \int_0^1 3y^2\,dy = \left[x^2\right]_0^2 + \left[y^3\right]_0^1 = 4 + 1 = \mathbf{5\text{ J}}$$

### Q3. Kinetic Energy & Momentum Percentage Change
If the linear momentum of a body is increased by $50\%$, what is the percentage increase in its kinetic energy?

**Solution:**
$$K = \frac{p^2}{2m} \implies \frac{K_f}{K_i} = \left(\frac{1.5p}{p}\right)^2 = 2.25$$
$$\text{\% increase} = (2.25 - 1) \times 100\% = \mathbf{125\%}$$

### Q4. 1D Inelastic Collision
A ball of mass $m$ moving with speed $u$ collides head-on with an identical stationary ball. If the coefficient of restitution is $e$, find the ratio of final speeds $\frac{v_1}{v_2}$.

**Solution:**
* Momentum: $v_1 + v_2 = u$
* Restitution: $v_2 - v_1 = eu$
* Adding & subtracting: $v_2 = \frac{u(1+e)}{2}$, $v_1 = \frac{u(1-e)}{2}$
$$\frac{v_1}{v_2} = \mathbf{\frac{1 - e}{1 + e}}$$
