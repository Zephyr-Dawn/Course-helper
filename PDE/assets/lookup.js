"use strict";

// Each record links directly to a section, including when opened from disk.
const sectionsIndex = [
  [
    "basics.html#models",
    "第一章 方程的导出和定解问题",
    "1.1 从模型读懂方程",
    "典型模型 热传导 热方程 波动 弦振动 边界 系数 温度 傅里叶 能量 泊松方程 拉普拉斯 热源 混合 PDE"
  ],
  [
    "basics.html#conditions",
    "第一章 方程的导出和定解问题",
    "1.2 用定解条件指定是哪一个解",
    "定解条件 热方程 波动 相容性 边界 温度 外法向 Dirichlet Neumann 相容 绝热 初值 Robin"
  ],
  [
    "basics.html#classification",
    "第一章 方程的导出和定解问题",
    "1.3 二阶线性方程的分类与标准型",
    "分类与化简 热方程 波动 椭圆型 抛物型 双曲型 系数 拉普拉斯 Tricomi"
  ],
  [
    "basics.html#checkpoint",
    "第一章 方程的导出和定解问题",
    "随堂练习 · 混合项系数要除以 2 吗？",
    "随堂练习 练习 真题 双曲型 特征线 系数 混合 2024–2025"
  ],
  [
    "waves.html#dalembert",
    "第二章 行波法",
    "2.1 无界弦 从特征线导出达朗贝尔公式",
    "达朗贝尔公式 特征线 达朗贝尔 边界 杜哈梅尔 源项 实验 公式 初值"
  ],
  [
    "waves.html#forced",
    "第二章 行波法",
    "2.2 受迫振动 把每一时刻的作用加起来",
    "受迫振动 特征线 杜哈梅尔 源项 公式 初值 Kirchhoff"
  ],
  [
    "waves.html#reflection",
    "第二章 行波法",
    "2.3 半轴反射 由端点条件决定延拓的奇偶性",
    "半轴反射 波动 延拓 反射 奇延拓 偶延拓 达朗贝尔 非齐次 边界 分离变量 源项 半轴 镜像 公式 零点 奇偶 初值"
  ],
  [
    "waves.html#checkpoint",
    "第二章 行波法",
    "随堂练习 · 反射发生后，积分应该在哪一点拆开？",
    "随堂练习 练习 延拓 反射 奇延拓 半轴 相容"
  ],
  [
    "wave-examples.html#line-force-examples",
    "行波法例题",
    "全轴受迫振动",
    "全轴受迫 源项 初值"
  ],
  [
    "wave-examples.html#half-line-examples",
    "行波法例题",
    "半轴反射与分段",
    "半轴反射 延拓 反射 奇延拓 偶延拓 边界 源项 半轴 零点"
  ],
  [
    "wave-examples.html#unknown-boundary",
    "行波法例题",
    "例 3 由观测点反求端点参数",
    "由观测点反求端点参数 延拓 偶延拓 达朗贝尔 齐次化 边界 半轴 公式"
  ],
  [
    "wave-examples.html#checkpoint",
    "行波法例题",
    "随堂练习 · 有源半轴题里，哪两项都要延拓？",
    "随堂练习 练习 真题 延拓 反射 奇延拓 边界 源项 半轴 初值 2025–2026"
  ],
  [
    "wave-dimensions.html#wave-fronts",
    "高维波动的物理意义",
    "先到达的都是波前，波尾取决于维数",
    "波前与波尾 波动 圆盘 球面 球内 公式 初值"
  ],
  [
    "wave-dimensions.html#spherical-average",
    "高维波动的物理意义",
    "三维公式为什么在球面上取值",
    "三维球面平均 延拓 奇延拓 达朗贝尔 杜哈梅尔 球面 源项 公式 拉普拉斯 球坐标 Kirchhoff"
  ],
  [
    "wave-dimensions.html#descent",
    "高维波动的物理意义",
    "二维圆盘来自球面投影",
    "二维降维 投影 圆盘 系数 球面 极坐标 平移 初值"
  ],
  [
    "wave-dimensions.html#checkpoint",
    "高维波动的物理意义",
    "随堂练习 · 脉冲经过后，观察点何时恢复静止？",
    "随堂练习 练习 圆盘 球面 球内 公式"
  ],
  [
    "separation.html#separation-flow",
    "第三章 分离变量法",
    "三类题型的解题流程",
    "三类题型流程 热传导 热方程 波动 非齐次 边界 零模态 特征值 投影 系数 级数 源项 Neumann 初值"
  ],
  [
    "separation.html#sturm-liouville",
    "第三章 分离变量法",
    "预备 Sturm–Liouville 固有值问题",
    "固有值预备 边界 特征值 固有值 正交 投影 系数 混合 绝热 初值 Sturm Liouville"
  ],
  [
    "separation.html#sep-wave",
    "第三章 分离变量法",
    "3.1.1 A. 两端固定弦",
    "固定弦完整推导 边界 特征值 投影 系数 级数 Neumann 初值"
  ],
  [
    "separation.html#sep-orthogonal",
    "第三章 分离变量法",
    "正交为什么能把系数一个个取出来",
    "正交与投影 热传导 热方程 波动 相容性 边界 特征值 正交 系数 级数 实验 公式 圆域 例题 相容 绝热 初值 cos exp"
  ],
  [
    "separation.html#sep-boundary",
    "第三章 分离变量法",
    "四种齐次端点怎样选出空间模态",
    "边界条件对照 热传导 波动 零模态 特征值 温度 零点 Dirichlet Neumann"
  ],
  [
    "separation.html#sep-heat",
    "第三章 分离变量法",
    "3.1.1 B. 一维热传导方程",
    "热方程 热传导 边界 正交 投影 系数 温度 级数 傅里叶 截断 相容 绝热 初值"
  ],
  [
    "separation.html#sep-disk",
    "第三章 分离变量法",
    "3.1.1 C. 圆域拉普拉斯方程",
    "圆域拉普拉斯 边界 圆盘 系数 温度 傅里叶 圆域 拉普拉斯 极坐标 热源"
  ],
  [
    "separation.html#checkpoint",
    "第三章 分离变量法",
    "随堂练习 · 混合边界下，常数初位移只激发零模态吗？",
    "随堂练习 练习 真题 混合边界 边界 零模态 投影 级数 相容 混合 2023–2024"
  ],
  [
    "separation-forcing.html#forced-mode",
    "3.1.2 非齐次方程，齐次边界",
    "先解空间问题，再逐个比较系数",
    "固有函数展开 边界 正交 投影 系数 温度 热源 Neumann 初值"
  ],
  [
    "separation-forcing.html#forced-heat",
    "3.1.2 非齐次方程，齐次边界",
    "有热源的热方程",
    "热方程与杜哈梅尔原理 热方程 波动 齐次化 边界 杜哈梅尔 级数 源项 热源 绝热 初值"
  ],
  [
    "separation-forcing.html#forced-wave",
    "3.1.2 非齐次方程，齐次边界",
    "受迫弦的零模态要单独解",
    "受迫弦与零模态 零模态 投影 公式 初值"
  ],
  [
    "separation-forcing.html#checkpoint",
    "3.1.2 非齐次方程，齐次边界",
    "随堂练习 · 源项正好是一个模态，能少写多少积分？",
    "随堂练习 练习 真题 系数 源项 初值 2017–2018"
  ],
  [
    "separation-boundary.html#lifting",
    "3.2 非齐次边界条件",
    "怎样构造边界函数",
    "怎样构造边界函数 齐次化 边界 杜哈梅尔 源项 外法向 边界值 初值 PDE"
  ],
  [
    "separation-boundary.html#moving-ends",
    "3.2 非齐次边界条件",
    "例 时变端点会改变方程右端",
    "时变边界例 源项 初值"
  ],
  [
    "separation-boundary.html#static-lifting",
    "3.2 非齐次边界条件",
    "源项与边界都静止时，先求静态解",
    "静载荷课堂例 波动 相容性 边界 投影 系数 级数 源项 相容 初值 62–63"
  ],
  [
    "separation-boundary.html#multi-mode-example",
    "3.2 非齐次边界条件",
    "综合例题 有热源、时变边界与三个模态",
    "多模态综合例 热方程 边界 正交 投影 系数 温度 源项 例题 热源 相容 初值"
  ],
  [
    "separation-boundary.html#checkpoint",
    "3.2 非齐次边界条件",
    "随堂练习 · 减掉一个随时间移动的端点，会多出什么？",
    "随堂练习 练习 边界 投影 温度 源项 初值"
  ],
  [
    "series-method.html#choose",
    "什么时候用普通幂级数，什么时候用 Frobenius？",
    "先确定展开中心，再算 PP 和 QQ",
    "先判中心 常点 正则奇点 系数 级数 奇点 Frobenius"
  ],
  [
    "series-method.html#compare",
    "什么时候用普通幂级数，什么时候用 Frobenius？",
    "同一道板书题，换个中心就要换写法",
    "同一方程换中心 正则奇点 系数 级数 奇点 初值"
  ],
  [
    "series-method.html#ordinary-recipe",
    "什么时候用普通幂级数，什么时候用 Frobenius？",
    "常点题怎样一步一步写？",
    "常点做题步骤 常点 幂级数 递推 系数 级数 基本解 奇点 初值"
  ],
  [
    "series-method.html#frobenius-recipe",
    "什么时候用普通幂级数，什么时候用 Frobenius？",
    "正则奇点题怎样一步一步写？",
    "Frobenius 做题步骤 常点 正则奇点 重根 递推 系数 整数差 对数 降阶 级数 公式 奇点 Frobenius"
  ],
  [
    "series-method.html#practice",
    "什么时候用普通幂级数，什么时候用 Frobenius？",
    "先只判方法，再展开核对",
    "自己判三题 延拓 幂级数 正则奇点 系数 级数 奇点 例题 Frobenius 10–19 74–97"
  ],
  [
    "series-method.html#checkpoint",
    "什么时候用普通幂级数，什么时候用 Frobenius？",
    "随堂练习 · 最高阶系数为零时，一定要用 Frobenius 吗？",
    "随堂练习 练习 延拓 常点 幂级数 正则奇点 系数 级数 奇点 零点 初值 Frobenius"
  ],
  [
    "series.html#idea",
    "常点的幂级数解",
    "从初值出发，方程能告诉你几阶导数？",
    "从初值到级数 分离变量 投影 幂级数 系数 级数 初值 ODE PDE"
  ],
  [
    "series.html#point-test",
    "常点的幂级数解",
    "动笔前先看展开中心",
    "判断展开中心 延拓 常点 正则奇点 指标方程 递推 系数 级数 奇点 初值"
  ],
  [
    "series.html#ordinary-first",
    "常点的幂级数解",
    "板书例一 从四项中找出同一个幂次",
    "板书例一 幂级数 递推 系数 级数 奇点 初值 20–39 16–18 203–205"
  ],
  [
    "series.html#series-lab",
    "常点的幂级数解",
    "动手看 截到几次幂才够用？",
    "截断实验 递推 实验 截断 初值"
  ],
  [
    "series.html#ordinary-second",
    "常点的幂级数解",
    "板书例二 为什么要先拆出常数项和一次项？",
    "板书例二 系数 级数 40–54 20–21 207–208"
  ],
  [
    "series.html#airy",
    "常点的幂级数解",
    "迁移练习 同一个 Airy 方程换个展开中心",
    "换展开中心 级数 平移 初值 Airy"
  ],
  [
    "series.html#checkpoint",
    "常点的幂级数解",
    "随堂练习 · 积分方程求导后，哪条条件必须补回？",
    "随堂练习 练习 真题 递推 系数 2024–2025"
  ],
  [
    "frobenius.html#indicial",
    "正则奇点与 Frobenius 法",
    "为什么要在级数前多放一个幂？",
    "指标方程 正则奇点 递推 系数 对数 级数 奇点 平移 Frobenius 61–73 29–32 216–219"
  ],
  [
    "frobenius.html#spherical-example",
    "正则奇点与 Frobenius 法",
    "板书例三 指标根相差 1，两支解怎样同时出现？",
    "板书例三 递推 级数 74–97 35–37 222–224"
  ],
  [
    "frobenius.html#root-cases",
    "正则奇点与 Frobenius 法",
    "两个指标根分别能给几支级数解？",
    "三种根的关系 幂级数 重根 递推 系数 对数 级数 Frobenius 40–41 227–228"
  ],
  [
    "frobenius.html#last-board",
    "正则奇点与 Frobenius 法",
    "板书末题 相差 5 的两根，在哪一步要停下来？",
    "板书末题续算 指标方程 系数 整数差 级数 228–230 98–99 41–43"
  ],
  [
    "frobenius.html#checkpoint",
    "正则奇点与 Frobenius 法",
    "随堂练习 · 两根相差 3，怎样看出小根遇阻？",
    "随堂练习 练习 真题 递推 对数 零点 2025–2026"
  ],
  [
    "series-applications.html#geometry",
    "级数法回到分离变量",
    "边界的形状怎样改变空间方程？",
    "空间方程从哪来 边界 分离变量 圆盘 常点 正则奇点 指标方程 递推 系数 球内 奇点 拉普拉斯"
  ],
  [
    "series-applications.html#legendre",
    "级数法回到分离变量",
    "球内稳态 从常点递推得到 Legendre 多项式",
    "球内稳态与 Legendre 边界 特征值 正交 常点 递推 系数 Legendre 球面 球内 温度 级数 拉普拉斯 热源 奇偶 21–23 208–210"
  ],
  [
    "series-applications.html#bessel",
    "级数法回到分离变量",
    "圆盘传热 从正则奇点递推得到 Bessel 函数",
    "圆盘传热与 Bessel 热方程 特征值 正交 投影 圆盘 正则奇点 指标方程 重根 递推 系数 对数 Bessel 温度 级数 奇点 极坐标 零点 53–56 240–243 25–46 47–60"
  ],
  [
    "series-applications.html#checkpoint",
    "级数法回到分离变量",
    "随堂练习 · 看到圆柱坐标，为什么有时仍是幂函数？",
    "随堂练习 练习 圆盘 Bessel"
  ],
  [
    "drum.html#model",
    "圆形鼓膜与 Bessel 函数",
    "先看边界，一条圆周能决定什么？",
    "几何与条件 边界 系数 Bessel 拉普拉斯 极坐标 圆膜 贝塞尔"
  ],
  [
    "drum.html#separate",
    "圆形鼓膜与 Bessel 函数",
    "分离两次，区分角频数、径向波数和振动频率",
    "两次分离 边界 零模态 Bessel 贝塞尔"
  ],
  [
    "drum.html#recurrence",
    "圆形鼓膜与 Bessel 函数",
    "从求和号看，为什么第一支是 JnJ_n？",
    "Frobenius 递推 边界 正则奇点 递推 系数 对数 Bessel 鼓膜 奇点 圆膜 相容 Frobenius 贝塞尔"
  ],
  [
    "drum.html#modes",
    "圆形鼓膜与 Bessel 函数",
    "圆周选零点，初值选振幅",
    "零点与投影 特征值 正交 投影 零点 初值 贝塞尔"
  ],
  [
    "drum.html#worked",
    "圆形鼓膜与 Bessel 函数",
    "例题 轴对称初位移为什么仍需要无穷多个模态？",
    "抛物线初位移 投影 Bessel 例题 零点 圆膜 Fourier 贝塞尔"
  ],
  [
    "drum.html#drum-lab",
    "圆形鼓膜与 Bessel 函数",
    "读图 哪些地方一整个周期都不动？",
    "鼓膜实验 球内 温度 贝塞尔"
  ],
  [
    "drum.html#checkpoint",
    "圆形鼓膜与 Bessel 函数",
    "随堂练习 · 同一张圆膜，半径翻倍会改变哪些量？",
    "随堂练习 练习 圆膜 贝塞尔"
  ],
  [
    "sphere-heat.html#ball",
    "实心球与 Legendre 多项式",
    "球面给温度，求的是整个球内部",
    "稳态热传导 边界 球面 球内 温度 拉普拉斯 球坐标 热源 勒让德"
  ],
  [
    "sphere-heat.html#angle",
    "实心球与 Legendre 多项式",
    "换成纬向坐标，为什么角方程里会出现多项式？",
    "角向方程 常点 正则奇点 系数 对数 Legendre 温度 勒让德 奇点 Euler"
  ],
  [
    "sphere-heat.html#poles",
    "实心球与 Legendre 多项式",
    "两极有界如何选出 PℓP_\\ell？",
    "两极筛选 递推 系数 对数 Legendre 球面 级数 公式 截断 奇偶 混合 勒让德"
  ],
  [
    "sphere-heat.html#projection",
    "实心球与 Legendre 多项式",
    "球心选径向支，球面定展开系数",
    "球面投影 边界 系数 球面 球内 温度 勒让德"
  ],
  [
    "sphere-heat.html#ball-example",
    "实心球与 Legendre 多项式",
    "例题 给定一条纬向温度曲线，求球心和轴上的温度",
    "三模态温度场 投影 球面 温度 例题 勒让德"
  ],
  [
    "sphere-heat.html#comparison",
    "实心球与 Legendre 多项式",
    "解题规律 把每条条件用在正确的一步",
    "两题规律对照 边界 零模态 特征值 投影 常点 幂级数 正则奇点 Bessel Legendre 鼓膜 球面 温度 级数 奇点 球坐标 极坐标 零点 截断 Euler Frobenius 勒让德"
  ],
  [
    "sphere-heat.html#checkpoint",
    "实心球与 Legendre 多项式",
    "随堂练习 · 球心能感受到几阶边界温度？",
    "随堂练习 练习 边界 球面 球内 温度 公式 勒让德"
  ],
  [
    "fourier-series.html#basis",
    "傅里叶级数与连续频谱",
    "一个波形里，每种频率各占多少？",
    "周期与投影 Fourier 系数 级数 傅里叶"
  ],
  [
    "fourier-series.html#choose",
    "傅里叶级数与连续频谱",
    "先画定义区间，再选一组能满足边界的波形",
    "区间、奇偶与边界 Fourier 延拓 奇延拓 偶延拓 非齐次 边界 投影 系数 半轴"
  ],
  [
    "fourier-series.html#square",
    "傅里叶级数与连续频谱",
    "从一条方波算出前三个非零模态",
    "方波系数与收敛 Fourier 延拓 零模态 半轴 实验 镜像 Gibbs"
  ],
  [
    "fourier-series.html#complex",
    "傅里叶级数与连续频谱",
    "把每对正弦、余弦装进正负两个频率",
    "复系数 Fourier 系数 公式"
  ],
  [
    "fourier-series.html#limit",
    "傅里叶级数与连续频谱",
    "把周期拉长，谱线之间的空隙去了哪里？",
    "从求和到积分 Fourier 延拓 系数 频谱 反演 实验 矩形"
  ],
  [
    "fourier-series.html#checkpoint",
    "傅里叶级数与连续频谱",
    "随堂练习 · 周期延拓后，端点应当取哪个值？",
    "随堂练习 Fourier 练习 延拓 系数"
  ],
  [
    "fourier-transform.html#pair",
    "傅里叶变换与卷积",
    "先把符号约定写在草稿角上",
    "正变换与反演 Fourier 反演"
  ],
  [
    "fourier-transform.html#examples",
    "傅里叶变换与卷积",
    "单侧指数与双侧指数为何给出不同结果？",
    "直接积分 Fourier 弦振动 频谱 半轴 矩形"
  ],
  [
    "fourier-transform.html#rules",
    "傅里叶变换与卷积",
    "怎样把空间操作翻译成频率操作？",
    "性质与符号 Fourier 边界 Parseval 能量 平移"
  ],
  [
    "fourier-transform.html#gaussian",
    "傅里叶变换与卷积",
    "高斯积分只算一次，其余用性质推出",
    "高斯变换对 Fourier 频谱 高斯 零点 平移"
  ],
  [
    "fourier-transform.html#convolution",
    "傅里叶变换与卷积",
    "频域相乘，回到空间怎样读？",
    "卷积与重建 Fourier 高斯 卷积 热源 初值"
  ],
  [
    "fourier-transform.html#checkpoint",
    "傅里叶变换与卷积",
    "随堂练习 · 谱里同时有平移和高斯，逆变换先看哪个？",
    "随堂练习 Fourier 练习 频谱 高斯 平移"
  ],
  [
    "fourier-pde.html#route",
    "用傅里叶变换解热方程与弦振动",
    "保留时间，把空间微分变成乘法",
    "通用步骤 Fourier 热方程 弦振动 边界 系数 反演 高斯 卷积 热核 源项 平移 初值"
  ],
  [
    "fourier-pde.html#heat",
    "用傅里叶变换解热方程与弦振动",
    "热方程为何把尖峰摊平？",
    "热核与源项 Fourier 热方程 系数 高斯 卷积 热核 源项 热源 初值 ODE"
  ],
  [
    "fourier-pde.html#wave",
    "用傅里叶变换解热方程与弦振动",
    "同样的空间变换，时间方程改成了振子",
    "弦振动与影响区间 Fourier 行波法 达朗贝尔 傅里叶 反演 高斯 热核 源项 公式 平移 矩形"
  ],
  [
    "fourier-pde.html#energy",
    "用傅里叶变换解热方程与弦振动",
    "四阶方程最后为什么会给出一个热核？",
    "课件综合题 Fourier 系数 热核 Parseval 能量 初值 28–31 Fatou 21–22"
  ],
  [
    "fourier-pde.html#checkpoint",
    "用傅里叶变换解热方程与弦振动",
    "随堂练习 · 怎么用零频快速检查有源热方程？",
    "随堂练习 Fourier 练习 热方程 系数 热核 热源"
  ],
  [
    "fourier-exams.html#years",
    "傅里叶方法历年题",
    "八份材料里，本周知识用在了哪里？",
    "按年份找题 Fourier 真题 热方程 特征线 延拓 奇延拓 偶延拓 投影 系数 反演 高斯 热核 源项 频移 半平面 半轴 镜像 平移 绝热 初值 PDF 21–22 2014–2015 2015–2016 2017–2018 2022–2023 2023–2024 2024–2025 2025–2026"
  ],
  [
    "fourier-exams.html#finite",
    "傅里叶方法历年题",
    "2025–2026 第 4 题 · 源项里藏着哪两个模态？",
    "有限杆与离散展开 Fourier 真题 边界 系数 源项 热源 初值 2025–2026 2024–2025"
  ],
  [
    "fourier-exams.html#images",
    "傅里叶方法历年题",
    "同一道半轴热方程，为什么一题加、一题减？",
    "半轴镜像核 Fourier 真题 热方程 延拓 奇延拓 偶延拓 热核 半轴 镜像 奇偶 绝热 初值 2023–2024 2025–2026"
  ],
  [
    "fourier-exams.html#drift",
    "傅里叶方法历年题",
    "2024–2025 第 6 题 · 热峰朝哪边移动？",
    "全轴漂移 Fourier 真题 格林函数 点源 平移 初值 2024–2025"
  ],
  [
    "fourier-exams.html#variable",
    "傅里叶方法历年题",
    "2022–2023 第 6 题 · 空间系数里多一个 x 怎么办？",
    "变系数进阶 Fourier 真题 热方程 特征线 系数 反演 2022–2023 ODE"
  ],
  [
    "fourier-exams.html#checkpoint",
    "傅里叶方法历年题",
    "随堂练习 · 题目说求格林函数，到底求哪一个核？",
    "随堂练习 Fourier 练习 边界 热核 格林函数 泊松核 半平面 半轴 2015–2016 2025–2026"
  ],
  [
    "green.html#idea",
    "格林公式与基本解",
    "只求一个点的温度，为什么要另解一道题？",
    "要找的量 Green 格林函数法 边界 温度 点源 公式 拉普拉斯 热源"
  ],
  [
    "green.html#identity",
    "格林公式与基本解",
    "怎样把体内的微分移到边界？",
    "两条格林公式 Green 格林函数法 边界 高斯 能量 格林公式 外法向 公式"
  ],
  [
    "green.html#source",
    "格林公式与基本解",
    "单位点源怎样定出基本解里的常数？",
    "点源与通量 Green 格林函数法 球面 基本解 点源 球坐标 热源"
  ],
  [
    "green.html#correct",
    "格林公式与基本解",
    "基本解离题目要求还差什么？",
    "调和修正 Green 格林函数法 边界 格林函数 格林公式 基本解 点源 边界值 半空间 镜像 公式 奇点 拉普拉斯 Dirichlet"
  ],
  [
    "green-formula.html#derive",
    "从格林函数到解的表示公式",
    "把未知的边界导数消掉",
    "表示公式 Green 格林函数法 边界 球面 温度 格林函数 泊松核 格林公式 外法向 公式 热源"
  ],
  [
    "green-formula.html#interval",
    "从格林函数到解的表示公式",
    "先在长度为 1 的杆上把两项都算完",
    "一维完整算例 Green 格林函数法 齐次化 边界 温度 格林函数 外法向 例题 热源"
  ],
  [
    "green-formula.html#checks",
    "从格林函数到解的表示公式",
    "整道题算完前，先试三个简单输入",
    "三步验算 Green 格林函数法 边界 格林公式 基本解 外法向 镜像 公式 Dirichlet"
  ],
  [
    "green-formula.html#compare",
    "从格林函数到解的表示公式",
    "题面都写 Green 函数，先看它乘的是什么",
    "与前章对照 Green 格林函数法 热方程 边界 点源 半平面 半轴 真题 镜像 Green"
  ],
  [
    "green-images.html#plane",
    "镜像法与泊松核",
    "平面镜像为什么恰好是等量异号？",
    "三维半空间 Green 格林函数法 反射 边界 温度 外法向 半空间 镜像"
  ],
  [
    "green-images.html#ball",
    "镜像法与泊松核",
    "换成球面，镜像究竟放在哪里？",
    "球面反演 Green 格林函数法 球面 点源 镜像"
  ],
  [
    "green-images.html#lab",
    "镜像法与泊松核",
    "在球面上换一个点，抵消关系还成立吗？",
    "镜像实验 反演 格林函数 Green 格林函数法 边界 球面 球内 基本解 镜像"
  ],
  [
    "green-images.html#poisson",
    "镜像法与泊松核",
    "从球的格林函数得到球心平均值",
    "球内温度 Green 格林函数法 边界 Legendre 球面 温度 格林函数 外法向 23–24"
  ],
  [
    "green-images.html#exam",
    "镜像法与泊松核",
    "2015–2016 第 6 题 · 从镜像推出上半平面核",
    "历年题对照 Green 格林函数法 真题 边界 傅里叶 反演 基本解 点源 半平面 镜像 2015–2016"
  ],
  [
    "laplacian.html#polar",
    "附录 拉普拉斯算子的坐标变换",
    "极坐标中的一阶项从哪里来？",
    "极坐标　链式法则 圆域 拉普拉斯 极坐标 混合"
  ],
  [
    "laplacian.html#spherical",
    "附录 拉普拉斯算子的坐标变换",
    "球坐标可以用通量算出每个系数",
    "球坐标　通量推导 系数 球面 公式 球坐标"
  ],
  [
    "laplacian.html#coordinate-check",
    "附录 拉普拉斯算子的坐标变换",
    "用两个函数核对维数和符号",
    "代入简单函数自检 公式 拉普拉斯 球坐标 极坐标"
  ],
  [
    "laplacian.html#checkpoint",
    "附录 拉普拉斯算子的坐标变换",
    "随堂练习 · 二维和三维的径向项差在哪里？",
    "随堂练习 练习 对数 基本解 公式 拉普拉斯"
  ],
  [
    "review.html#quick-reference",
    "自测与速查",
    "按题目给出的条件选入口",
    "按题目给出的条件选入口 热传导 波动 相容性 延拓 反射 偶延拓 达朗贝尔 齐次化 边界 零模态 分离变量 投影 圆盘 常点 幂级数 正则奇点 指标方程 系数 Legendre 鼓膜 球面 球内 温度 级数 傅里叶 反演 卷积 源项 泊松核 泊松方程 点源 半轴 镜像 公式 奇点 极坐标 热源 零点 奇偶 相容 初值 PDE"
  ],
  [
    "review.html#quiz",
    "自测与速查",
    "自测题与解析",
    "自测题与解析 热方程 定解条件 双曲型 延拓 反射 偶延拓 达朗贝尔 混合边界 齐次化 边界 零模态 特征值 投影 圆盘 常点 指标方程 递推 系数 球面 温度 频谱 反演 卷积 热核 源项 能量 格林函数 格林公式 基本解 外法向 点源 半轴 半空间 真题 镜像 公式 圆域 奇点 拉普拉斯 例题 热源 零点 Dirichlet Neumann 混合 绝热 初值 PDE"
  ]
];
const lookup = byId("lookup");
const matchesPanel = byId("matches");
const catalog = document.querySelector(".index-chapters");
lookup.closest("label").hidden = false;

function filterLessons() {
  const terms = lookup.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
  matchesPanel.hidden = !terms.length;
  catalog.hidden = !!terms.length;
  matchesPanel.replaceChildren();
  if (!terms.length) return;
  const matches = sectionsIndex.filter(entry => {
    const text = entry.slice(1).join(" ").toLowerCase();
    return terms.every(term => text.includes(term));
  });
  const status = document.createElement("p");
  status.role = "status";
  status.textContent = matches.length ? "找到 " + matches.length + " 个小节" : "没有匹配的小节。试试“镜像”“混合边界”或“递推”。";
  matchesPanel.append(status);
  for (const [href, title, heading] of matches) {
    const link = document.createElement("a");
    link.href = "chapters/" + href;
    const chapter = document.createElement("small");
    chapter.textContent = title;
    link.append(chapter, heading);
    matchesPanel.append(link);
  }
}

lookup.addEventListener("input", filterLessons);
lookup.addEventListener("keydown", event => {
  if (event.key === "Enter") matchesPanel.querySelector("a")?.click();
});
window.addEventListener("pageshow", filterLessons);
filterLessons();
