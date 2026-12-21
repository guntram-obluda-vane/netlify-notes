## school level notes + derivations

**Scalar Product (Dot Product):** For two vectors $\vec{A}$ and $\vec{B}$ inclined at an angle $\theta$, the scalar product is defined as $\vec{A}\cdot\vec{B} = AB\cos\theta$. Geometrically, it is the product of the magnitude of one vector and the component (projection) of the other vector along it. In Cartesian components, $\vec{A}\cdot\vec{B} = A_x B_x + A_y B_y + A_z B_z$. It is commutative ($\vec{A}\cdot\vec{B} = \vec{B}\cdot\vec{A}$) and distributive ($\vec{A}\cdot(\vec{B}+\vec{C}) = \vec{A}\cdot\vec{B} + \vec{A}\cdot\vec{C}$). For unit vectors, $\hat{i}\cdot\hat{i} = \hat{j}\cdot\hat{j} = \hat{k}\cdot\hat{k} = 1$ and $\hat{i}\cdot\hat{j} = \hat{j}\cdot\hat{k} = \hat{k}\cdot\hat{i} = 0$. The angle between two vectors is given by $\cos\theta = \frac{\vec{A}\cdot\vec{B}}{AB}$.

**Work Done by a Constant Force:** Work is said to be done by a force when its point of application undergoes a displacement and the force has a non-zero component along the displacement. Mathematically, $W = \vec{F}\cdot\vec{d} = (F\cos\theta)d = Fd\cos\theta$. Work is a **scalar** quantity with dimensions $[ML^2T^{-2}]$ and SI unit **joule (J)**, where $1\text{ J} = 1\text{ N}\cdot\text{m}$. Other common units are $\text{erg}$ ($1\text{ erg} = 10^{-7}\text{ J}$), electron-volt ($1\text{ eV} = 1.6 \times 10^{-19}\text{ J}$), calorie ($1\text{ cal} = 4.186\text{ J}$), and kilowatt-hour ($1\text{ kWh} = 3.6 \times 10^6\text{ J}$).

**Nature (Sign) of Work Done:**
* **Positive work ($0^\circ \le \theta < 90^\circ$):** $\cos\theta > 0$, so the force has a component in the direction of displacement and increases the speed/kinetic energy of the body. Examples: work done by gravity on a freely falling body; work done by a man lifting a bucket upward.
* **Zero work ($\theta = 90^\circ$, or $d = 0$, or $F = 0$):** A force does no work if it acts perpendicular to the displacement, if there is no displacement, or if no force acts. Examples: work done by a coolie carrying a load horizontally (weight acts vertically downward while displacement is horizontal); work done by centripetal force in uniform circular motion; work done by normal reaction on a block sliding on a horizontal floor; a person pushing a rigid wall that does not move.
* **Negative work ($90^\circ < \theta \le 180^\circ$):** $\cos\theta < 0$, so the force opposes the displacement and reduces the kinetic energy of the body. Examples: work done by kinetic friction on a sliding block; work done by gravity on a ball thrown vertically upward.

**Work Done by a Variable Force:** In most practical situations, the force varies with position $x$. Dividing the displacement from $x_i$ to $x_f$ into infinitesimally small displacements $\Delta x$ over which $F(x)$ is nearly constant, the total work is the sum $\sum F(x)\Delta x$, which in the limit $\Delta x \to 0$ becomes the definite integral:
$$W = \lim_{\Delta x \to 0} \sum_{x_i}^{x_f} F(x)\,\Delta x = \int_{x_i}^{x_f} F(x)\,dx$$
In three dimensions, $W = \int_{\vec{r}_i}^{\vec{r}_f} \vec{F}\cdot d\vec{r}$. Graphically, the **area under the force–displacement ($F$–$x$) curve** gives the work done (areas above the $x$-axis are positive, and areas below are negative).

![Work done as signed area under the F-x curve](../../../public/images/wep/fx-area.png)
*Figure 1: Signed area under the $F$–$x$ curve from $x_i$ to $x_f$. The region above the axis ($x_i$ to $x_0$) is positive work ($+W$), and the region below ($x_0$ to $x_f$) is negative work ($-W$).*

**Kinetic Energy:** The energy possessed by a body by virtue of its motion is called its kinetic energy. For an object of mass $m$ moving with velocity $\vec{v}$, it is defined as:
$$K = \frac{1}{2}m(\vec{v}\cdot\vec{v}) = \frac{1}{2}mv^2$$
In terms of linear momentum $p = mv$, $K = \frac{p^2}{2m}$. Kinetic energy is a scalar quantity and is **always non-negative** ($K \ge 0$).

**Work–Energy Theorem (Constant Force Derivation):** Consider a body of mass $m$ moving in a straight line with constant acceleration $a$ under a net constant force $F$. From kinematics, $v^2 - u^2 = 2as$. Multiplying both sides by $\frac{1}{2}m$ gives $\frac{1}{2}mv^2 - \frac{1}{2}mu^2 = mas$. Since $F = ma$, this becomes $K_f - K_i = Fs = W_{\text{net}}$.

**Work–Energy Theorem (Variable Force Derivation):** In one dimension, the time rate of change of kinetic energy is:
$$\frac{dK}{dt} = \frac{d}{dt}\left(\frac{1}{2}mv^2\right) = m\frac{dv}{dt}v = Fv = F\frac{dx}{dt}$$
Thus $dK = F\,dx$. Integrating from the initial position $x_i$ (where $K = K_i$) to the final position $x_f$ (where $K = K_f$):
$$\int_{K_i}^{K_f} dK = \int_{x_i}^{x_f} F\,dx \implies K_f - K_i = W$$
**Statement:** The change in kinetic energy of a particle is equal to the net work done on it by all forces (conservative and non-conservative) acting on it. Note that while Newton's second law is a vector relation giving instantaneous information, the work–energy theorem is a **scalar** relation in integral form that gives information over a finite displacement without needing the intermediate path details.

**Potential Energy:** Potential energy is the stored energy possessed by a body by virtue of its **position or configuration** in a conservative force field. It is defined **only for conservative forces**. Mathematically, the change in potential energy $\Delta U$ is defined as the **negative of the work done by the conservative force**:
$$\Delta U = U_f - U_i = -W_c = -\int_{x_i}^{x_f} F(x)\,dx \implies F(x) = -\frac{dU}{dx}$$
The negative sign shows that a conservative force always points in the direction of decreasing potential energy. Because only *changes* in potential energy are physically meaningful, the zero level of potential energy can be chosen arbitrarily for convenience (e.g., ground level for gravity, natural length for a spring).

**Conservative and Non-Conservative Forces:**
* A force is **conservative** if the work done by it depends **only on the initial and final positions** and is independent of the path taken. Equivalently, the work done by a conservative force over any **closed path** is zero ($\oint \vec{F}\cdot d\vec{r} = 0$). Examples: gravitational force, electrostatic force, spring force.
* A force is **non-conservative** if the work done by it **depends on the path** followed, and the work done over a closed path is non-zero. Examples: friction, air resistance, viscous drag. Friction converts mechanical energy into heat/internal energy, which cannot be fully recovered as mechanical work.

**Conservation of Mechanical Energy:** The total mechanical energy of a system is the sum of its kinetic energy and potential energy: $E = K + U$. If the forces doing work on the system are **only conservative**, then by the work–energy theorem, $\Delta K = W_c$, and by definition of potential energy, $\Delta U = -W_c$. Adding these gives $\Delta K + \Delta U = 0 \implies \Delta(K + U) = 0$, or:
$$K_i + U_i = K_f + U_f = \text{constant}$$
**Proof for a freely falling body:** Let a ball of mass $m$ be dropped from rest from a height $H$.
* At the top A (height $H$, $v = 0$): $K_A = 0$, $U_A = mgH$, so $E_A = mgH$.
* At an intermediate point B (height $H - x$, fallen through distance $x$): From $v^2 = 2gx$, $K_B = \frac{1}{2}m(2gx) = mgx$, and $U_B = mg(H-x)$, so $E_B = mgx + mg(H-x) = mgH$.
* Just before hitting the ground C (height $0$): From $v^2 = 2gH$, $K_C = mgH$, and $U_C = 0$, so $E_C = mgH$.
Hence $E_A = E_B = E_C = mgH$, verifying conservation of mechanical energy.

**Potential Energy of a Spring (Hooke's Law):** For an ideal (massless) spring obeying Hooke's law, when the block attached to it is displaced by $x$ from its equilibrium (natural) position, the restoring spring force is $F_s = -kx$, where $k$ is the **spring constant** (SI unit $\text{N/m}$), a measure of the stiffness of the spring (large $k$ means stiff spring, small $k$ means soft spring). The negative sign indicates that $F_s$ always acts opposite to the displacement $x$, tending to restore equilibrium. The work done by the spring force when the block moves from $x = 0$ to $x = x_m$ is:
$$W_s = \int_0^{x_m} (-kx)\,dx = -\left[\frac{1}{2}kx^2\right]_0^{x_m} = -\frac{1}{2}kx_m^2$$
Taking the reference potential energy at the equilibrium position as $U(0) = 0$, the elastic potential energy stored in the spring is:
$$U(x) = -W_s = \frac{1}{2}kx^2$$
Note that $U(x)$ is positive for **both** extension ($x > 0$) and compression ($x < 0$). Because the spring force is conservative, when a block slides on a smooth horizontal surface attached to a spring, its mechanical energy $E = \frac{1}{2}mv^2 + \frac{1}{2}kx^2$ remains constant; speed is maximum at $x = 0$ ($v_m = \sqrt{k/m}\,x_m$) and zero at the extreme positions $x = \pm x_m$.

**Work–Energy Theorem in Presence of Non-Conservative Forces:** If both conservative forces ($F_c$) and non-conservative forces ($F_{nc}$, such as friction) act on a system, then $W_c + W_{nc} = \Delta K$. Since $W_c = -\Delta U$, this yields:
$$W_{nc} = \Delta K + \Delta U = \Delta E = E_f - E_i$$
Thus, the work done by non-conservative forces equals the change in total mechanical energy of the system.

**Law of Conservation of Energy:** Energy can neither be created nor destroyed; it can only be transformed from one form to another (such as mechanical, heat, chemical, electrical, or nuclear energy). The total energy of an isolated system always remains constant.

**Power:** Power is defined as the time rate at which work is done or energy is transferred.
* **Average power:** $P_{\text{avg}} = \frac{W}{t}$.
* **Instantaneous power:** $P = \lim_{\Delta t \to 0}\frac{\Delta W}{\Delta t} = \frac{dW}{dt} = \frac{\vec{F}\cdot d\vec{r}}{dt} = \vec{F}\cdot\vec{v} = Fv\cos\theta$.
Power is a **scalar** quantity with dimensions $[ML^2T^{-3}]$ and SI unit **watt (W)** ($1\text{ W} = 1\text{ J/s}$). A practical unit for engines and motors is **horsepower (hp)**, where $1\text{ hp} = 746\text{ W}$. **Kilowatt-hour (kWh)** is a unit of *energy* (not power): $1\text{ kWh} = 1000\text{ W} \times 3600\text{ s} = 3.6 \times 10^6\text{ J}$.

**Collisions:** A collision is an isolated event in which two or more bodies exert strong internal forces on one another for a very short interval of time, causing a sudden change in their velocities. Physical contact is not necessary (e.g., Rutherford scattering of $\alpha$-particles by a nucleus). Because the internal impulsive forces are huge compared to external forces over the brief collision time $\Delta t$, **total linear momentum is conserved in all types of collisions** ($\vec{p}_i = \vec{p}_f$). Based on conservation of kinetic energy, collisions are classified as:
1. **Elastic collision:** Both total linear momentum and total kinetic energy are conserved. Forces involved are conservative.
2. **Inelastic collision:** Total linear momentum is conserved, but total kinetic energy is **not** conserved (part of it converts into heat, sound, light, or deformation).
3. **Completely (perfectly) inelastic collision:** The colliding bodies stick together and move as a single body after collision. Total linear momentum is conserved, and the **loss in kinetic energy is maximum**.

**Collisions in One Dimension (Head-on):**
* **Completely inelastic collision:** Consider mass $m_1$ moving with initial velocity $u_1$ colliding head-on with stationary mass $m_2$ ($u_2 = 0$). By momentum conservation, $m_1 u_1 = (m_1 + m_2)v_f \implies v_f = \frac{m_1 u_1}{m_1 + m_2}$. The loss in kinetic energy is:
  $$\Delta K = \frac{1}{2}m_1 u_1^2 - \frac{1}{2}(m_1 + m_2)\left(\frac{m_1 u_1}{m_1 + m_2}\right)^2 = \frac{1}{2}\frac{m_1 m_2}{m_1 + m_2}u_1^2$$
  Since $\Delta K > 0$, kinetic energy is always lost.
* **Elastic collision:** For $m_1$ (velocity $u_1$) colliding head-on with stationary $m_2$ ($u_2 = 0$), momentum conservation gives $m_1(u_1 - v_1) = m_2 v_2$, and kinetic energy conservation gives $m_1(u_1^2 - v_1^2) = m_2 v_2^2$. Dividing the second by the first yields $u_1 + v_1 = v_2$. Solving simultaneously gives:
  $$v_1 = \left(\frac{m_1 - m_2}{m_1 + m_2}\right)u_1, \qquad v_2 = \left(\frac{2m_1}{m_1 + m_2}\right)u_1$$
  * **Special Case I ($m_1 = m_2$):** $v_1 = 0$ and $v_2 = u_1$ (the first body stops and transfers 100% of its kinetic energy to the second).
  * **Special Case II ($m_2 \gg m_1$, heavy target):** $v_1 \approx -u_1$ and $v_2 \approx 0$ (the light body rebounds with nearly the same speed while the heavy body remains practically at rest).
  * **Special Case III ($m_1 \gg m_2$, heavy projectile):** $v_1 \approx u_1$ and $v_2 \approx 2u_1$ (the heavy body keeps moving nearly unchanged while the light target flies off at twice the speed).

**Collisions in Two Dimensions (Oblique):** When two smooth bodies collide such that their velocities before and after collision do not lie along the same line, linear momentum is conserved independently along two mutually perpendicular axes:
* Along the $x$-axis (if $u_2 = 0$ along $x$): $m_1 u_1 = m_1 v_1\cos\theta_1 + m_2 v_2\cos\theta_2$.
* Along the $y$-axis: $0 = m_1 v_1\sin\theta_1 - m_2 v_2\sin\theta_2$.
For an **elastic** collision, $\frac{1}{2}m_1 u_1^2 = \frac{1}{2}m_1 v_1^2 + \frac{1}{2}m_2 v_2^2$. In the special case of an oblique elastic collision between two **equal masses** ($m_1 = m_2$) with one initially at rest, squaring and adding the momentum equations together with energy conservation shows that $\theta_1 + \theta_2 = 90^\circ$ (the two spheres always scatter at right angles to each other).

![2D oblique elastic collision of two equal masses scattering at 90 degrees](../../../public/images/wep/oblique-collision.png)
*Figure 2: Oblique elastic collision of two equal-mass spheres with one initially at rest; they scatter at right angles ($\theta_1 + \theta_2 = 90^\circ$).*

## short notes

**Core Formulas & Relations:**
* **Dot Product:** $\vec{A}\cdot\vec{B} = AB\cos\theta = A_x B_x + A_y B_y + A_z B_z$; angle $\cos\theta = \frac{\vec{A}\cdot\vec{B}}{AB}$; projection of $\vec{A}$ on $\vec{B}$ is $\frac{\vec{A}\cdot\vec{B}}{B}$.
* **Work (Constant Force):** $W = \vec{F}\cdot\vec{s} = Fs\cos\theta$.
* **Work (Variable Force):** $W = \int_{x_i}^{x_f} F(x)\,dx = \int_{\vec{r}_i}^{\vec{r}_f} \vec{F}\cdot d\vec{r}$ = signed area under the $F$–$x$ curve.
* **Work by Gravity:** $W_g = \pm mgh$ (independent of path; depends only on vertical displacement $h$).
* **Work by Spring Force:** $W_s = -\frac{1}{2}k(x_f^2 - x_i^2)$ (independent of path).
* **Work by Kinetic Friction:** $W_f = -\mu_k N \cdot (\text{total distance moved relative to surface})$.
* **Kinetic Energy & Momentum:** $K = \frac{1}{2}mv^2 = \frac{p^2}{2m} \iff p = \sqrt{2mK}$.
* **Work–Energy Theorem:** $W_{\text{all}} = W_c + W_{nc} + W_{\text{ext}} = \Delta K = K_f - K_i$ (in non-inertial frames, add $W_{\text{pseudo}}$).
* **Potential Energy & Force:** $\Delta U = -W_c \implies F_x = -\frac{\partial U}{\partial x},\ F_y = -\frac{\partial U}{\partial y},\ F_z = -\frac{\partial U}{\partial z}$.
* **Elastic (Spring) Potential Energy:** $U_s = \frac{1}{2}kx^2 = \frac{F_s^2}{2k}$.
* **Power:** $P_{\text{avg}} = \frac{W}{t} = \frac{\Delta E}{t}$; $P_{\text{inst}} = \frac{dW}{dt} = \vec{F}\cdot\vec{v} = Fv\cos\theta$.
* **Units & Conversions:** $1\text{ J} = 10^7\text{ erg}$; $1\text{ eV} = 1.6 \times 10^{-19}\text{ J}$; $1\text{ cal} = 4.186\text{ J}$; $1\text{ kWh} = 3.6 \times 10^6\text{ J}$; $1\text{ hp} = 746\text{ W}$.

**Equilibrium Conditions ($F = -\frac{dU}{dx} = 0$):**

| Type of Equilibrium | Condition on $U(x)$ | Slope / Curvature | Displaced Behavior |
| :--- | :--- | :--- | :--- |
| **Stable** | Local **minimum** | $\frac{dU}{dx} = 0,\ \frac{d^2U}{dx^2} > 0$ | Restoring force pushes body back |
| **Unstable** | Local **maximum** | $\frac{dU}{dx} = 0,\ \frac{d^2U}{dx^2} < 0$ | Force pushes body further away |
| **Neutral** | **Constant** | $\frac{dU}{dx} = 0,\ \frac{d^2U}{dx^2} = 0$ | Zero force; stays in new position |

**Vertical Circular Motion (Mass $m$, Radius $R$):**

| Case | Min Speed at Bottom ($u_{\min}$) | Speed at Horizontal ($v_{\text{mid}}$) | Speed at Top ($v_{\text{top}}$) | Tension Relation |
| :--- | :--- | :--- | :--- | :--- |
| **Massless String** | $\sqrt{5gR}$ | $\sqrt{3gR}$ | $\sqrt{gR}$ ($T_{\text{top}} = 0$) | $T_{\text{bottom}} - T_{\text{top}} = 6mg$ |
| **Massless Rod / Tube** | $\sqrt{4gR}$ | $\sqrt{2gR}$ | $0$ (can reach rest) | $N$ can push outward or inward |

* For a string, if $\sqrt{2gR} < u < \sqrt{5gR}$, the particle **leaves the circle** in the upper half ($T = 0$) and follows a parabolic path. If $u \le \sqrt{2gR}$, it **oscillates** in the lower half ($v = 0$ before/at horizontal).
* A body sliding from the top of a smooth fixed sphere of radius $R$ loses contact at vertical height $h = \frac{2}{3}R$ from the center ($\cos\theta = \frac{2}{3}$ from the vertical).

**Constant Power Motion (Starting from Rest, Mass $m$):**
* $v = \sqrt{\frac{2Pt}{m}} \implies v \propto t^{1/2}$
* $x = \frac{2}{3}\sqrt{\frac{2P}{m}}\,t^{3/2} \implies x \propto t^{3/2}$
* $a = \sqrt{\frac{P}{2mt}} \implies a \propto t^{-1/2}$
* $v$-$x$ relation: $v^3 = \frac{3Px}{m} \implies x \propto v^3$

**Collisions (1D & 2D Quick Results):**
* **Coefficient of Restitution:** $e = \frac{\text{velocity of separation}}{\text{velocity of approach}} = \frac{v_2 - v_1}{u_1 - u_2}$ (applied **only along the line of impact**).
* **Types:** Elastic ($e = 1$), Inelastic ($0 < e < 1$), Perfectly Inelastic ($e = 0$).
* **1D Final Velocities (General $e$):**
  $$v_1 = \frac{(m_1 - em_2)u_1 + m_2(1+e)u_2}{m_1 + m_2}, \qquad v_2 = \frac{(m_2 - em_1)u_2 + m_1(1+e)u_1}{m_1 + m_2}$$
* **Equal Masses Elastic ($m_1 = m_2,\ e = 1$):** Velocities simply swap ($v_1 = u_2$, $v_2 = u_1$).
* **KE Loss in 1D Collision:** $\Delta K = \frac{1}{2}\mu(u_1 - u_2)^2(1 - e^2)$, where reduced mass $\mu = \frac{m_1 m_2}{m_1 + m_2}$.
* **Bouncing Ball (Dropped from $h_0$ on floor with $e$):**
  * Speed after $n^{\text{th}}$ bounce: $v_n = e^n \sqrt{2gh_0}$
  * Height after $n^{\text{th}}$ bounce: $h_n = e^{2n} h_0$
  * Total distance travelled: $D = h_0\left(\frac{1 + e^2}{1 - e^2}\right)$
  * Total time to stop bouncing: $T = \sqrt{\frac{2h_0}{g}}\left(\frac{1 + e}{1 - e}\right)$

**High-Speed Shortcuts & Tricks:**
* **Small % change in $p$ ($\Delta p < 5\%$):** $\%\Delta K \approx 2(\%\Delta p)$. For **large** % change: $\%\Delta K = \left[\left(1 + \frac{\%\Delta p}{100}\right)^2 - 1\right]\times 100$.
* **Water pump / jet hitting a wall:** Force $F = \rho A v^2$ (stops) or $2\rho A v^2$ (rebounds). Power delivered to liquid: $P = \frac{1}{2}\rho A v^3 \implies P \propto v^3$.
* **Hanging uniform chain** (mass $M$, length $L$) with $\frac{1}{n}$-th fraction hanging off a smooth table: work to pull it up is $W = \frac{MgL}{2n^2}$.
* **Spring cutting:** If a spring of constant $k$ and length $L$ is cut into parts of lengths $L_1, L_2$, then $kL = k_1 L_1 = k_2 L_2 = \text{constant}$.
* **Springs in series / parallel:** Series $\frac{1}{k_{\text{eq}}} = \frac{1}{k_1} + \frac{1}{k_2}$; Parallel $k_{\text{eq}} = k_1 + k_2$.

## derivations one shot

**1. Work Done by a Variable Force (Integral Form & Graphical Interpretation):** Consider a force $F(x)$ acting along the $x$-axis on a particle moving from initial position $x_i$ to final position $x_f$. Because $F(x)$ changes continuously, divide the total displacement $x_f - x_i$ into a large number of infinitesimally small intervals of width $\Delta x$. Over any single small interval $\Delta x$, the force $F(x)$ is assumed practically constant, so the small work done is $\Delta W = F(x)\,\Delta x$, which equals the area of a thin rectangular strip of height $F(x)$ and width $\Delta x$. Summing over all strips from $x_i$ to $x_f$ gives the total work $W \approx \sum_{x_i}^{x_f} F(x)\,\Delta x$. Taking the limit as $\Delta x \to 0$, the sum becomes an exact definite integral:
$$W = \lim_{\Delta x \to 0}\sum_{x_i}^{x_f} F(x)\,\Delta x = \int_{x_i}^{x_f} F(x)\,dx$$
Geometrically, this integral equals the **signed area enclosed between the $F(x)$–$x$ curve and the displacement axis** between $x_i$ and $x_f$.

**2. Work–Energy Theorem for a Constant Force:** Consider a body of mass $m$ moving along a straight line under a constant net force $F$, producing a uniform acceleration $a$. Let its velocity change from $u$ to $v$ over a displacement $s$. From the third kinematic equation of motion:
$$v^2 - u^2 = 2as$$
Multiplying both sides by $\frac{1}{2}m$:
$$\frac{1}{2}mv^2 - \frac{1}{2}mu^2 = (ma)s$$
By Newton's second law, $F = ma$, and for a constant force along the displacement, $W_{\text{net}} = Fs$. Therefore:
$$K_f - K_i = W_{\text{net}} \implies \Delta K = W_{\text{net}}$$

**3. Work–Energy Theorem for a Variable Force:** In one dimension, let a particle of mass $m$ move from $x_i$ to $x_f$ under a varying net force $F(x)$. The kinetic energy is $K = \frac{1}{2}mv^2$. Differentiating both sides with respect to time $t$:
$$\frac{dK}{dt} = \frac{d}{dt}\left(\frac{1}{2}mv^2\right) = \frac{1}{2}m\left(2v\frac{dv}{dt}\right) = m\left(\frac{dv}{dt}\right)v$$
By Newton's second law, $m\frac{dv}{dt} = F(x)$, and by definition of velocity, $v = \frac{dx}{dt}$. Substituting both gives:
$$\frac{dK}{dt} = F(x)\frac{dx}{dt} \implies dK = F(x)\,dx$$
Integrating from initial state $(x_i, K_i)$ to final state $(x_f, K_f)$:
$$\int_{K_i}^{K_f} dK = \int_{x_i}^{x_f} F(x)\,dx \implies K_f - K_i = W_{\text{net}}$$
This proves that the change in kinetic energy equals the net work done by all forces acting on the particle.

**4. Potential Energy of an Ideal Spring (Hooke's Law):** Consider a block of mass $m$ attached to a light spring of force constant $k$ resting on a frictionless horizontal surface. When the block is displaced by $x$ from its equilibrium position ($x = 0$), the spring exerts a restoring force $F_s = -kx$. If the block moves from $x = 0$ to an arbitrary displacement $x_m$, the work done by the spring force is:
$$W_s = \int_0^{x_m} F_s\,dx = \int_0^{x_m} (-kx)\,dx = -k\left[\frac{x^2}{2}\right]_0^{x_m} = -\frac{1}{2}kx_m^2$$
By the definition of potential energy for a conservative force, $\Delta U = U(x_m) - U(0) = -W_s$. Setting the reference potential energy at equilibrium as $U(0) = 0$:
$$U(x_m) = \frac{1}{2}kx_m^2$$
In general, for any extension or compression $x$, $U(x) = \frac{1}{2}kx^2$.

**5. Relation Between Conservative Force and Potential Energy:** Consider a particle displaced by an infinitesimal distance $dx$ along the $x$-axis under a conservative force $F(x)$. The small work done by the conservative force is $dW_c = F(x)\,dx$. By definition, the change in potential energy is $dU = -dW_c$. Combining the two expressions gives:
$$dU = -F(x)\,dx \implies F(x) = -\frac{dU}{dx}$$
In three dimensions, $\vec{F} = -\left(\frac{\partial U}{\partial x}\hat{i} + \frac{\partial U}{\partial y}\hat{j} + \frac{\partial U}{\partial z}\hat{k}\right) = -\nabla U$.

**6. Conservation of Mechanical Energy (Freely Falling Body):** Consider a body of mass $m$ dropped from rest at point $A$, at a height $H$ above the ground. Let $B$ be an intermediate point at a distance $x$ below $A$ (height $H - x$ above the ground), and let $C$ be the point just before striking the ground (height $0$).
* **At point $A$:** $v_A = 0 \implies K_A = 0$ and $U_A = mgH$. Total energy: $E_A = K_A + U_A = mgH$.
* **At point $B$:** From $v_B^2 - 0^2 = 2gx$, we get $v_B^2 = 2gx$. Thus $K_B = \frac{1}{2}mv_B^2 = mgx$ and $U_B = mg(H - x)$. Total energy: $E_B = mgx + mg(H - x) = mgH$.
* **At point $C$:** From $v_C^2 - 0^2 = 2gH$, we get $v_C^2 = 2gH$. Thus $K_C = \frac{1}{2}mv_C^2 = mgH$ and $U_C = 0$. Total energy: $E_C = mgH + 0 = mgH$.
Since $E_A = E_B = E_C = mgH$, the total mechanical energy remains constant throughout free fall.

**7. Instantaneous Power ($P = \vec{F}\cdot\vec{v}$):** By definition, instantaneous power is the time rate of doing work:
$$P = \frac{dW}{dt}$$
For an infinitesimal displacement $d\vec{r}$ occurring in time $dt$ under a force $\vec{F}$, $dW = \vec{F}\cdot d\vec{r}$. Substituting this in:
$$P = \frac{\vec{F}\cdot d\vec{r}}{dt} = \vec{F}\cdot\left(\frac{d\vec{r}}{dt}\right) = \vec{F}\cdot\vec{v} = Fv\cos\theta$$

**8. Loss of Kinetic Energy in a 1D Completely Inelastic Collision:** Let a body of mass $m_1$ moving with velocity $u_1$ collide head-on with a stationary body of mass $m_2$ ($u_2 = 0$), and let both stick together to move with common final velocity $v_f$. By conservation of linear momentum:
$$m_1 u_1 = (m_1 + m_2)v_f \implies v_f = \frac{m_1 u_1}{m_1 + m_2}$$
Initial kinetic energy is $K_i = \frac{1}{2}m_1 u_1^2$. Final kinetic energy is:
$$K_f = \frac{1}{2}(m_1 + m_2)v_f^2 = \frac{1}{2}(m_1 + m_2)\left(\frac{m_1 u_1}{m_1 + m_2}\right)^2 = \frac{m_1^2 u_1^2}{2(m_1 + m_2)}$$
The loss in kinetic energy is:
$$\Delta K = K_i - K_f = \frac{1}{2}m_1 u_1^2 - \frac{m_1^2 u_1^2}{2(m_1 + m_2)} = \frac{m_1 u_1^2(m_1 + m_2 - m_1)}{2(m_1 + m_2)} = \frac{1}{2}\left(\frac{m_1 m_2}{m_1 + m_2}\right)u_1^2$$
Since $\Delta K > 0$, kinetic energy is always lost in a completely inelastic collision.

**9. Final Velocities in a 1D Elastic Collision:** Let masses $m_1$ and $m_2$ moving with initial velocities $u_1$ and $u_2$ along the same straight line collide elastically, attaining final velocities $v_1$ and $v_2$. By conservation of linear momentum:
$$m_1 u_1 + m_2 u_2 = m_1 v_1 + m_2 v_2 \implies m_1(u_1 - v_1) = m_2(v_2 - u_2) \quad \text{--- (1)}$$
By conservation of kinetic energy:
$$\frac{1}{2}m_1 u_1^2 + \frac{1}{2}m_2 u_2^2 = \frac{1}{2}m_1 v_1^2 + \frac{1}{2}m_2 v_2^2 \implies m_1(u_1^2 - v_1^2) = m_2(v_2^2 - u_2^2) \quad \text{--- (2)}$$
Dividing equation (2) by equation (1):
$$\frac{m_1(u_1 - v_1)(u_1 + v_1)}{m_1(u_1 - v_1)} = \frac{m_2(v_2 - u_2)(v_2 + u_2)}{m_2(v_2 - u_2)} \implies u_1 + v_1 = v_2 + u_2$$
Rearranging gives the relative velocity relation:
$$v_2 - v_1 = u_1 - u_2 \quad \text{--- (3)}$$
From (3), $v_2 = u_1 - u_2 + v_1$. Substituting into (1):
$$m_1(u_1 - v_1) = m_2(u_1 - 2u_2 + v_1) \implies (m_1 + m_2)v_1 = (m_1 - m_2)u_1 + 2m_2 u_2$$
$$v_1 = \left(\frac{m_1 - m_2}{m_1 + m_2}\right)u_1 + \left(\frac{2m_2}{m_1 + m_2}\right)u_2$$
Similarly, substituting $v_1 = v_2 - u_1 + u_2$ into (1) gives:
$$v_2 = \left(\frac{2m_1}{m_1 + m_2}\right)u_1 + \left(\frac{m_2 - m_1}{m_1 + m_2}\right)u_2$$

**10. Critical Speeds and Tension in Vertical Circular Motion (Massless String):** Consider a particle of mass $m$ tied to a light string of length $R$ whirled in a vertical circle. Let the speed at the lowest point $A$ be $u$ and at the highest point $B$ (height $2R$ above $A$) be $v_B$. At the highest point $B$, gravity and tension both point downward toward the center, providing centripetal force:
$$T_B + mg = \frac{mv_B^2}{R} \implies T_B = \frac{mv_B^2}{R} - mg$$
To just complete the vertical circle without the string going slack, the minimum tension at the top is $T_B = 0$:
$$\frac{mv_{B,\min}^2}{R} = mg \implies v_{B,\min} = \sqrt{gR}$$
Applying conservation of mechanical energy between lowest point $A$ and highest point $B$:
$$\frac{1}{2}mu_{\min}^2 = \frac{1}{2}mv_{B,\min}^2 + mg(2R) = \frac{1}{2}mgR + 2mgR = \frac{5}{2}mgR \implies u_{\min} = \sqrt{5gR}$$
At the horizontal position $C$ (height $R$ above $A$):
$$\frac{1}{2}m(5gR) = \frac{1}{2}mv_C^2 + mgR \implies v_C = \sqrt{3gR}$$
At the lowest point $A$, tension acts upward and weight downward, so $T_A - mg = \frac{mu^2}{R}$. Subtracting the top tension equation $T_B + mg = \frac{mv_B^2}{R}$ and using $u^2 - v_B^2 = 4gR$ gives:
$$T_A - T_B = 2mg + \frac{m(u^2 - v_B^2)}{R} = 2mg + 4mg = 6mg$$

![Vertical circular motion free-body diagram](../../../public/images/wep/vertical-circle.png)
*Figure 3: Free-body diagram for a mass $m$ on a light string of length $R$ at the bottom, horizontal, and top points.*

## ncert solutions

**In-Text Examples:**

* **Example 5.1:** Angle between $\vec{F} = (3\hat{i} + 4\hat{j} - 5\hat{k})$ and $\vec{d} = (5\hat{i} + 4\hat{j} + 3\hat{k})$ and projection of $\vec{F}$ on $\vec{d}$.
  $$\vec{F}\cdot\vec{d} = (3)(5) + (4)(4) + (-5)(3) = 16$$
  $$F = \sqrt{3^2 + 4^2 + (-5)^2} = \sqrt{50}, \quad d = \sqrt{5^2 + 4^2 + 3^2} = \sqrt{50}$$
  $$\cos\theta = \frac{\vec{F}\cdot\vec{d}}{Fd} = \frac{16}{50} = 0.32 \implies \theta = \cos^{-1}(0.32)$$
  Projection of $\vec{F}$ on $\vec{d}$ is $F\cos\theta = \frac{\vec{F}\cdot\vec{d}}{d} = \frac{16}{\sqrt{50}}$.

* **Example 5.2:** A cyclist skids to a stop in $10\text{ m}$ under an opposing road force of $200\text{ N}$.
  (a) Work done by the road on the cycle: $W = Fd\cos 180^\circ = 200 \times 10 \times (-1) = \mathbf{-2000\text{ J}}$.
  (b) Work done by the cycle on the road: Since the road undergoes zero displacement, $W = \mathbf{0\text{ J}}$.

* **Example 5.3:** A raindrop of mass $1.00\text{ g}$ falls from height $1.00\text{ km}$ and hits the ground with speed $50.0\text{ m/s}$.
  (a) Work done by gravity: $W_g = mgh = (10^{-3})(10)(1000) = \mathbf{10.0\text{ J}}$.
  (b) Work done by unknown resistive force: By the work–energy theorem, $W_g + W_r = \Delta K = \frac{1}{2}mv^2 - 0 = \frac{1}{2}(10^{-3})(50)^2 = 1.25\text{ J}$. Thus $W_r = 1.25 - 10.0 = \mathbf{-8.75\text{ J}}$.

* **Example 5.4:** A woman pushes a trunk on a rough railway platform with $100\text{ N}$ for $10\text{ m}$, then her force decreases linearly to $50\text{ N}$ over the next $10\text{ m}$. Opposing friction is constant at $50\text{ N}$ throughout the $20\text{ m}$.
  Work by woman = area of rectangle ($0$ to $10\text{ m}$) + area of trapezium ($10$ to $20\text{ m}$) $= (100 \times 10) + \frac{1}{2}(100 + 50)(10) = 1000 + 750 = \mathbf{1750\text{ J}}$.
  Work by friction $= (-50) \times 20 = \mathbf{-1000\text{ J}}$.

* **Example 5.5:** A block of mass $m = 1\text{ kg}$ moving on a horizontal surface with speed $v_i = 2\text{ m/s}$ enters a rough patch ($x = 0.10\text{ m}$ to $2.01\text{ m}$) where retarding force is $F_r = -\frac{k}{x}$ with $k = 0.5\text{ J}$. Find final KE and speed.
  $$K_f = K_i + \int_{0.10}^{2.01} \left(-\frac{k}{x}\right)dx = \frac{1}{2}(1)(2)^2 - 0.5\ln\left(\frac{2.01}{0.10}\right) = 2 - 0.5\ln(20.1) \approx 2 - 1.5 = \mathbf{0.5\text{ J}}$$
  $$v_f = \sqrt{\frac{2K_f}{m}} = \sqrt{2(0.5)} = \mathbf{1\text{ m/s}}$$

* **Example 5.6:** A bob of mass $m$ suspended by a light string of length $L$ is given horizontal velocity $v_0$ at lowest point $A$ so it just completes a vertical circle.
  (i) Minimum speed at $A$: At the highest point $C$, $T_C = 0 \implies v_C = \sqrt{gL}$. By energy conservation: $\frac{1}{2}mv_0^2 = \frac{1}{2}mv_C^2 + 2mgL = \frac{5}{2}mgL \implies v_0 = \mathbf{\sqrt{5gL}}$.
  (ii) Speed at horizontal point $B$: $\frac{1}{2}m(5gL) = \frac{1}{2}mv_B^2 + mgL \implies v_B = \mathbf{\sqrt{3gL}}$.
  (iii) Ratio of kinetic energies: $\frac{K_B}{K_C} = \frac{\frac{1}{2}mv_B^2}{\frac{1}{2}mv_C^2} = \frac{3gL}{gL} = \mathbf{3:1}$.

* **Example 5.7:** A $1000\text{ kg}$ car moving at $18\text{ km/h}$ ($5\text{ m/s}$) on a smooth road hits a horizontal spring of constant $k = 5.25 \times 10^3\text{ N/m}$. Find maximum compression $x_m$.
  $$\frac{1}{2}kx_m^2 = \frac{1}{2}mv^2 \implies x_m = v\sqrt{\frac{m}{k}} = 5\sqrt{\frac{1000}{5250}} \approx \mathbf{2.18\text{ m}}$$
  (With the NCERT textbook value $k = 6.25 \times 10^3\text{ N/m}$, $x_m = 5\sqrt{\frac{1000}{6250}} = \mathbf{2.00\text{ m}}$.)

* **Example 5.8:** Repeat Example 5.7 with coefficient of friction $\mu = 0.5$ between car tyres and road ($g = 10\text{ m/s}^2$).
  $$\frac{1}{2}mv^2 - \frac{1}{2}kx_m^2 = \mu mg x_m \implies \frac{1}{2}(6250)x_m^2 + 5000x_m - 12500 = 0$$
  Dividing by $625$: $5x_m^2 + 8x_m - 20 = 0 \implies x_m = \frac{-8 + \sqrt{64 + 400}}{10} \approx \mathbf{1.35\text{ m}}$.

* **Example 5.9:** An elevator of mass $1800\text{ kg}$ (with passengers) moves up at constant speed $2\text{ m/s}$. Frictional force opposing motion is $4000\text{ N}$. Find minimum motor power ($g = 10\text{ m/s}^2$).
  $$F = mg + f = 18000 + 4000 = 22000\text{ N}$$
  $$P = Fv = 22000 \times 2 = \mathbf{44000\text{ W} = 44\text{ kW} \approx 59\text{ hp}}$$

---

**Back Exercise Questions:**

* **Q5.1 (Sign of work done):**
  (a) Man lifting a bucket out of a well by a rope: **Positive** (force and displacement are both upward).
  (b) Gravitational force in the same case: **Negative** (weight acts downward while displacement is upward).
  (c) Friction on a body sliding down an inclined plane: **Negative** (friction opposes motion down the plane).
  (d) Applied force on a body moving with uniform velocity on a rough horizontal plane: **Positive** (applied force acts in the direction of motion).
  (e) Resistive force of air on a vibrating pendulum: **Negative** (air drag always opposes instantaneous velocity).

* **Q5.2:** A body of mass $2\text{ kg}$ initially at rest moves under a horizontal force of $7\text{ N}$ on a table with $\mu_k = 0.1$ ($g = 9.8\text{ m/s}^2$).
  Friction $f = \mu_k mg = 0.1 \times 2 \times 9.8 = 1.96\text{ N}$. Net force $F_{\text{net}} = 7 - 1.96 = 5.04\text{ N}$. Acceleration $a = \frac{5.04}{2} = 2.52\text{ m/s}^2$. Displacement in $10\text{ s}$: $s = \frac{1}{2}at^2 = \frac{1}{2}(2.52)(100) = 126\text{ m}$.
  (a) Work by applied force: $W_F = 7 \times 126 = \mathbf{882\text{ J}}$.
  (b) Work by friction: $W_f = -1.96 \times 126 = \mathbf{-246.96\text{ J}}$.
  (c) Work by net force: $W_{\text{net}} = 5.04 \times 126 = \mathbf{635.04\text{ J}}$.
  (d) Change in KE: From $v = at = 25.2\text{ m/s}$, $\Delta K = \frac{1}{2}(2)(25.2)^2 = \mathbf{635.04\text{ J}}$ (equals $W_{\text{net}}$).

* **Q5.3 (Which potential energy curves cannot represent total energy $E$?):** A particle cannot exist in any region where $U(x) > E$, because that would make kinetic energy $K = E - U(x) < 0$, which is impossible. Thus: (a) impossible for $x > a$; (b) impossible everywhere since $U(x) > E$ for all $x$; (c) possible only for $a < x < b$; (d) possible only for $-b/2 < x < -a/2$ and $a/2 < x < b/2$.

![Four potential energy curves compared against total energy E](../../../public/images/wep/ncert-q5-3-curves.png)
*Figure 4: NCERT Q5.3 potential energy curves (a)–(d) plotted against total energy $E$.*

* **Q5.4:** Total energy of a particle in a 1D force field is $E = 1\text{ J}$ with potential energy $U(x) = \frac{1}{2}kx^2$ ($k = 0.5\text{ N/m}$). Show it turns back at $x = \pm 2\text{ m}$.
  At turning points, $K = 0 \implies U(x) = E \implies \frac{1}{2}(0.5)x^2 = 1 \implies x^2 = 4 \implies x = \mathbf{\pm 2\text{ m}}$.

* **Q5.5 (Conceptual):**
  (a) Rocket casing burns up due to friction: Heat energy comes from the **rocket itself** (loss of its mechanical/chemical energy), not the atmosphere.
  (b) Comets in elliptical orbits: Gravitational force is conservative, so work done over every complete closed orbit is **zero**.
  (c) Artificial satellite losing height: As it loses height, PE decreases; total energy decreases due to air resistance, while KE **increases** (orbital speed increases).
  (d) Two men carrying a load — one lifts up, one walks horizontally: Carrying a load horizontally requires **no work against gravity** ($\theta = 90^\circ$), only against friction/muscular effort.

* **Q5.6 (Correct alternatives):**
  (a) When a conservative force does positive work on a body, its potential energy **decreases**.
  (b) Work done by a body against friction always results in a loss of its **kinetic energy**.
  (c) Rate of change of total momentum of a many-particle system is proportional to the **external force** on the system.
  (d) In an inelastic collision of two bodies, the **total linear momentum** does not change after collision.

* **Q5.7 (True/False):**
  (a) **False** — in an elastic collision, individual momenta and KEs can change; only the *total* momentum and KE of the system are conserved.
  (b) **False** — total energy is always conserved, even when internal forces are non-conservative.
  (c) **False** — work done in moving around a closed loop is zero only for *conservative* forces, not non-conservative forces like friction.
  (d) **True** — in an inelastic collision, final KE is always less than initial KE (unless internal energy is released).

* **Q5.8 (Reasons):**
  (a) In an elastic collision of two billiard balls, KE is **not** conserved *during* the short collision time — part of it is temporarily stored as elastic potential energy of deformation before being fully converted back into KE.
  (b) Linear momentum **is** conserved during the collision because internal impulsive forces cancel in pairs (Newton's third law) and external forces are negligible.
  (c) For an inelastic collision, total linear momentum is conserved during and after the collision, while total KE decreases permanently (converted to heat/sound/deformation).
  (d) If potential energy depends only on separation distance $r$ between two balls, the force is central and conservative, making the collision **elastic**.

* **Q5.9:** A body initially at rest undergoes 1D motion with constant acceleration. Power delivered at time $t$ is proportional to:
  $v = at$ and $F = ma$ (constant). Thus $P = Fv = ma^2 t \implies \mathbf{P \propto t}$.

* **Q5.10:** A body moves unidirectionally under a source of constant power. Its displacement in time $t$ is proportional to:
  $P = Fv = mv\frac{dv}{dt} \implies v^2 = \frac{2Pt}{m} \implies v \propto t^{1/2} \implies x = \int v\,dt \propto \mathbf{t^{3/2}}$.

* **Q5.11:** A body constrained to move along the $z$-axis is subjected to $\vec{F} = (-\hat{i} + 2\hat{j} + 3\hat{k})\text{ N}$. Work done in moving $4\text{ m}$ along the $z$-axis ($\vec{d} = 4\hat{k}\text{ m}$):
  $$W = \vec{F}\cdot\vec{d} = (-\hat{i} + 2\hat{j} + 3\hat{k})\cdot(4\hat{k}) = \mathbf{12\text{ J}}$$

* **Q5.12:** An electron and a proton are detected in a cosmic ray experiment, the electron with KE $10\text{ keV}$ and the proton with KE $100\text{ keV}$. Which is faster?
  $$v = \sqrt{\frac{2K}{m}} \implies \frac{v_e}{v_p} = \sqrt{\frac{K_e}{K_p}\cdot\frac{m_p}{m_e}} = \sqrt{\frac{10}{100}\cdot\frac{1.67 \times 10^{-27}}{9.11 \times 10^{-31}}} \approx \sqrt{183.3} \approx \mathbf{13.54}$$
  The **electron is faster** by a factor of about **$13.5$**.

* **Q5.13:** A raindrop of radius $2\text{ mm}$ falls from a height of $500\text{ m}$ with decreasing acceleration until terminal velocity. Find work done by gravity in the first and second halves of its journey.
  Mass $m = \rho\left(\frac{4}{3}\pi r^3\right) = 1000 \times \frac{4}{3}\pi(2 \times 10^{-3})^3 = 3.35 \times 10^{-5}\text{ kg}$.
  Work by gravity depends only on vertical drop ($h = 250\text{ m}$ in each half):
  $$W_{\text{1st half}} = W_{\text{2nd half}} = mgh = (3.35 \times 10^{-5})(9.8)(250) \approx \mathbf{0.082\text{ J}}$$
  If the drop reaches the ground at $10\text{ m/s}$, work by resistive force over the full $500\text{ m}$:
  $W_r = \Delta K - W_g = \frac{1}{2}(3.35 \times 10^{-5})(10)^2 - 0.164 = 0.001675 - 0.164 \approx \mathbf{-0.162\text{ J}}$.

* **Q5.14:** A molecule in a gas container hits a horizontal wall with speed $200\text{ m/s}$ at $30^\circ$ to the normal and rebounds with the same speed. Is momentum conserved? Is the collision elastic?
  **Momentum is conserved** (for the molecule + wall system; the molecule's normal component reverses, transferring momentum to the heavy wall). **The collision is elastic** because the speed (and hence kinetic energy) of the molecule is unchanged after rebound.

* **Q5.15:** A pump fills a $30\text{ m}^3$ tank at height $40\text{ m}$ in $15\text{ min}$ with $30\%$ efficiency.
  Mass $m = 1000 \times 30 = 3 \times 10^4\text{ kg}$. Useful output power $P_{\text{out}} = \frac{mgh}{t} = \frac{3 \times 10^4 \times 9.8 \times 40}{15 \times 60} = 13066.7\text{ W}$. Input electric power $P_{\text{in}} = \frac{P_{\text{out}}}{0.30} \approx \mathbf{43.6\text{ kW}}$.

* **Q5.16:** Two identical ball bearings in contact on a frictionless table are hit head-on by another identical ball bearing moving with speed $V$. Which of the three final states is possible (elastic collision)?
  Only **Case II** ($v_1 = 0,\ v_2 = 0,\ v_3 = V$) conserves **both** linear momentum ($mV = mV$) and kinetic energy ($\frac{1}{2}mV^2 = \frac{1}{2}mV^2$). Case I ($0,\ V/2,\ V/2$) gives $K_f = \frac{1}{4}mV^2$ and Case III ($V/3,\ V/3,\ V/3$) gives $K_f = \frac{1}{6}mV^2$ — neither conserves kinetic energy.

* **Q5.17:** A simple pendulum bob A is released from horizontal position ($L = 1.5\text{ m}$) and strikes an identical bob B at rest on a table. How high does bob A rise if the collision is elastic?
  Because both bobs have **equal mass** and the collision is **elastic**, they completely swap velocities: bob A comes instantaneously to **rest** ($v_A = 0$) and transfers all its kinetic energy to bob B. Therefore bob A rises to **height $0\text{ m}$**.

* **Q5.18:** A pendulum bob is released from horizontal position ($L = 1.5\text{ m}$). What is its speed at the lowermost point if $5\%$ of its initial energy is dissipated against air resistance?
  $$95\%\text{ of }mgL = \frac{1}{2}mv^2 \implies v = \sqrt{2 \times 0.95 \times 9.8 \times 1.5} = \sqrt{27.93} \approx \mathbf{5.28\text{ m/s}}$$

* **Q5.19:** A trolley of mass $300\text{ kg}$ carrying a sandbag of $25\text{ kg}$ moves uniformly at $27\text{ km/h}$ ($7.5\text{ m/s}$) on a frictionless track. Sand leaks out at $0.05\text{ kg/s}$. What is the speed of the trolley after the bag is empty?
  The leaking sand leaves with the **same horizontal velocity** as the trolley, so it exerts **zero net horizontal force** on the trolley. Therefore the speed remains unchanged at $\mathbf{27\text{ km/h}}$ ($7.5\text{ m/s}$).

* **Q5.20:** A body of mass $0.5\text{ kg}$ moves along a straight line with velocity $v = ax^{3/2}$ where $a = 5\text{ m}^{-1/2}\text{s}^{-1}$. Find work done by the net force from $x = 0$ to $x = 2\text{ m}$.
  At $x = 0$: $v_i = 0 \implies K_i = 0$. At $x = 2\text{ m}$: $v_f = 5(2)^{3/2} = 5\sqrt{8}\text{ m/s}$.
  $$W = \Delta K = \frac{1}{2}(0.5)\left(5\sqrt{8}\right)^2 - 0 = 0.25 \times 25 \times 8 = \mathbf{50\text{ J}}$$

* **Q5.21:** Blades of a windmill sweep out a circle of area $A$. Wind passes at velocity $v$ perpendicular to the circle (air density $\rho$).
  (a) Mass of air passing in time $t$: $m = \rho A v t$.
  (b) Kinetic energy of that air: $K = \frac{1}{2}mv^2 = \mathbf{\frac{1}{2}\rho A v^3 t}$.
  (c) If $25\%$ of wind energy becomes electrical energy ($A = 30\text{ m}^2$, $v = 36\text{ km/h} = 10\text{ m/s}$, $\rho = 1.2\text{ kg/m}^3$):
  $$P_{\text{elec}} = 0.25 \times \frac{1}{2}(1.2)(30)(10)^3 = \mathbf{4500\text{ W} = 4.5\text{ kW}}$$

* **Q5.22:** A person of mass $60\text{ kg}$ trying to lose weight lifts a $10\text{ kg}$ mass $1000$ times to a height of $0.5\text{ m}$ ($g = 9.8\text{ m/s}^2$).
  (a) Work done against gravity: $W = 1000 \times mgh = 1000 \times 10 \times 9.8 \times 0.5 = \mathbf{4.9 \times 10^4\text{ J}}$.
  (b) Fat supplies $3.8 \times 10^7\text{ J/kg}$ converted to mechanical energy at $20\%$ efficiency. Mechanical energy per kg of fat $= 0.20 \times 3.8 \times 10^7 = 7.6 \times 10^6\text{ J/kg}$.
  Mass of fat used $= \frac{4.9 \times 10^4}{7.6 \times 10^6} \approx \mathbf{6.45 \times 10^{-3}\text{ kg} = 6.45\text{ g}}$.

* **Q5.23:** A family uses $8\text{ kW}$ of power. Direct solar energy incident is $200\text{ W/m}^2$ with $20\%$ conversion efficiency.
  (a) Effective electrical output per square meter $= 0.20 \times 200 = 40\text{ W/m}^2$. Area required $= \frac{8000}{40} = \mathbf{200\text{ m}^2}$.
  (b) Compare with roof area of a typical house: roughly **$14\text{ m} \times 14\text{ m}$**, which is comparable to the roof area of a large independent house.

## jee mains notes

**Frame Dependence of Work, KE & Work–Energy Theorem:**
* Work done by any external force (gravity, friction, tension, normal) depends on the **reference frame** because displacement $d\vec{r}$ depends on the frame.
* **Exception — Internal spring force & static friction pair:** Net work done by a spring on both connected blocks depends only on the relative extension/compression $\Delta x$, so it is **frame-independent**.
* **Non-inertial frame (accelerating frame with $\vec{a}_0$):** The work–energy theorem remains valid provided you include the work done by the pseudo force $\vec{F}_{\text{pseudo}} = -m\vec{a}_0$:
  $$W_{\text{real}} + W_{\text{pseudo}} = \Delta K_{\text{non-inertial}}$$
* **Constraint check for normal/tension:** Net work done by ideal inextensible string tension on an entire connected system of blocks is **always zero** ($\sum \vec{T}\cdot\vec{v} = 0$). Same for normal reaction between two rigid bodies in contact.

**Checking Whether a Force is Conservative:**
* A force $\vec{F} = F_x\hat{i} + F_y\hat{j} + F_z\hat{k}$ is conservative if and only if its curl is zero ($\nabla \times \vec{F} = \vec{0}$), i.e.:
  $$\frac{\partial F_x}{\partial y} = \frac{\partial F_y}{\partial x}, \qquad \frac{\partial F_y}{\partial z} = \frac{\partial F_z}{\partial y}, \qquad \frac{\partial F_z}{\partial x} = \frac{\partial F_x}{\partial z}$$
* Any **central force** $\vec{F} = f(r)\hat{r}$ (magnitude depends only on distance $r$ from a fixed point) is always conservative.
* For a conservative force, write the line integral directly as a total differential (e.g., $y\,dx + x\,dy = d(xy)$, $2xy\,dx + x^2\,dy = d(x^2 y)$) to evaluate path-independent work in seconds.

**Potential Energy Curve $U(x)$ & Equilibrium Analysis:**
* Force is the **negative slope** of the $U$–$x$ curve: $F(x) = -\frac{dU}{dx}$.
* **Stable equilibrium:** $F = 0$ and $\frac{d^2U}{dx^2} > 0$ (local minimum of $U$; maximum KE).
* **Unstable equilibrium:** $F = 0$ and $\frac{d^2U}{dx^2} < 0$ (local maximum of $U$).
* **Neutral equilibrium:** $F = 0$ and $\frac{d^2U}{dx^2} = 0$ (flat $U(x)$).
* **Forbidden region:** Where $U(x) > E$ (total energy line), $K < 0$ is impossible. **Turning points** occur where $U(x) = E$ ($v = 0$).
* **Standard JEE potential:** $U(r) = \frac{a}{r^2} - \frac{b}{r}$ has equilibrium at $r_0 = \frac{2a}{b}$, with $U_{\min} = -\frac{b^2}{4a}$ (stable).

![Potential energy U(x) curve with equilibrium points and turning points](../../../public/images/wep/ux-equilibrium.png)
*Figure 5: $U(x)$ curve marking stable, unstable, and neutral equilibrium positions along with turning points and forbidden regions for total energy $E$.*

**Spring Systems (JEE High-Yield Patterns):**
* **Slowly lowering a block of mass $m$** on a vertical spring: equilibrium extension is $x_0 = \frac{mg}{k}$.
* **Suddenly releasing a block of mass $m$** from the natural length of a vertical spring: maximum extension is **$x_{\max} = \frac{2mg}{k}$** (twice the equilibrium extension, because $mgx_{\max} = \frac{1}{2}kx_{\max}^2$).

![Vertical spring-block system comparing natural length, equilibrium, and max extension](../../../public/images/wep/spring-extension.png)
*Figure 6: Vertical spring at natural length ($x = 0$), equilibrium when slowly lowered ($x_0 = mg/k$), and max extension when suddenly released ($x_{\max} = 2mg/k$).*

* **Two-block spring system on a smooth floor:** If blocks $m_1, m_2$ move with velocities $u_1, u_2$, at **maximum compression or extension**, both move with the common velocity of the center of mass $v_{\text{cm}} = \frac{m_1 u_1 + m_2 u_2}{m_1 + m_2}$, and:
  $$\frac{1}{2}kx_{\max}^2 = \frac{1}{2}\mu(u_1 - u_2)^2, \qquad \mu = \frac{m_1 m_2}{m_1 + m_2}$$
* **Lifting a lower block $m_2$ off the ground** by pulling an upper block $m_1$ attached via a spring: Minimum extension needed in the spring is $kx = m_2 g$. Apply work–energy theorem from initial state to lift-off moment.
* **Cutting a spring:** $k_1 L_1 = k_2 L_2 = kL$. For springs in series: $\frac{1}{k_{\text{eq}}} = \sum \frac{1}{k_i}$. For parallel: $k_{\text{eq}} = \sum k_i$.

**Vertical Circular Motion (All Standard Conditions):**
* **String (length $R$):**
  * $u_{\text{bottom}} \ge \sqrt{5gR} \implies$ completes full vertical circle ($T_{\text{top}} \ge 0$).
  * $\sqrt{2gR} < u_{\text{bottom}} < \sqrt{5gR} \implies$ **slackens** ($T = 0$) in the upper half ($90^\circ < \theta < 180^\circ$ from lowest point) and becomes a projectile. At the point of leaving the circle, $\cos\phi = -\frac{v^2}{gR}$ (where $\phi$ is angle from lowest vertical).
  * $u_{\text{bottom}} \le \sqrt{2gR} \implies$ oscillates in the lower half ($v = 0$ before/at horizontal).
* **Massless rod / circular tube:** $u_{\text{bottom}} \ge \sqrt{4gR}$ is enough to complete the circle ($v_{\text{top}} = 0$).
* **Block sliding off a smooth fixed sphere of radius $R$ from the top:** Loses contact at angle $\theta$ from top vertical where $\cos\theta = \frac{2}{3}$ (height $h = \frac{2}{3}R$ from center, drop $\Delta h = \frac{R}{3}$). If given initial speed $u$ at the top, $\cos\theta = \frac{2}{3} + \frac{u^2}{3gR}$.

![Block sliding off a smooth fixed sphere showing point of contact loss](../../../public/images/wep/sphere-sliding.png)
*Figure 7: Block sliding from rest at the top of a smooth fixed sphere loses contact at $\cos\theta = 2/3$ ($h = 2R/3$, vertical drop $R/3$).*

**Power & Variable-Mass / Fluid Systems:**
* **Constant power $P$ starting from rest:** $v = \sqrt{\frac{2Pt}{m}}$, $x = \frac{2}{3}\sqrt{\frac{2P}{m}}\,t^{3/2}$, $a = \sqrt{\frac{P}{2mt}}$, and $x = \frac{mv^3}{3P}$.
* **Constant acceleration $a$ starting from rest:** $P = ma^2 t \implies P \propto t$ and $P_{\text{avg}} = \frac{1}{2}P_{\text{final}}$.
* **Pumping water through a pipe of area $A$ at speed $v$:** Mass flow rate $\frac{dm}{dt} = \rho A v$.
  * Power to eject water horizontally (KE only): $P = \frac{1}{2}\rho A v^3$.
  * Power to lift water to height $h$ **and** eject at speed $v$: $P = \rho A v\left(gh + \frac{1}{2}v^2\right)$.
* **Maximum efficiency / velocity:** For a vehicle with engine power $P$ and constant resistive force $f$, maximum (terminal) speed is $v_{\max} = \frac{P}{f}$.

**Chains, Cables & Centre-of-Mass Work:**
* Work done against gravity to lift or reshape a flexible chain of mass $M$ is always:
  $$W_g = -Mg\,\Delta y_{\text{cm}}$$
* Pulling a hanging fraction $\frac{1}{n}$ of a uniform chain (mass $M$, length $L$) back onto a smooth table: $W = \frac{MgL}{2n^2}$.
* Speed of a uniform chain slipping off a smooth table when its $\frac{1}{n}$-th part was initially hanging (just as the whole chain leaves): $v = \sqrt{gL\left(1 - \frac{1}{n^2}\right)}$.

**Collisions (1D, 2D & Bouncing):**
* **Restitution $e$:** Defined strictly along the **line of impact** (common normal at contact):
  $$e = \frac{v_{2n} - v_{1n}}{u_{1n} - u_{2n}}$$
* **Components perpendicular to the line of impact** (tangential) remain **unchanged** for smooth surfaces.
* **Head-on 1D collision general loss of KE:** $\Delta K = \frac{1}{2}\frac{m_1 m_2}{m_1 + m_2}(u_1 - u_2)^2(1 - e^2)$.
* **Maximum fractional KE transfer** in a 1D elastic collision ($m_1$ hits stationary $m_2$):
  $$\frac{\Delta K}{K_i} = \frac{4m_1 m_2}{(m_1 + m_2)^2}$$
  Equals $1$ ($100\%$) when $m_1 = m_2$.
* **Ball dropped from $h_0$ onto a horizontal floor ($e$):**
  * After $n$ bounces: $v_n = e^n\sqrt{2gh_0}$, $h_n = e^{2n}h_0$.
  * Total distance before stopping: $D = h_0\left(\frac{1 + e^2}{1 - e^2}\right)$.
  * Total time before stopping: $T = \sqrt{\frac{2h_0}{g}}\left(\frac{1 + e}{1 - e}\right)$.
* **Oblique collision with a smooth wall:** If a ball hits at angle $\alpha$ to the normal and rebounds at angle $\beta$ to the normal, $\tan\beta = \frac{\tan\alpha}{e}$ (since tangential velocity $u\sin\alpha$ is unchanged and normal velocity becomes $eu\cos\alpha$).

## jee mains questions

**Q1.** A body of mass $2\text{ kg}$ is driven by an engine delivering a constant power of $1\text{ J/s}$. The body starts from rest and moves in a straight line. After $9\text{ s}$, the distance moved by the body is:
(A) $12\text{ m}$ &emsp; (B) $18\text{ m}$ &emsp; (C) $24\text{ m}$ &emsp; (D) $9\text{ m}$

::: details Show Solution
For constant power $P$ starting from rest:
$$P = mv\frac{dv}{dt} \implies \int_0^v v\,dv = \int_0^t \frac{P}{m}\,dt \implies v = \sqrt{\frac{2Pt}{m}}$$
Integrating again to find displacement $x$:
$$x = \int_0^t \sqrt{\frac{2P}{m}}\,t^{1/2}\,dt = \frac{2}{3}\sqrt{\frac{2P}{m}}\,t^{3/2}$$
Substituting $P = 1\text{ J/s}$, $m = 2\text{ kg}$, and $t = 9\text{ s}$:
$$x = \frac{2}{3}\sqrt{\frac{2(1)}{2}}\,(9)^{3/2} = \frac{2}{3}(1)(27) = \mathbf{18\text{ m}}$$
**Answer: (B)**
:::

**Q2.** A force $\vec{F} = (2x\hat{i} + 3y^2\hat{j})\text{ N}$ acts on a particle in the $xy$-plane. Find the work done by this force in moving the particle from $(0, 0)$ to $(2\text{ m}, 1\text{ m})$.
(A) $4\text{ J}$ &emsp; (B) $5\text{ J}$ &emsp; (C) $6\text{ J}$ &emsp; (D) $7\text{ J}$

::: details Show Solution
$$W = \int_{\vec{r}_i}^{\vec{r}_f} \vec{F}\cdot d\vec{r} = \int_0^2 2x\,dx + \int_0^1 3y^2\,dy$$
$$W = \left[x^2\right]_0^2 + \left[y^3\right]_0^1 = (4 - 0) + (1 - 0) = \mathbf{5\text{ J}}$$
**Answer: (B)**
:::

**Q3.** If the linear momentum of a body is increased by $50\%$, what is the percentage increase in its kinetic energy?
(A) $50\%$ &emsp; (B) $100\%$ &emsp; (C) $125\%$ &emsp; (D) $225\%$

::: details Show Solution
Since $K = \frac{p^2}{2m}$, for a $50\%$ increase in momentum, $p_f = 1.5p_i$.
$$\frac{K_f}{K_i} = \left(\frac{p_f}{p_i}\right)^2 = (1.5)^2 = 2.25$$
$$\text{\% increase in } K = (2.25 - 1) \times 100\% = \mathbf{125\%}$$
**Answer: (C)**
:::

**Q4.** The potential energy of a particle in a conservative force field is given by $U(r) = \frac{a}{r^2} - \frac{b}{r}$, where $a$ and $b$ are positive constants. The distance of the particle from the origin in its stable equilibrium position is:
(A) $\frac{a}{2b}$ &emsp; (B) $\frac{b}{2a}$ &emsp; (C) $\frac{2a}{b}$ &emsp; (D) $\frac{a}{b}$

::: details Show Solution
At equilibrium, $F = -\frac{dU}{dr} = 0$:
$$\frac{dU}{dr} = -\frac{2a}{r^3} + \frac{b}{r^2} = 0 \implies \frac{b}{r^2} = \frac{2a}{r^3} \implies r = \mathbf{\frac{2a}{b}}$$
Checking stability: $\frac{d^2U}{dr^2} = \frac{6a}{r^4} - \frac{2b}{r^3}$. At $r = \frac{2a}{b}$, this simplifies to $\frac{b^4}{8a^3} > 0$, confirming stable equilibrium.
**Answer: (C)**
:::

**Q5.** A block of mass $m$ slides down a rough inclined plane of inclination $\theta$ and length $L$, starting from rest. If the coefficient of kinetic friction is $\mu$, its speed at the bottom of the incline is:
(A) $\sqrt{2gL(\sin\theta - \mu\cos\theta)}$ &emsp; (B) $\sqrt{2gL(\sin\theta + \mu\cos\theta)}$ &emsp; (C) $\sqrt{2gL\sin\theta}$ &emsp; (D) $\sqrt{gL(\sin\theta - \mu\cos\theta)}$

::: details Show Solution
![Free-body diagram of a block sliding down a rough incline](../../../public/images/wep/q5-incline-fbd.png)

Applying the work–energy theorem from top to bottom:
$$W_{\text{gravity}} + W_{\text{friction}} = \Delta K$$
$$mgL\sin\theta - \mu mgL\cos\theta = \frac{1}{2}mv^2 - 0$$
$$v = \mathbf{\sqrt{2gL(\sin\theta - \mu\cos\theta)}}$$
**Answer: (A)**
:::

**Q6.** A stone of mass $m$ tied to a light string of length $L$ is whirled in a vertical circle with the minimum speed required to complete the circle. What is the difference between the tensions in the string at the lowest and highest points?
(A) $2mg$ &emsp; (B) $4mg$ &emsp; (C) $5mg$ &emsp; (D) $6mg$

::: details Show Solution
At the highest point (critical condition): $T_{\text{top}} = 0$ and $v_{\text{top}} = \sqrt{gL}$.
By energy conservation, speed at the lowest point is $v_{\text{bottom}} = \sqrt{5gL}$.
At the lowest point:
$$T_{\text{bottom}} - mg = \frac{mv_{\text{bottom}}^2}{L} = \frac{m(5gL)}{L} = 5mg \implies T_{\text{bottom}} = 6mg$$
Therefore, $T_{\text{bottom}} - T_{\text{top}} = 6mg - 0 = \mathbf{6mg}$.
**Answer: (D)**
:::

**Q7.** A block of mass $m$ moving with velocity $v$ on a smooth horizontal surface collides head-on with an identical block of mass $m$ initially at rest attached to a massless spring of force constant $k$. The maximum compression of the spring is:
(A) $v\sqrt{\frac{m}{k}}$ &emsp; (B) $v\sqrt{\frac{m}{2k}}$ &emsp; (C) $v\sqrt{\frac{2m}{k}}$ &emsp; (D) $\frac{v}{2}\sqrt{\frac{m}{k}}$

::: details Show Solution
![Spring-block collision before impact and at maximum compression](../../../public/images/wep/q7-spring-collision.png)

At maximum compression, both blocks move with the same common velocity $v_c$. By momentum conservation:
$$mv = (m + m)v_c \implies v_c = \frac{v}{2}$$
By conservation of mechanical energy:
$$\frac{1}{2}mv^2 = \frac{1}{2}(2m)\left(\frac{v}{2}\right)^2 + \frac{1}{2}kx_{\max}^2$$
$$\frac{1}{2}kx_{\max}^2 = \frac{1}{2}mv^2 - \frac{1}{4}mv^2 = \frac{1}{4}mv^2 \implies x_{\max} = \mathbf{v\sqrt{\frac{m}{2k}}}$$
**Answer: (B)**
:::

**Q8.** A ball of mass $m$ moving with speed $u$ collides head-on with an identical stationary ball. If the coefficient of restitution is $e$, what is the ratio of their final velocities $\frac{v_1}{v_2}$?
(A) $\frac{1+e}{1-e}$ &emsp; (B) $\frac{1-e}{1+e}$ &emsp; (C) $\frac{e}{1+e}$ &emsp; (D) $\frac{1-e}{e}$

::: details Show Solution
From conservation of linear momentum:
$$mu = mv_1 + mv_2 \implies v_1 + v_2 = u \quad \text{--- (1)}$$
From the definition of coefficient of restitution:
$$e = \frac{v_2 - v_1}{u - 0} \implies v_2 - v_1 = eu \quad \text{--- (2)}$$
Adding (1) and (2): $v_2 = \frac{u(1+e)}{2}$. Subtracting (2) from (1): $v_1 = \frac{u(1-e)}{2}$.
$$\frac{v_1}{v_2} = \mathbf{\frac{1-e}{1+e}}$$
**Answer: (B)**
:::

**Q9.** A ball is dropped from a height $h_0$ onto a rigid horizontal floor. If the coefficient of restitution between the ball and the floor is $e$, what is the total distance travelled by the ball before it comes to rest?
(A) $h_0\left(\frac{1+e}{1-e}\right)$ &emsp; (B) $h_0\left(\frac{1+e^2}{1-e^2}\right)$ &emsp; (C) $h_0\left(\frac{1-e^2}{1+e^2}\right)$ &emsp; (D) $\frac{2h_0}{1-e^2}$

::: details Show Solution
![Repeated bounces of a ball showing decreasing peak heights](../../../public/images/wep/q9-bouncing-ball.png)

After the $n^{\text{th}}$ bounce, the ball rebounds to height $h_n = e^{2n}h_0$. The total distance travelled is:
$$D = h_0 + 2h_1 + 2h_2 + 2h_3 + \dots = h_0 + 2h_0(e^2 + e^4 + e^6 + \dots)$$
Summing the infinite geometric series ($e^2 < 1$):
$$D = h_0 + 2h_0\left(\frac{e^2}{1 - e^2}\right) = h_0\left(\frac{1 - e^2 + 2e^2}{1 - e^2}\right) = \mathbf{h_0\left(\frac{1 + e^2}{1 - e^2}\right)}$$
**Answer: (B)**
:::

**Q10.** Water is pumped out horizontally from a tube of cross-sectional area $A$ with speed $v$. If the density of water is $\rho$, what is the power delivered by the pump to the water?
(A) $\rho A v^2$ &emsp; (B) $\frac{1}{2}\rho A v^2$ &emsp; (C) $\frac{1}{2}\rho A v^3$ &emsp; (D) $\rho A v^3$

::: details Show Solution
Mass of water ejected per second:
$$\frac{dm}{dt} = \rho A v$$
Rate of kinetic energy imparted to the water (power):
$$P = \frac{dK}{dt} = \frac{1}{2}\left(\frac{dm}{dt}\right)v^2 = \frac{1}{2}(\rho A v)v^2 = \mathbf{\frac{1}{2}\rho A v^3}$$
**Answer: (C)**
:::
```[cite: 21]

Paste that over your existing `docs/physics/class-11/work-energy-power.md`, commit, and push—GitHub Actions will rebuild automatically.
