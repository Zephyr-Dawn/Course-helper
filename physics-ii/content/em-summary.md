# 电磁学模块总复习：场与路的统一、介质对偶与考场通关

从真空中的静止电荷出发（[第9章](#ch09)），引入金属导体与极化电介质的宏观响应（[第10章](#ch10)），经由稳恒电流构建“场”与“路”的桥梁（[第11章](#ch11)），进而将场源由静止电荷推广至稳恒电流与运动电荷（[第12章](#ch12)）及其激发的磁介质磁化效应（[第13章](#ch13)），最终跨入变化磁通激发涡旋电场与电磁感应的时变世界（[第14章](#ch14)）——电磁学六章实为一个层层递进、高度对称的统一大厦，并为第 15 章麦克斯韦引入**位移电流**补齐电磁波理论的最后一块拼图奠定全部基础。

## §S1.1 真空静电场与稳恒磁场的镜像对称总览 {#sem-1}

学习电磁学的最高效方法不是孤立记忆公式，而是紧抓**电场 $\vec{E}$ 与磁场 $\vec{B}$ 在场源结构、对称定理、力学效应及偶极子模型上的镜像对称与根本差异**。

| 比较维度 | 真空静电场 $\vec{E}$（第 9 章） | 真空稳恒磁场 $\vec{B}$（第 12 章） | 核心对称与差异辨析 |
| :--- | :--- | :--- | :--- |
| **激发场源** | 静止点电荷 $q$ 或电荷元 $\mathrm{d}q$ | 稳恒电流元 $I\mathrm{d}\vec{l}$ 或运动电荷 $q\vec{v}$ | 电荷为标量源；电流元为矢量源，自带方向 |
| **基本叠加定律** | [库仑定律](#ch09/s9-1)：$\mathrm{d}\vec{E} = \dfrac{\mathrm{d}q}{4\pi\varepsilon_0 r^2}\hat{r}$ | [毕-萨定律](#ch12/s12-1)：$\mathrm{d}\vec{B} = \dfrac{\mu_0 I\mathrm{d}\vec{l}\times\hat{r}}{4\pi r^2}$ | 均服从 $1/r^2$ 平方反比与矢量叠加；$B$ 多出叉乘 $\mathrm{d}\vec{l}\times\hat{r}$ |
| **闭合面通量（高斯定理）** | [静电场高斯定理](#ch09/s9-4)：$\oiint_S \vec{E}\cdot\mathrm{d}\vec{S} = \dfrac{1}{\varepsilon_0}\sum_{S\mathrm{in}} q$ | [磁场高斯定理](#ch12/s12-3)：$\oiint_S \vec{B}\cdot\mathrm{d}\vec{S} = 0$ | $\vec{E}$ **有源**（起于正电荷终于负电荷）；$\vec{B}$ **无源**（磁感线恒闭合，无磁单极子） |
| **闭合路径环流（环路定理）** | [静电场环路定理](#ch09/s9-6)：$\oint_L \vec{E}\cdot\mathrm{d}\vec{l} = 0$ | [安培环路定理](#ch12/s12-4)：$\oint_L \vec{B}\cdot\mathrm{d}\vec{l} = \mu_0\sum_{L\mathrm{in}} I$ | $\vec{E}$ **保守无旋**（可引入单值电势 $U$）；$\vec{B}$ **非保守有旋**（一般无单值磁标势） |
| **对称模板：球 / 环 / 螺线管** | [对称高斯求解](#ch09/s9-5)：球壳内 $E=0$、外 $\frac{q}{4\pi\varepsilon_0 r^2}$；均匀实球内 $E=\frac{\rho r}{3\varepsilon_0}$ | [细长直螺线管](#ch12/s12-4)：内 $B=\mu_0 nI$、外 $0$；环形螺线管：环内 $B=\frac{\mu_0 NI}{2\pi r}$、环外 $0$ | 高斯定理配闭合面，安培环路配闭合线；无对称性时必须回归微元积分 |
| **对称模板：柱 / 平面与厚板** | 长直柱外 $E=\frac{\lambda}{2\pi\varepsilon_0 r}$；厚板内 $E=\frac{\rho x}{\varepsilon_0}$、外 $\pm\frac{\rho d}{2\varepsilon_0}$ | 长直柱外 $B=\frac{\mu_0 I}{2\pi r}$、内 $\frac{\mu_0 Ir}{2\pi R^2}$；厚板内 $B=\mu_0 jx$、外 $\pm\frac{1}{2}\mu_0 jd$ | 厚板场强均线性过零点且板外恒定；但 $\vec{E}$ **垂直**板面，$\vec{B}$ **平行**板面 |
| **场对电荷 / 电流作用力** | 静电力 $\vec{F} = q\vec{E}$ | 安培力 $\mathrm{d}\vec{F} = I\mathrm{d}\vec{l}\times\vec{B}$，洛伦兹力 $\vec{F} = q\vec{v}\times\vec{B}$ | 静电力可做功改变动能；洛伦兹力永不做功（[安培力与霍尔效应](#ch12/s12-5)） |
| **偶极子力矩与势能** | 电偶极子 $\vec{p}=q\vec{l}$：$\vec{M}_e = \vec{p}\times\vec{E}$，$W_e = -\vec{p}\cdot\vec{E}$ | 磁偶极子 $\vec{m}$（即 $\vec{p}_m=NIS\hat{n}_e$）：$\vec{M}_m = \vec{m}\times\vec{B}$，$W_m = -\vec{m}\cdot\vec{B}$ | 均在 $\theta=0$ 处稳定平衡、$\theta=\pi$ 不稳定；注意磁力做功 $A = I\Delta\Phi_B$ |
| **远场偶极近似（$r \gg l,R$）** | [电偶极子](#ch09/s9-2)：$E_{\mathrm{axis}} = \frac{2p}{4\pi\varepsilon_0 r^3}$，$E_{\perp} = \frac{p}{4\pi\varepsilon_0 r^3}$ | [圆线圈远场](#ch12/s12-2)：$B_{\mathrm{axis}} = \frac{\mu_0 m}{2\pi r^3}$，$B_{\perp} = \frac{\mu_0 m}{4\pi r^3}$ | 同呈 $1/r^3$ 衰减且轴线远场恒为中垂线的 $2$ 倍 |

:::tip 高斯定理与安培环路定理的“对称性降维”与“挖补补偿”心法
1. **何时能脱去积分号？** 仅当场源满足球对称、轴对称或平面对称时，才可构造使 $E$（或 $B$）在积分面/线上大小恒定且与微元平行或正交的高斯面或安培环路；若为有限长带电棒、圆环/圆盘或有限长螺线管，切忌硬套积分定理，必须用[微元积分叠加](#ch09/s9-3)与[毕-萨定律](#ch12/s12-2)。
2. **偏心空腔如何破局？** 无论“带电球内挖偏心球腔”还是“载流圆柱内挖偏心圆柱腔”（[ch12 例12.5](#ch12/s12-4)），均采用**挖补叠加法（负电荷密度 $-\rho$ / 反向电流密度 $-\vec{j}$ 填补）**：实心球偏心腔内呈现匀强电场 $\vec{E} = \frac{\rho\vec{a}}{3\varepsilon_0}$，实心柱偏心腔内呈现匀强磁场 $\vec{B} = \frac{1}{2}\mu_0(\vec{j}\times\vec{a})$！
:::

## §S1.2 电介质与磁介质的严格对偶框架 {#sem-2}

第 10 章引入电位移矢量 $\vec{D}$、第 13 章引入磁场强度 $\vec{H}$，其核心动机完全一致：**用“仅以自由电荷/传导电流为通量或环流源”的辅助场，切断“求外场先要知束缚源、求束缚源又先要知总场”的循环依赖。** 然而两者在**符号与真空常量位置**上存在极易混淆的差异，必须严格对照记忆：

| 对比项目 | 静电场中的电介质（第 10 章） | 稳恒磁场中的磁介质（第 13 章） | 对偶差异与考试易错点 |
| :--- | :--- | :--- | :--- |
| **基本物理场 vs 辅助场** | $\vec{E}$（可测力场），辅助矢量 $\vec{D}$ | $\vec{B}$（可测力场），辅助矢量 $\vec{H}$ | $\vec{E}$ 与 $\vec{B}$ 才是决定作用力与能量的基本场 |
| **三矢量定义关系** | $\vec{D} = \varepsilon_0\vec{E} + \vec{P} \iff \vec{E} = \dfrac{\vec{D}-\vec{P}}{\varepsilon_0}$ | $\vec{H} = \dfrac{\vec{B}}{\mu_0} - \vec{M} \iff \vec{B} = \mu_0(\vec{H}+\vec{M})$ | **核心符号与常数差异**：$\vec{D}$ 中是 $+\vec{P}$ 且 $\varepsilon_0$ 乘 $\vec{E}$；$\vec{H}$ 中是 $-\vec{M}$ 且 $\mu_0$ 除 $\vec{B}$ |
| **线性各向同性本构** | $\vec{P} = \chi_e\varepsilon_0\vec{E}$，$\vec{D} = \varepsilon_0\varepsilon_r\vec{E} = \varepsilon\vec{E}$ | $\vec{M} = \chi_m\vec{H}$，$\vec{B} = \mu_0\mu_r\vec{H} = \mu\vec{H}$ | $\varepsilon_r = 1+\chi_e > 1$（永远削弱内场）；$\mu_r = 1+\chi_m$ 可大于 $1$ 也可略小于 $1$ |
| **仅含自由源的积分定理** | [有介质高斯定理](#ch10/s10-5)：$\oiint_S \vec{D}\cdot\mathrm{d}\vec{S} = \sum_{S\mathrm{in}} q_0$ | [有介质安培环路](#ch13/s13-3)：$\oint_L \vec{H}\cdot\mathrm{d}\vec{l} = \sum_{L\mathrm{in}} I_0$ | $\vec{D}$ 对应通量，$\vec{H}$ 对应环流 |
| **界面束缚源密度** | 束缚面电荷 $\sigma' = \vec{P}\cdot\hat{n}_e = P_n$ | 磁化面电流 $\vec{j}_m = \vec{M}\times\hat{n}_e$（$\alpha_m = M_{\parallel}$） | **点乘 vs 叉乘**：$\sigma'$ 取决于法向分量 $P_n$；$j_m$ 取决于切向分量 $M_{\parallel}$ |
| **宏观微观响应分类** | 无极分子（位移极化）、有极分子（取向极化），均 $\chi_e > 0$ | 抗磁质（拉莫尔进动，$\chi_m<0$）、顺磁质（取向磁化，$\chi_m>0$）、铁磁质（磁畴交换耦合） | 铁磁质具非线性 $\mu_r$、**磁滞回线**（剩磁 $B_r$、矫顽力 $H_c$、损耗 $\lvert\oint H\,\mathrm{d}B\rvert$）与**居里温度 $T_C$** |
| **无自由源界面边值条件** | $\sigma_0=0$ 时：$D_{1n} = D_{2n}$，$E_{1t} = E_{2t}$ | $\alpha_0=0$ 时：$B_{1n} = B_{2n}$，$H_{1t} = H_{2t}$ | 法向连续的是 $(\vec{D}, \vec{B})$，切向连续的是 $(\vec{E}, \vec{H})$ |
| **场线折射定律（与法线夹角）** | $\dfrac{\tan\theta_1}{\tan\theta_2} = \dfrac{\varepsilon_{r1}}{\varepsilon_{r2}}$ | $\dfrac{\tan\theta_1}{\tan\theta_2} = \dfrac{\mu_{r1}}{\mu_{r2}}$ | 从小 $\varepsilon_r$（小 $\mu_r$）进入大 $\varepsilon_r$（大 $\mu_r$）介质，场线**向界面切线方向偏折** |
| **线性介质场能密度** | $w_e = \dfrac{1}{2}\vec{D}\cdot\vec{E} = \dfrac{1}{2}\varepsilon E^2 = \dfrac{D^2}{2\varepsilon}$ | $w_m = \dfrac{1}{2}\vec{B}\cdot\vec{H} = \dfrac{1}{2}\mu H^2 = \dfrac{B^2}{2\mu}$ | 铁磁质因磁滞非单值，反复磁化能量损耗需用回线面积 $\lvert\oint H\,\mathrm{d}B\rvert$ 计算 |

:::warn 关键深坑辨析：$\vec{D}$ 与 $\vec{H}$ 真的“只由自由电荷 / 传导电流决定”吗？
- **绝非如此！** $\oiint \vec{D}\cdot\mathrm{d}\vec{S} = \sum q_0$ 只说明 $\vec{D}$ 的**散度（通量）**仅由自由电荷决定，但普遍情况下 $\nabla\times\vec{D} = \nabla\times\vec{P} \neq \vec{0}$。只有当介质充满整个等势区或分界面严格与等势面重合/正交（高度对称，使 $\nabla\times\vec{P} = \vec{0}$，如均匀球、同轴柱、分层串联或并排并联理想电容器）时，$\vec{D}$ 才与介质分布无关而仅由 $q_0$ 确定；若介质块形状不对称或斜跨电场，束缚电荷照样改变空间 $\vec{D}$！
- **磁学完全对称**：$\oint \vec{H}\cdot\mathrm{d}\vec{l} = \sum I_0$ 只说明 $\vec{H}$ 的**旋度（环流）**仅由传导电流决定，但 $\nabla\cdot\vec{H} = -\nabla\cdot\vec{M}$ 一般不为零！例如一块没有传导电流（$I_0=0$）的**有限长永磁棒**，两端面存在磁化强度法向突变（等效“磁荷面” $\sigma_m = \vec{M}\cdot\hat{n}_e$），激发从 N 极指向 S 极（在磁棒内部反向退磁）的强劲 $\vec{H}$ 场！只有无限长螺线管、罗兰环或无限长同轴电缆等无端面高度对称结构（$\nabla\cdot\vec{M}=0$），才可用 $\oint \vec{H}\cdot\mathrm{d}\vec{l} = \sum I_0$ 直接单步解出 $\vec{H}$。
:::

## §S1.3 从稳恒到时变：双场区分与电磁感应大统一 {#sem-3}

进入[第14章](#ch14)后，电场不再仅仅源自静止电荷——随时间变化的磁场同样激发电场。考试极易将“静电场”与“感生（涡旋）电场”的性质混为一谈，务必从通量、环流、电势存在性与场线拓扑四维彻底区分：

| 对比维度 | 静电场 $\vec{E}_s$（库仑场，第 9 章） | 涡旋感生电场 $\vec{E}_i$（时变激发，第 14 章） |
| :--- | :--- | :--- |
| **激发源** | 静止电荷（$q$ 或 $\rho$） | 随时间变化的磁场（$\partial\vec{B}/\partial t$） |
| **高斯定理（通量）** | $\oiint_S \vec{E}_s\cdot\mathrm{d}\vec{S} = \dfrac{1}{\varepsilon_0}\sum_{S\mathrm{in}} q$（**有源场**） | $\oiint_S \vec{E}_i\cdot\mathrm{d}\vec{S} = 0$（**无源场**） |
| **环路定理（环流）** | $\oint_L \vec{E}_s\cdot\mathrm{d}\vec{l} = 0$（**保守无旋场**） | $\oint_L \vec{E}_i\cdot\mathrm{d}\vec{l} = -\iint_S \dfrac{\partial\vec{B}}{\partial t}\cdot\mathrm{d}\vec{S} \neq 0$（**非保守有旋场**） |
| **标量电势存在性** | 存在单值标量电势 $U(\vec{r})$，做功与路径无关 | **不存在单值标量电势**，两点间“电压表读数”随测量回路绕法而变（双电压表悖论） |
| **电力线拓扑形状** | 起于正电荷、终于负电荷的开放曲线 | 无头无尾的闭合曲线（与 $\partial\vec{B}/\partial t$ 成左手螺旋） |
| **典型对称求解模型** | 球/柱/面高斯面（[对称求解](#ch09/s9-5)） | 半径 $R$ 均匀时变磁场圆柱：柱内 $E_i = \frac{r}{2}\lvert\frac{\mathrm{d}B}{\mathrm{d}t}\rvert$，柱外 $E_i = \frac{R^2}{2r}\lvert\frac{\mathrm{d}B}{\mathrm{d}t}\rvert$ |

### 动生、感生与法拉第定律的物理统一

无论是导体运动切割磁感线还是磁场自身随时间变化，闭合导体回路中的总感应电动势恒服从[法拉第电磁感应定律](#ch14/s14-1) $\varepsilon_i = -\frac{\mathrm{d}\Psi}{\mathrm{d}t}$，但在微观非静电力机制上分属两条路径，且在导体与磁场同时变化时可直接叠加：

$$\varepsilon_{\mathrm{tot}} = \varepsilon_{\mathrm{mot}} + \varepsilon_{\mathrm{ind}} = \int_L \left(\vec{v}\times\vec{B} + \vec{E}_i\right)\cdot\mathrm{d}\vec{l}$$

1. **动生电动势（[§14.2](#ch14/s14-2)）的能量桥梁本质**：导体棒以平动速度 $\vec{v}$ 运动且有定向电子漂移 $\vec{u}$ 时，总洛伦兹力 $\vec{F} = -e(\vec{v}+\vec{u})\times\vec{B}$ 恒垂直于合速度而**总功为零**；但它分解为沿棒驱动电动势的 $\vec{f}_v = -e(\vec{v}\times\vec{B})$（做正功）与垂直棒形成宏观安培阻力的 $\vec{f}_u = -e(\vec{u}\times\vec{B})$（做等值负功），从而充当了**将外力机械功转化为电能（或焦耳热）的无损桥梁**（楞次定律正是电磁感应中的能量守恒定律）。
2. **感生电动势（[§14.3](#ch14/s14-3)）与复合问题通法**：对于开路运动导体处于时变磁场中的复合问题，强烈建议采用**“先固定导体求感生（用过磁场对称中心的静止径向辅助线），再固定磁场求动生（仅对真实存在磁场的切割段积分）”**的分解法，避免动辅助线额外切割磁感线带来的误算。

:::note 麦克斯韦方程组的最后一块拼图（预告第 15 章）
纵览第 9～14 章，我们已集齐经典电磁场积分形式的“三块半”基石：
1. 电场高斯定理：$\oiint_S \vec{D}\cdot\mathrm{d}\vec{S} = \sum_{S\mathrm{in}} q_0$
2. 磁场高斯定理：$\oiint_S \vec{B}\cdot\mathrm{d}\vec{S} = 0$
3. 法拉第感应环路：$\oint_L \vec{E}\cdot\mathrm{d}\vec{l} = -\dfrac{\mathrm{d}\Phi_B}{\mathrm{d}t}$（时变 $\vec{B}$ 激发涡旋 $\vec{E}$）
4. 稳恒安培环路：$\oint_L \vec{H}\cdot\mathrm{d}\vec{l} = \sum_{L\mathrm{in}} I_0$

在非稳恒电流（如给电容器充电的断路极板间）中，第 4 式会随闭合曲面选取穿过导线还是穿过极板间隙而发生矛盾！依据自然界**对称性原则**——既然变化的磁场 $\frac{\partial\vec{B}}{\partial t}$ 能激发涡旋电场 $\vec{E}$，那么变化的电位移矢量 $\frac{\partial\vec{D}}{\partial t}$（麦克斯韦称为**位移电流密度** $\vec{j}_d = \frac{\partial\vec{D}}{\partial t}$）也必然激发涡旋磁场！在第 15 章补上位移电流项 $\frac{\mathrm{d}\Phi_D}{\mathrm{d}t}$（真空中即 $\mu_0\varepsilon_0\frac{\mathrm{d}\Phi_E}{\mathrm{d}t}$）后，便得到完整的**全电流安培-麦克斯韦环路定理**：
$$\oint_L \vec{H}\cdot\mathrm{d}\vec{l} = \sum_{L\mathrm{in}} I_0 + \frac{\mathrm{d}\Phi_D}{\mathrm{d}t}$$
正是“变化的 $\vec{B}$ 生 $\vec{E}$、变化的 $\vec{E}$ 生 $\vec{B}$”这一对相互咬合的时变链条，预言了以光速 $c = 1/\sqrt{\mu_0\varepsilon_0}$ 传播的电磁波！
:::

## §S1.4 场与路的桥梁：$C, R, L$ 几何通法与 $RC/RL$ 暂态对偶 {#sem-4}

电路中的三大集总被动元件——**电容 $C$、电阻 $R$（电导 $G=1/R$）、电感 $L$**——完全由空间几何尺寸与填充介质的电磁参数（$\varepsilon, \sigma, \mu$）决定，它们是连接“三维分布场”与“一维集中路”的核心桥梁：

| 集总参数 | 第一步：设源分布 | 第二步：求空间场分布 | 第三步：积分消元得参数 | 典型几何结果（同轴圆柱 $R_1 < R_2$，长 $l$） |
| :--- | :--- | :--- | :--- | :--- |
| **电容 $C$**（[§10.3](#ch10/s10-3)） | 设两极板带 $\pm Q$ | 高斯定理求 $\vec{D}$ 与 $\vec{E} = \vec{D}/\varepsilon$ | 线积分 $U = \int_A^B \vec{E}\cdot\mathrm{d}\vec{l}$，$C = \dfrac{Q}{U}$ | $C = \dfrac{2\pi\varepsilon l}{\ln(R_2/R_1)}$ |
| **电阻 $R$ / 电导 $G$**（[§11.2](#ch11/s11-2)） | 设极间漏电流 $I$ | 连续性求 $\vec{j}$ 与 $\vec{E} = \vec{j}/\sigma$（$\sigma = 1/\rho$） | 线积分 $U = \int_A^B \vec{E}\cdot\mathrm{d}\vec{l}$，$R = \dfrac{U}{I},\; G = \dfrac{I}{U}$ | $R = \dfrac{1}{2\pi\sigma l}\ln\dfrac{R_2}{R_1},\; G = \dfrac{2\pi\sigma l}{\ln(R_2/R_1)}$ |
| **自感 $L$**（[§14.4](#ch14/s14-4)） | 设回路电流 $I$ | 安培环路求 $\vec{H}$ 与 $\vec{B} = \mu\vec{H}$ | 面积分 $\Psi = N\iint \vec{B}\cdot\mathrm{d}\vec{S}$（或能量法 $2W_m/I^2$），$L = \dfrac{\Psi}{I}$ | $L_{\mathrm{ext}} = \dfrac{\mu l}{2\pi}\ln\dfrac{R_2}{R_1}$（若计实心内芯再加 $\dfrac{\mu_1 l}{8\pi}$） |

:::tip 两条跨越章界的空间几何恒等式（与电极形状完全无关！）
1. **漏电导-电容恒等式**：对于充满均匀线性弱导电介质（介电常数 $\varepsilon$、电导率 $\sigma = 1/\rho$）的**任意形状**双电极系统，因稳恒漏电电场满足 $\nabla\cdot\vec{j}=0 \Rightarrow \nabla\cdot\vec{E}=0$，与静电场 $\nabla\cdot\vec{D}=0$ 服从完全相同的边值方程，且 $I = \oiint \vec{j}\cdot\mathrm{d}\vec{S} = \frac{\sigma}{\varepsilon}\oiint \vec{D}\cdot\mathrm{d}\vec{S} = \frac{\sigma}{\varepsilon}Q$，故几何因子自动全部消去，恒有：
   $$RC = \frac{C}{G} = \frac{\varepsilon}{\sigma} = \varepsilon\rho$$
   例如平行板、同轴电缆、同心球壳只要知道其中一个量（$C$ 或 $R$），就能直接写出另一个量！同时 $\tau_{\mathrm{rel}} = RC = \varepsilon/\sigma$ 正是弱导电介质内部自由电荷弛豫消散的特征时间。
2. **传输线单位长度电感-电容恒等式**：对于无限长均匀双导体传输线（如同轴电缆或平行双线，取单位长度外自感 $L_0 = L_{\mathrm{ext}}/l$ 与单位长度电容 $C_0 = C/l$），两者乘积同样完全消去几何尺寸，恒等于介质电磁参数之积：
   $$L_0 C_0 = \varepsilon\mu = \frac{1}{v^2}$$
   其中 $v = 1/\sqrt{\varepsilon\mu}$ 正是第 15 章电磁波在该介质中的传播速度！
:::

### $RC$ 与 $RL$ 一阶电路暂态过程的严格对偶

| 暂态对比维度 | $RC$ 串联电路（[§11.6](#ch11/s11-6)） | $RL$ 串联电路（[§14.5](#ch14/s14-5)） |
| :--- | :--- | :--- |
| **储能载体与不可突变物理量** | 电容器电场：极板电量 $q(t)$ 与电压 $u_C(t)$ 不能突变 | 电感器磁场：线圈电流 $i(t)$ 与全磁通 $\Psi(t)$ 不能突变 |
| **KVL 微分方程** | $R\dfrac{\mathrm{d}q}{\mathrm{d}t} + \dfrac{q}{C} = \mathcal{E}$（或放电 $= 0$） | $L\dfrac{\mathrm{d}i}{\mathrm{d}t} + iR = \mathcal{E}$（或短接 $= 0$） |
| **时间常数（弛豫时间）$\tau$** | $\tau_C = RC$（$R$ 越大，充放电**越慢**） | $\tau_L = \dfrac{L}{R}$（$R$ 越大，电流变化**越快**） |
| **建立 / 充电（增长曲线）** | $q(t) = C\mathcal{E}\left(1 - e^{-t/\tau_C}\right),\; i(t) = \dfrac{\mathcal{E}}{R}e^{-t/\tau_C}$ | $i(t) = \dfrac{\mathcal{E}}{R}\left(1 - e^{-t/\tau_L}\right),\; u_L(t) = \mathcal{E}e^{-t/\tau_L}$ |
| **撤源 / 放电（衰减曲线）** | $q(t) = Q_0 e^{-t/\tau_C},\; i(t) = \dfrac{Q_0}{RC}e^{-t/\tau_C}$ | $i(t) = I_0 e^{-t/\tau_L},\; \lvert\varepsilon_L(t)\rvert = I_0 R e^{-t/\tau_L}$ |
| **初瞬（$t=0^+$）与稳态（$t\to\infty$）规则** | 未充电 $C$：初瞬视作**短路**（$u_C=0$）；直流稳态视作**开路**（$i=0$） | 无电流 $L$：初瞬视作**开路**（$i=0$）；直流稳态视作**短路**（$u_L=0$） |
| **系统总储能公式** | $W_e = \dfrac{1}{2}CU^2 = \dfrac{Q^2}{2C} = \dfrac{1}{2}QU$ | $W_m = \dfrac{1}{2}LI^2 = \dfrac{\Psi^2}{2L} = \dfrac{1}{2}\Psi I$ |

下方交互实验室支持在同一界面下切换「场路对称」与「$RC/RL$ 暂态对比」，直观验证介质参数与暂态时间常数的对偶规律：

{{lab:em-duality}}

## §S1.5 电磁学 12 组互动实验全景索引、解题决策树与考场十大陷阱 {#sem-5}

### 1. 电磁学 12 组互动实验全景索引

除本总结页嵌入的 `em-duality` 综合对比实验室外，第 9～14 章共内置 12 组交互仿真实验，可按需一键直达对应实验室或回看原始讲义：

| 章节 | 实验 ID | 实验主题与核心物理直觉 | 快捷入口 |
| :--- | :--- | :--- | :--- |
| 第 9 章 | `dipole-field` | 电偶极子轴线与中垂线场强/电势远场对比（$1/r^3$ 与 $2:1$ 倍率） | [跳转实验室](#labs/ch09) · [回看讲义](#ch09/s9-2) |
| 第 9 章 | `ring-disk-gauss` | 带电圆环/圆盘轴线场强与球壳/球体高斯分布（$x = R/\sqrt{2}$ 极大值） | [跳转实验室](#labs/ch09) · [回看讲义](#ch09/s9-5) |
| 第 10 章 | `conductor-plates` | 平行金属板静电感应与接地/短接电荷重分布（$\sigma_1\sim\sigma_4$ 守恒） | [跳转实验室](#labs/ch10) · [回看讲义](#ch10/s10-2) |
| 第 10 章 | `dielectric-cap` | 电介质电容器（并排并联 vs 上下串联）与恒 $Q$ / 恒 $U$ 储能对比 | [跳转实验室](#labs/ch10) · [回看讲义](#ch10/s10-6) |
| 第 11 章 | `bridge-circuit` | 非平衡惠斯通电桥支路电流、等效电阻与平衡判据 | [跳转实验室](#labs/ch11) · [回看讲义](#ch11/s11-5) |
| 第 11 章 | `rc-transient` | $RC$ 电路充放电暂态响应与时间常数 $\tau = RC$（$63.2\%$ / $36.8\%$） | [跳转实验室](#labs/ch11) · [回看讲义](#ch11/s11-6) |
| 第 12 章 | `biot-savart` | 毕-萨定律：单圆线圈、亥姆霍兹双线圈（$d=R$ 匀强区）与有限长螺线管 | [跳转实验室](#labs/ch12) · [回看讲义](#ch12/s12-2) |
| 第 12 章 | `ampere-cyclotron` | 安培环路径向分布（圆柱 vs 无限大载流厚板）与粒子回旋螺旋运动 | [跳转实验室](#labs/ch12) · [回看讲义](#ch12/s12-4) |
| 第 13 章 | `media-boundary` | 磁介质螺线管与同轴电缆中的 $H, M, B$ 与磁化面电流 $j_m$ | [跳转实验室](#labs/ch13) · [回看讲义](#ch13/s13-3) |
| 第 13 章 | `ferro-hysteresis` | 铁磁质起始磁化曲线与磁滞回线 $B(H)$（剩磁 $B_r$、矫顽力 $H_c$ 与损耗） | [跳转实验室](#labs/ch13) · [回看讲义](#ch13/s13-4) |
| 第 14 章 | `motional-vortex` | 圆柱时变磁场感生电场 $E_i(r)$ 与运动导体棒动生+感生复合电动势 | [跳转实验室](#labs/ch14) · [回看讲义](#ch14/s14-3) |
| 第 14 章 | `rl-mutual` | 不等半径共轴螺线管互感（$K = R_2/R_1$ 陷阱）与 $RL$ 暂态响应 | [跳转实验室](#labs/ch14) · [回看讲义](#ch14/s14-4) |

### 2. 电磁学大题五步解题决策树

- **看到球 / 柱 / 平面电荷或电流** → 先判是否具有理想对称性（以及空腔能否用“挖补负源补偿法”）：对称则用**高斯定理 / 安培环路**一步写出；有限长/圆环/圆弧则果断切分**微元积分**或用 $\vec{E} = -\nabla U$。
- **看到金属导体与接地/短接** → 先画电荷分配示意图，守死三条铁律：**导体内 $\vec{E}=0$、内腔外表面电荷隔离守恒、相邻正对表面电荷等量异号**；接地代表 **$U=0$** 而非 $Q=0$。
- **看到电介质 / 磁介质** → 先判是否高对称（$\vec{D}, \vec{H}$ 能否仅由自由源求得）；多区填充先看分界面平行等势面（**串联等 $\vec{D}$ / 等 $\vec{B}$**）还是垂直等势面（**并联等 $\vec{E}$ / 等 $\vec{H}$**）；牵涉拔插介质做功先判**恒 $Q$/恒 $U$** 或**恒 $\Psi$/恒 $I$**。
- **看到稳恒电路或漏电介质** → 集中电路列 KCL/KVL 方程（标明电流参考箭号与绕行方向）；分布式导电介质直接套用 $\vec{j} = \sigma\vec{E}$ 与 $RC = \varepsilon/\sigma$。
- **看到时变磁场或运动导体** → 闭合回路首选**法拉第定律 $-\mathrm{d}\Psi/\mathrm{d}t$**（注意取右手螺旋法向）；开路运动棒处于时变磁场中则严格采用**“固定导体求感生 + 固定磁场求动生”分解法**。

### 3. 考场十大高频陷阱（考前必核）

:::warn 考场十大陷阱逐条自检
1. **高斯定理与安培环路“伪充分性”**：通量仅由 $q_{\mathrm{in}}$ 决定、环流仅由 $I_{\mathrm{in}}$ 决定，但空间场强 $\vec{E}, \vec{B}$ 本身取决于全部内外源；无高对称性绝不可强行脱去积分号。
2. **$\vec{D}$ 与 $\vec{H}$ 并非总与介质无关**：仅高对称且 $\nabla\times\vec{P}=0$ / $\nabla\cdot\vec{M}=0$ 时可仅由自由源求 $\vec{D}, \vec{H}$；有限长磁棒因端面存在“磁极面”（$\nabla\cdot\vec{M}\neq 0$），内部依然存在强退磁场 $\vec{H}$。
3. **$\vec{D}$ 与 $\vec{H}$ 的正负号及常数位置**：$\vec{D} = \varepsilon_0\vec{E} + \vec{P}$（加号，$\varepsilon_0$ 乘 $\vec{E}$）vs $\vec{H} = \frac{\vec{B}}{\mu_0} - \vec{M}$（减号，$\mu_0$ 除 $\vec{B}$）；边界束缚源是点乘 $\sigma' = \vec{P}\cdot\hat{n}_e$ vs 叉乘 $\vec{j}_m = \vec{M}\times\hat{n}_e$。
4. **电势梯度先代入单点坐标再求导**：求 $\vec{E} = -\nabla U$ 必须写出邻域坐标函数 $U(x,y,z)$ 再求偏导，严禁对固定几何半径（如圆心电势中的常数 $R$）直接求导。
5. **接地导体的电荷陷阱**：接地意味着该导体与大地等电势（$U = 0$），其自身净电荷一般**不为零**，需根据静电平衡条件反解。
6. **恒 $Q$ 与恒 $U$（恒 $\Psi$ 与恒 $I$）插拔介质能量反向**：断电恒 $Q$ 插电介质（或恒 $\Psi$ 插铁芯）使 $C, L$ 增大而系统储能**减小**；接电源恒 $U$（或恒 $I$）时储能**增大**，电源额外输出 $2\Delta W$ 的功（一半储能、一半被电磁力拉入介质做正功），**无论恒压还是恒荷，电介质与顺磁质永远被吸入强场区**。
7. **霍尔电势差 $U_{\mathrm{H}} = IB/(nqd)$ 的厚度 $d$ 与符号**：分母是沿**磁场方向**的厚度 $d$（横向宽度 $b$ 已约去）；相同电流方向下，P 型与 N 型载流子向**同一侧面**偏转，但堆积电荷异号导致 $U_{\mathrm{H}}$ 正负号相反。
8. **复合感应中“动辅助线”与“双电压表悖论”**：开路运动棒若让径向辅助线随棒摆动，辅助线自身会切割磁感线；而在涡旋电场中，同一对节点接入两只位于变化磁通两侧的理想电压表会读出**截然不同甚至异号**的数值（$\Delta U = \varepsilon_i$）。
9. **共轴不等半径螺线管互感与实心内自感**：当 $R_1 > R_2$ 时，有效磁通仅受限于小管面积 $\pi R_2^2$，故 $M = \frac{R_2}{R_1}\sqrt{L_1 L_2}$（必满足 $K \le 1$）；实心导线内部自感用能量法得 $\frac{\mu_1 l}{8\pi}$，与半径无关。
10. **时间常数倒数与磁通计热量差异**：$RC$ 电路 $\tau = RC$（$R$ 越大越慢），$RL$ 电路 $\tau = L/R$（$R$ 越大衰减越快）；磁通计测得的感生电荷量 $q = \Delta\Psi/R$ 与拉动快慢无关，但焦耳热 $Q = \int I_i^2 R\,\mathrm{d}t$ 随拉动速度加快而显著增大。
:::

### 4. 跨章综合实战精练（4 道压轴综合题）

{{ex:EXEM-01}}

{{ex:EXEM-02}}

{{ex:EXEM-03}}

{{ex:EXEM-04}}
