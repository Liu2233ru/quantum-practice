const m = String.raw;
const source = (ref, page) => ({
  book: 'griffiths',
  label: '格里菲斯《量子力学概论》第3版',
  ref: '习题 ' + ref,
  page,
});
function part(label, ...steps) {
  return { label, steps: steps.map(([points, text]) => ({ points, text })) };
}

export const v13B = [
  {
    id: 'g07-t01', chapter: 'g07', topic: '超精细相互作用的球面平均', difficulty: '进阶', type: 'written',
    source: source('7.31', 270),
    prompt: m`设 $\mathbf a,\mathbf b$ 为固定矢量。
（a）在完整单位球面上积分，求 $\int(\mathbf a\cdot\hat{\mathbf r})(\mathbf b\cdot\hat{\mathbf r})\,d\Omega$。
（b）因此证明轨道角动量 $l=0$ 的态对超精细作用中的张量项 $[3(\mathbf S_p\cdot\hat{\mathbf r})(\mathbf S_e\cdot\hat{\mathbf r})-\mathbf S_p\cdot\mathbf S_e]/r^3$ 的期望为零。先作角积分。`,
    hint: m`考虑张量 $I_{ij}=\int \hat r_i\hat r_j\,d\Omega$ 的旋转不变性，并取其迹确定系数。`,
    parts: [
      part('（a）单位矢量的二阶矩',
        [3,m`对任意旋转 $R$，球面测度不变，所以 $I=RIR^{\mathsf T}$。绕坐标轴旋转 $\pi$ 可见非对角元为零，交换坐标轴可见三个对角元相同，故 $I_{ij}=C\delta_{ij}$。`],
        [3,m`因 $\sum_i\hat r_i^2=1$，有 $3C=\sum_i I_{ii}=\int d\Omega=4\pi$。将 $a_i b_j$ 与 $I_{ij}$ 缩并，得到 $(4\pi/3)\mathbf a\cdot\mathbf b$。`],
      ),
      part('（b）各向同性轨道与张量项',
        [3,m`$Y_{00}=1/\sqrt{4\pi}$，故角平均将 $\hat r_i\hat r_j$ 换成 $\delta_{ij}/3$。自旋算符作用于与空间角变量不同的因子，得到 $3\sum_{ij} S_{p,i} S_{e,j}\delta_{ij}/3-\mathbf S_p\cdot\mathbf S_e=0$。`],
        [3,m`可先对 $r>\epsilon>0$ 积分，每个半径的角积分均为零，最后令 $\epsilon\to0$。这避免分别对含 $r^{-3}$ 的项直接求两个可能发散的径向积分。结论针对张量项，原点接触项另行计算。`],
      ),
    ],
  },
  {
    id: 'g07-t02', chapter: 'g07', topic: '有限核半径产生的氢基态能移', difficulty: '挑战', type: 'written',
    source: source('7.33', 271),
    prompt: m`把质子模型化为半径 $b$ 的均匀带电薄球壳，$b\ll a$，$a$ 为玻尔半径。记 $C=e^2/(4\pi\varepsilon_0)$，电子在壳内势能为 $-C/b$，壳外势能仍为 $-C/r$。
（a）用点核氢原子基态求领先阶能移，写成 $\Delta E/E_1=A(b/a)^n$，其中 $E_1=-13.6\,\mathrm{eV}$。
（b）对 $b=10^{-15}\,\mathrm m$、$a=5.29\times10^{-11}\,\mathrm m$ 估算，并与氢原子精细、超精细结构作量级比较。`,
    hint: m`扰动只存在于 $r<b$。在此范围，高精度保留 $|\psi_{100}|^2=(\pi a^3)^{-1}e^{-2r/a}$ 的首项即可。`,
    parts: [
      part('（a）一阶能移及小参数',
        [3,m`壳内扰动为 $\delta V=C(1/r-1/b)>0$。用点核基态代入，$\Delta E=4C/a^3\int_0^b(r-r^2/b)e^{-2r/a}dr$。$r^2$ 来自球坐标体积元。`],
        [4,m`在 $b\ll a$ 时，指数以 1 近似，积分得 $b^2/2-b^2/3=b^2/6$，因此 $\Delta E=2Cb^2/(3a^3)+O(Cb^3/a^4)$。由于 $E_1=-C/(2a)$，有 $\Delta E/E_1\simeq-\frac43(b/a)^2$，所以 $A=-4/3$、$n=2$。能量上升意味着束缚减弱。`],
      ),
      part('（b）数值与量级',
        [3,m`$b/a\approx1.89\times10^{-5}$，故 $\Delta E/|E_1|\approx4.76\times10^{-10}$，$\Delta E\approx6.5\times10^{-9}\,\mathrm{eV}$。`],
        [3,m`基态相对论精细能移的尺度为 $|E_1|\alpha_{\mathrm{fs}}^2/4\approx1.8\times10^{-4}\,\mathrm{eV}$。基态超精细分裂约 $5.9\times10^{-6}\,\mathrm{eV}$。核半径修正比这两个参照值都小，约为超精细间隔的千分之一。`],
      ),
    ],
  },
  {
    id: 'g07-t03', chapter: 'g07', topic: '三维简谐振子的简并微扰', difficulty: '进阶', type: 'written',
    source: source('7.36', 272),
    prompt: m`三维各向同性简谐振子的质量为 $m$、角频率为 $\omega$。加入扰动 $H'=\lambda x^2yz$。
（a）求未扰动基态的一阶能移。
（b）在第一激发态的三维简并子空间中求一阶能移和对应的好态。`,
    hint: m`在直积数态基底分解各个矩阵元。$y$ 与 $z$ 分别改变各自方向的一个量子。`,
    parts: [
      part('（a）基态',
        [2,m`基态 $|000\rangle$ 的密度关于每个坐标均为偶函数，直积结构给 $\langle x^2yz\rangle=\langle x^2\rangle_0\langle y\rangle_0\langle z\rangle_0=0$。`],
        [2,m`因此非简并基态的一阶能移 $\Delta E_0^{(1)}=\langle000|H'|000\rangle=0$。这个结论也直接来自 $H'$ 分别关于 $y$、$z$ 的奇宇称。`],
      ),
      part('（b）第一激发子空间',
        [4,m`取基底 $|100\rangle,|010\rangle,|001\rangle$，令 $d=\sqrt{\hbar/(2m\omega)}$。$x^2$ 对某一方向的数态只改变 0 或 2 个量子，而 $y,z$ 必须各改变 1 个量子。故只在 $|010\rangle$ 和 $|001\rangle$ 之间有非零耦合。`],
        [3,m`该耦合为 $\lambda \langle0|x^2|0\rangle\langle1|y|0\rangle\langle0|z|1\rangle=\lambda d^4$。投影矩阵是 $\lambda d^4\begin{pmatrix}0&0&0\\0&0&1\\0&1&0\end{pmatrix}$。`],
        [3,m`好态是 $|100\rangle$ 和 $(|010\rangle\pm|001\rangle)/\sqrt2$，能移依次为 $0,+\lambda d^4,-\lambda d^4$。原来的三重简并在 $\lambda\ne0$ 时一阶即解除。`],
      ),
    ],
  },
  {
    id: 'g07-t04', chapter: 'g07', topic: '费曼–赫尔曼定理与谐振子期望值', difficulty: '挑战', type: 'written',
    source: source('7.38', 273),
    prompt: m`设 $H(\lambda)$ 有归一化、可微的能量本征分支 $H|n\rangle=E_n|n\rangle$。
（a）证明 $dE_n/d\lambda=\langle n|\partial_\lambda H|n\rangle$。
（b）对一维简谐振子分别选 $\lambda=\omega,\hbar,m$，求 $\langle V\rangle,\langle T\rangle$ 并检验两者关系。每次微分保持其他两个参数不变。`,
    hint: m`对本征方程求导，再左乘 $\langle n|$。对 $\hbar$ 微分时用位置表象写出动能算符。`,
    parts: [
      part('（a）本征方程求导',
        [3,m`令 $|n'\rangle=\partial_\lambda|n\rangle$。求导给 $(\partial_\lambda H)|n\rangle+H|n'\rangle=E'_n|n\rangle+E_n|n'\rangle$。`],
        [3,m`左乘 $\langle n|$，由厄米性 $\langle n|H=E_n\langle n|$，含 $|n'\rangle$ 的两项抵消。归一化使剩余右端为 $E'_n$，即得定理。`],
      ),
      part('（b）改变三个独立参数',
        [3,m`$E_n=(n+1/2)\hbar\omega$。固定 $m,\hbar$ 时，$\partial_\omega H=m\omega x^2=2V/\omega$，所以 $\langle V\rangle=(\omega/2)\partial_\omega E_n=E_n/2$。`],
        [3,m`在位置表象，$T=-\hbar^2\partial_x^2/(2m)$。固定 $m,\omega$ 时 $\partial_\hbar H=2T/\hbar$，得 $\langle T\rangle=(\hbar/2)\partial_\hbar E_n=E_n/2$。`],
        [2,m`固定 $\hbar,\omega$ 时 $\partial_m H=(V-T)/m$，而 $\partial_m E_n=0$。于是 $\langle T\rangle=\langle V\rangle$，与二次势的位力定理一致。`],
      ),
    ],
  },
  {
    id: 'g08-t01', chapter: 'g08', topic: '用有理函数估计振子基态能量', difficulty: '进阶', type: 'written',
    source: source('8.2', 287),
    prompt: m`一维简谐振子的角频率为 $\omega$。取试探函数 $\psi_b(x)=A/(x^2+b^2)$，其中 $b>0$。
（a）归一化并计算动能、势能期望。
（b）求最优 $b$ 与最小能量，并和精确基态能量比较。`,
    hint: m`令 $x=b\tan u$，或对 $\int_{-\infty}^\infty (x^2+b^2)^{-1}dx=\pi/b$ 作参数微分。`,
    parts: [
      part('（a）归一化及能量期望',
        [3,m`$\int_{\mathbb R}(x^2+b^2)^{-2}dx=\pi/(2b^3)$，故 $A^2=2b^3/\pi$。分解 $x^2=(x^2+b^2)-b^2$，得 $\int x^2/(x^2+b^2)^2dx=\pi/(2b)$，即 $\langle x^2\rangle=b^2$。`],
        [4,m`$\psi'_b=-2Ax/(x^2+b^2)^2$。由 $x=b\tan u$，$\int x^2/(x^2+b^2)^4dx=b^{-5}\int_{-\pi/2}^{\pi/2}\sin^2u\cos^4u\,du=\pi/(16b^5)$。于是 $\int|\psi'_b|^2dx=1/(2b^2)$，$E(b)=\hbar^2/(4mb^2)+m\omega^2 b^2/2$。`],
      ),
      part('（b）最优参数与上界',
        [3,m`令 $E'(b)=-\hbar^2/(2mb^3)+m\omega^2 b=0$，得 $b^4=\hbar^2/(2m^2\omega^2)$。$E$ 在 $b$ 的正半轴两端发散，此唯一驻点为最小值。`],
        [3,m`最优点两项期望相等，给 $E_{\min}=\hbar\omega/\sqrt2$。精确能量为 $\hbar\omega/2$，该上界为精确值的 $\sqrt2$ 倍。该试探函数有代数尾部，最优函数也不能和高斯基态一致。`],
      ),
    ],
  },
  {
    id: 'g08-t02', chapter: 'g08', topic: '用三角试探态估计 δ 势束缚能', difficulty: '进阶', type: 'written',
    source: source('8.3', 287),
    prompt: m`粒子在固定吸引势 $V(x)=-\alpha\delta(x)$ 中，$\alpha>0$。取中心在原点的三角试探函数 $\psi_b(x)=A(b-|x|)$（$|x|\le b$），其余为零。以半宽 $b>0$ 为变分参数。
（a）归一化并求总能量期望，处理三角函数折点。
（b）求最优上界，与精确能量 $-m\alpha^2/(2\hbar^2)$ 比较。`,
    hint: m`连续、分段线性的波函数可以用一阶导数平方的积分求动能。势能只取 $\psi_b(0)$。`,
    parts: [
      part('（a）三角试探函数的能量',
        [3,m`$1=2A^2\int_0^b(b-x)^2dx=2A^2b^3/3$，所以 $A=\sqrt{3/(2b^3)}$。弱一阶导数在两个半段分别是 $+A,-A$，阱外为零，没有 $\delta$ 项，因为 $\psi_b$ 本身连续。`],
        [4,m`$\langle T\rangle=\hbar^2(2bA^2)/(2m)=3\hbar^2/(2mb^2)$，$\langle V\rangle=-\alpha A^2b^2=-3\alpha/(2b)$。使用动能二次型包括了折点的效应。`],
      ),
      part('（b）最优化与比较',
        [3,m`由 $-3\hbar^2/(mb^3)+3\alpha/(2b^2)=0$ 得 $b_*=2\hbar^2/(m\alpha)$。导数在其左为负、右为正，故为全局最小值。代入得 $E_{\min}=-3m\alpha^2/(8\hbar^2)$。`],
        [2,m`这个上界是精确能量的 $3/4$。两者为负，所以变分结果比精确能量高 $m\alpha^2/(8\hbar^2)$，仍足以确定存在负能束缚态。`],
      ),
    ],
  },
  {
    id: 'g08-t03', chapter: 'g08', topic: '为什么基态一阶能量给出上界', difficulty: '基础', type: 'written',
    source: source('8.6', 287),
    prompt: m`写 $H=H_0+\lambda V$，未扰动基态 $|0^{(0)}\rangle$ 非简并。
（a）用基态变分原理证明一阶非简并微扰能量为精确基态能量的上界。
（b）核对二阶修正的符号，并给出二阶修正恰为零的条件。`,
    hint: m`直接将未扰动的基态当作全哈密顿量的试探态。二阶分母按未扰动能谱排序。`,
    parts: [
      part('（a）一阶能量的变分界',
        [3,m`全哈密顿量的基态能量 $E_{\rm gs}(\lambda)$ 不超过任意归一化试探态的能量。取 $|0^{(0)}\rangle$，得 $E_{\rm gs}(\lambda)\le\langle0^{(0)}|H_0+\lambda V|0^{(0)}\rangle$。`],
        [2,m`右端恰为 $E_0^{(0)}+\lambda\langle0^{(0)}|V|0^{(0)}\rangle$，即截到一阶的非简并结果。此不等式本身来自试探态，成立无需先截断精确能量级数。`],
      ),
      part('（b）二阶项及取等情形',
        [3,m`二阶系数为 $\sum_{n>0}|\langle n^{(0)}|V|0^{(0)}\rangle|^2/(E_0^{(0)}-E_n^{(0)})$。每个分母严格为负，分子非负，故总和 $\le0$。`],
        [2,m`恰为零要求每个耦合矩阵元都为零，等价于 $V|0^{(0)}\rangle$ 与基态本身成比例。此时该基态仍是全哈密顿量的一个本征态，至少在没有能级交叉的小扰动范围内继续为基态。`],
      ),
    ],
  },
  {
    id: 'g08-t04', chapter: 'g08', topic: '紧支撑三角函数估计振子的能量', difficulty: '挑战', type: 'written',
    source: source('8.17', 300),
    prompt: m`对一维谐振子，分别用下列两个实试探函数估计基态和第一激发态。其中 $a>0$，各函数在指定区间之外均为零。
（a）$\psi_a=A\cos(\pi x/a)$，$|x|<a/2$。求归一化、动能和位置二阶矩，优化 $a$ 后与精确基态能量比较。
（b）$\phi_a=B\sin(\pi x/a)$，$|x|<a$。求第一激发能的最优上界，与精确结果比较。说明连续波函数在支持边缘的导数跳变怎样处理。`,
    hint: m`使用动能二次型 $\hbar^2\int|\psi'|^2dx/(2m)$。用半角公式将二阶矩化为多项式与一个余弦积分。`,
    parts: [
      part('（a）余弦试探态和基态界',
        [3,m`$\int_{-a/2}^{a/2}\cos^2(\pi x/a)dx=a/2$，所以 $A=\sqrt{2/a}$。由导数平方积分 $\langle T\rangle=\hbar^2\pi^2/(2ma^2)$，因为同区间的正弦平方积分也是 $a/2$。`],
        [4,m`由 $\cos^2(\pi x/a)=(1+\cos(2\pi x/a))/2$，$\langle x^2\rangle=\frac1a\int_{-a/2}^{a/2}x^2[1+\cos(2\pi x/a)]dx=a^2(1/12-1/(2\pi^2))$。余弦项用两次分部积分，贡献 $-a^2/(2\pi^2)$。`],
        [4,m`令 $c_0=1/12-1/(2\pi^2)>0$。在 $E(a)=\hbar^2\pi^2/(2ma^2)+m\omega^2c_0a^2/2$ 的极小点，两项相等，$a_*^4=\hbar^2\pi^2/(m^2\omega^2c_0)$。上界为 $\hbar\omega\sqrt{(\pi^2-6)/12}\approx0.568\hbar\omega$，高于精确值 $\hbar\omega/2$。`],
      ),
      part('（b）正弦奇态和第一激发能',
        [3,m`正弦试探函数为奇函数，自然与偶基态正交。$B=1/\sqrt a$。导数平方积分仍给 $\langle T\rangle=\hbar^2\pi^2/(2ma^2)$。两种函数均在支撑边缘连续归零，一阶弱导数不含 $\delta$。因此用动能二次型时只积分分段普通导数。`],
        [4,m`正弦平方半角公式给 $\langle x^2\rangle=\frac1{2a}\int_{-a}^a x^2[1-\cos(2\pi x/a)]dx=a^2(1/3-1/(2\pi^2))$。这次支持宽度为 $2a$，常数项给 $a^2/3$。`],
        [4,m`令 $c_1=1/3-1/(2\pi^2)$，相同的缩放优化给 $a_*^4=\hbar^2\pi^2/(m^2\omega^2c_1)$，上界为 $\hbar\omega\sqrt{(2\pi^2-3)/6}\approx1.670\hbar\omega$，高于精确第一激发能 $1.5\hbar\omega$。`],
      ),
    ],
  },
  {
    id: 'g09-t01', chapter: 'g09', topic: '半阱台阶的 WKB 能级', difficulty: '进阶', type: 'written',
    source: source('9.1', 310),
    prompt: m`宽度为 $a$ 的无限深势阱在 $0<x<a/2$ 有台阶 $V_0>0$，另一半势能为零。令无台阶能级 $E_n^{(0)}=(n\pi\hbar)^2/(2ma^2)>V_0$。
（a）按硬壁 WKB 条件求含台阶的 $E_n$，计算时无需假定 $V_0/E_n$ 可忽略。
（b）求一阶微扰能移并比较。在 $n$ 或 $V_0$ 改变的什么区间内，两式接近？`,
    hint: m`分别积分两个半阱内的常动量。用两个能量平方根之和与之差，可避免选择平方后出现的伪根。`,
    parts: [
      part('（a）作用量与能量',
        [3,m`两侧硬壁给 $\int_0^a p(x)dx=n\pi\hbar$。两个半区的贡献为 $(a/2)\sqrt{2m(E-V_0)}$ 和 $(a/2)\sqrt{2mE}$。化成 $\sqrt{E-V_0}+\sqrt E=2\sqrt{E_n^{(0)}}$。`],
        [4,m`用平方差 $\sqrt E-\sqrt{E-V_0}=V_0/(2\sqrt{E_n^{(0)}})$。相加得 $\sqrt E=\sqrt{E_n^{(0)}}+V_0/(4\sqrt{E_n^{(0)}})$，故 $E_n=E_n^{(0)}+V_0/2+V_0^2/(16E_n^{(0)})$。给定 $E_n^{(0)}>V_0$ 保证两个原平方根均为正。`],
      ),
      part('（b）弱台阶与高能极限',
        [3,m`未扰动密度 $(2/a)\sin^2(n\pi x/a)$ 关于中心对称，两半概率均为 $1/2$。所以 $\Delta E_n^{(1)}=V_0/2$。`],
        [3,m`WKB 的下一项相对一阶能移仅为 $V_0/(8E_n^{(0)})$。因此小 $V_0$ 或大 $n$ 时二者领先阶相同。台阶处并非缓变势，这里是题设的作用量近似，不能把它的二次项当作含突变匹配的精确二阶校正。`],
      ),
    ],
  },
  {
    id: 'g09-t02', chapter: 'g09', topic: '对数中心势的径向能谱', difficulty: '进阶', type: 'written',
    source: source('9.15', 322),
    prompt: m`设中心势 $V(r)=V_0\ln(r/a)$，$V_0,a>0$，只考虑 $l=0$。对约化径向波函数使用 $\int_0^{r_0}p(r)dr=(n-\frac14)\pi\hbar$，$n=1,2,\ldots$，$r_0$ 为右转折点。
（a）计算作用量，给出 $E_n$。
（b）证明相邻能级的间隔与质量无关，并写出大 $n$ 时的领先阶。`,
    hint: m`通过转折条件把 $E-V(r)$ 写成 $V_0\ln(r_0/r)$，用 $t=\ln(r_0/r)$ 换元。`,
    parts: [
      part('（a）径向作用量',
        [3,m`由 $E=V_0\ln(r_0/a)$，有 $p(r)=\sqrt{2mV_0\ln(r_0/r)}$。令 $r=r_0e^{-t}$，$dr=-r_0e^{-t}dt$，于是 $S=r_0\sqrt{2mV_0}\int_0^\infty t^{1/2}e^{-t}dt$。对数奇点可积。`],
        [4,m`积分为 $\Gamma(3/2)=\sqrt\pi/2$，故 $S=r_0\sqrt{\pi mV_0/2}$。量子化得到 $r_0=\hbar\sqrt{2\pi/(mV_0)}(n-1/4)$，从而 $E_n=V_0\ln[\frac{\hbar}{a}\sqrt{\frac{2\pi}{mV_0}}(n-1/4)]$。对数自变量无量纲。`],
      ),
      part('（b）质量独立的间隔',
        [3,m`能量中含 $m$ 的部分是共同加性常数。相减得 $E_{n+1}-E_n=V_0\ln[(n+3/4)/(n-1/4)]$，只含 $n,V_0$。`],
        [2,m`大 $n$ 时，$\ln[1+1/(n-1/4)]\sim1/n$，所以间隔约为 $V_0/n$，为正且逐步减小。`],
      ),
    ],
  },
  {
    id: 'g09-t03', chapter: 'g09', topic: '库仑势的径向 WKB 与主量子数', difficulty: '挑战', type: 'written',
    source: source('9.16', 323),
    prompt: m`对电子质量 $m$ 的点核氢原子，用普通双转折点 WKB 估计 $l\ge1$ 的束缚能。记 $C=e^2/(4\pi\varepsilon_0)$，有效势为 $-C/r+\hbar^2l(l+1)/(2mr^2)$。
（a）把径向动量写成两个转折点的函数，使用 $\int_a^b\sqrt{(r-a)(b-r)}\,dr/r=\pi(\sqrt b-\sqrt a)^2/2$ 求作用量。
（b）从 $n'=1$ 编号，按 $S=(n'-1/2)\pi\hbar$ 求 $E_{n'l}$。由径向节点数对应 $n'=n-l$，比较大 $l$ 时与玻尔公式的差别。`,
    hint: m`写 $E=-\epsilon$，将 $r^2p(r)^2$ 因式分解。用韦达定理直接得到两转折点的和与积。`,
    parts: [
      part('（a）转折点和径向作用量',
        [4,m`对 $E=-\epsilon<0$，有 $p(r)^2=2m[-\epsilon+C/r-\hbar^2l(l+1)/(2mr^2)]$。在允许区将它写作 $2m\epsilon(r-r_1)(r_2-r)/r^2$。比较系数知 $r_1+r_2=C/\epsilon$、$r_1r_2=\hbar^2l(l+1)/(2m\epsilon)$。取有两个正转折点的能量区间。`],
        [4,m`将给定积分代入，$S=\sqrt{2m\epsilon}\frac{\pi}{2}(r_1+r_2-2\sqrt{r_1r_2})=\pi[C\sqrt{m/(2\epsilon)}-\hbar\sqrt{l(l+1)}]$。`],
      ),
      part('（b）能谱与大角动量极限',
        [4,m`令上式等于 $(n'-1/2)\pi\hbar$，解出 $E_{n'l}=-\frac{mC^2}{2\hbar^2}[n'-\frac12+\sqrt{l(l+1)}]^{-2}$，其中分子尺度为 $13.6\,\mathrm{eV}$。$n'-1$ 对应径向节点数。`],
        [4,m`设 $L=l+1/2$，$\sqrt{l(l+1)}=\sqrt{L^2-1/4}=L-1/(8L)+O(L^{-3})$。以 $n'=n-l$ 代入，分母的括号为 $n-1/(8L)+\cdots$。所以领先阶恢复玻尔值 $-mC^2/(2\hbar^2n^2)$，普通 WKB 的小修正使其略偏低。$l=0$ 的原点处理需要另立边界条件。`],
      ),
    ],
  },
  {
    id: 'g10-t01', chapter: 'g10', topic: '硬球分波系数的正交投影', difficulty: '基础', type: 'written',
    source: source('10.3', 334),
    prompt: m`半径 $a$ 的量子硬球要求表面波函数在所有方向为零。边界方程为
$$
\sum_{l\ge0}i^l(2l+1)\big[j_l(ka)+ik a_l h_l^{(1)}(ka)\big]P_l(\cos\theta)=0.
$$
（a）通过正交投影将方程拆成各 $l$ 的独立条件。
（b）解出 $a_l$，并解释逐项为零的依据。`,
    hint: m`乘上 $P_{l'}(\cos\theta)\sin\theta$，再对 $\theta$ 积分。球汉克尔函数 $h_l^{(1)}$ 表示出射波。`,
    parts: [
      part('（a）正交投影',
        [2,m`令 $u=\cos\theta$，边界方程在 $-1\le u\le1$ 上逐点成立。乘 $P_{l'}(u)$ 后从 $-1$ 到 1 积分，有 $\int P_lP_{l'}du=2\delta_{ll'}/(2l+1)$。`],
        [2,m`积分后只剩 $2i^{l'}[j_{l'}(ka)+ik a_{l'}h_{l'}^{(1)}(ka)]=0$。被挑中的 $l'$ 任意，故各括号独立为零。`],
      ),
      part('（b）系数与边界',
        [2,m`解得 $a_l=i\,j_l(ka)/[k h_l^{(1)}(ka)]$。此式有长度单位，符合三维散射振幅中各分波系数的单位。`],
        [2,m`物理上球面边界没有角度方向的偏好。对于这个中心势，角动量通道互相独立，正交投影使入射径向分量与对应出射分量在硬壁正好相消。`],
      ),
    ],
  },
  {
    id: 'g10-t02', chapter: 'g10', topic: '一维出射格林函数与积分方程', difficulty: '挑战', type: 'written',
    source: source('10.16', 345),
    prompt: m`一维定态散射中，$k=\sqrt{2mE}/\hbar>0$。取 $L=d^2/dx^2+k^2$。
（a）求满足 $L G(x,x')=\delta(x-x')$ 的出射格林函数。写出在 $x=x'$ 的连续性和导数跳变条件。
（b）利用它把薛定谔方程写成关于 $\psi$ 的积分方程，给定的齐次解为入射波 $\psi_0$。`,
    hint: m`源点左侧仅保留向左的波，右侧仅保留向右的波。对 $LG=\delta$ 跨源点积分。`,
    parts: [
      part('（a）格林函数与出射条件',
        [3,m`在 $x\ne x'$，$LG=0$。出射要求左侧 $e^{-ik(x-x')}$、右侧 $e^{ik(x-x')}$。若 $G$ 有跳跃，$G''$ 会含 $\delta'$，因此 $G$ 连续。两侧系数相同，可写 $G=Ae^{ik|x-x'|}$。`],
        [4,m`跨源点积分得 $G'(x'^+)-G'(x'^-)=1$。代入两侧斜率 $\pm ikA$ 得 $A=1/(2ik)$，故 $G=e^{ik|x-x'|}/(2ik)$。`],
      ),
      part('（b）薛定谔方程的积分表示',
        [3,m`定态方程给 $L\psi=(2m/\hbar^2)V\psi$。对右端插入格林函数，同时加上满足 $L\psi_0=0$ 的入射波，得 $\psi(x)=\psi_0(x)+(2m/\hbar^2)\int G(x,x')V(x')\psi(x')dx'$。`],
        [3,m`整理为 $\psi(x)=\psi_0(x)-\frac{im}{\hbar^2 k}\int e^{ik|x-x'|}V(x')\psi(x')dx'$。对两边施加 $L$ 可恢复原方程，积分项在远处由格林函数的方向性保证只含出射波。`],
      ),
    ],
  },
  {
    id: 'g10-t03', chapter: 'g10', topic: '一维玻恩反射振幅的波矢选择', difficulty: '进阶', type: 'written',
    source: source('10.17', 345),
    prompt: m`短程实势 $V(x)$ 位于整条实轴上，质量 $m$ 的粒子以 $\psi_0=Ae^{ikx}$ 从左入射。用出射积分方程 $\psi=\psi_0-\frac{im}{\hbar^2 k}\int e^{ik|x-x'|}V(x')\psi(x')dx'$。
（a）取一阶玻恩近似，求左侧反射振幅和反射概率。
（b）求右侧透射振幅的一阶项，并说明反射为何探测势的 $2k$ 傅里叶分量。`,
    hint: m`积分中用入射波代替完整波函数。势外远左有 $|x-x'|=x'-x$，远右的符号相反。`,
    parts: [
      part('（a）反射项',
        [4,m`用 $\psi(x')\simeq Ae^{ikx'}$。远左的核为 $e^{ik(x'-x)}$，乘入射波后给 $Ae^{-ikx}e^{2ikx'}$，所以反射与入射振幅之比 $r=-im(\hbar^2 k)^{-1}\int e^{2ikx'}V(x')dx'$。`],
        [3,m`入射和反射的速率同为 $\hbar k/m$，因此最低阶反射率是 $R\simeq |r|^2=[m/(\hbar^2k)]^2|\int e^{2ikx}V(x)dx|^2$。此概率是势强的二次阶。`],
      ),
      part('（b）前向相位与动量转移',
        [3,m`远右的核为 $e^{ik(x-x')}$，抵消积分里的入射相位，故 $t\simeq1-\frac{im}{\hbar^2 k}\int V(x')dx'$。对实势，这个一阶修正为纯虚数，只给一阶前向相移。`],
        [3,m`反射使波矢由 $k$ 变为 $-k$，差的绝对值是 $2k$，而透射到同方向的差为零。若要由透射振幅算二次阶概率，须同时包含二阶振幅。最低阶透射损失可由实势的守恒关系 $T=1-R$ 得到。`],
      ),
    ],
  },
  {
    id: 'g10-t04', chapter: 'g10', topic: '一维 δ 势与有限方阱的玻恩透射', difficulty: '挑战', type: 'written',
    source: source('10.18', 345),
    prompt: m`质量 $m$ 的粒子以能量 $E>0$ 从左入射，$k=\sqrt{2mE}/\hbar$。用 $R_B=(m/(\hbar^2k))^2|\int e^{2ikx}V(x)dx|^2$、$T_B=1-R_B$。
（a）对 $V=-\alpha\delta(x)$ 求 $T_B$，对比 $T_{\rm exact}=[1+m\alpha^2/(2\hbar^2E)]^{-1}$。
（b）对 $V=-V_0$（$|x|<a$）、其余为零的有限方阱，求 $T_B$，对比精确式 $T_{\rm exact}^{-1}=1+V_0^2\sin^2(2qa)/[4E(E+V_0)]$，其中 $q=\sqrt{2m(E+V_0)}/\hbar$。说明近似如何影响全透射的条件。`,
    hint: m`先完成两个势的傅里叶积分。比较精确式时，对固定 $ka$ 按小 $V_0/E$ 一致展开。`,
    parts: [
      part('（a）δ 阱及弱耦合极限',
        [3,m`δ 势的傅里叶积分等于 $-\alpha$，所以 $R_B=m^2\alpha^2/(\hbar^4k^2)=m\alpha^2/(2\hbar^2E)$，$T_B=1-m\alpha^2/(2\hbar^2E)$。`],
        [3,m`令 $\eta=m\alpha^2/(2\hbar^2E)$，精确式为 $(1+\eta)^{-1}=1-\eta+\eta^2-\cdots$。$\eta\ll1$ 时两者到势强的二次阶相符。低能时 $\eta$ 可较大，若 $T_B$ 算成负数，表示玻恩展开已经失效。`],
      ),
      part('（b）有限阱及共振相位',
        [4,m`傅里叶积分为 $-V_0\int_{-a}^a e^{2ikx}dx=-(V_0/k)\sin(2ka)$。于是 $R_B=(V_0/(2E))^2\sin^2(2ka)$，$T_B=1-R_B$。`],
        [4,m`在固定 $ka$、$V_0/E\ll1$ 时，$q/k=\sqrt{1+V_0/E}=1+O(V_0/E)$，且 $1/(E+V_0)=E^{-1}[1+O(V_0/E)]$。故精确式在势强二次阶给出相同的 $T_B$。固定阱且能量趋大时，$2a(q-k)$ 也趋零。`],
        [3,m`精确全透射出现在 $2qa=j\pi$，而最低阶玻恩给的是 $2ka=j\pi$。二者差来自阱内传播相位的改变。因此靠近玻恩零点时，将 $R_B=0$ 当成精确共振可能错过二者小的相位差。`],
      ),
    ],
  },
  {
    id: 'g11-t01', chapter: 'g11', topic: '均匀抬高势阱时的精确相位', difficulty: '基础', type: 'written',
    source: source('11.26', 379),
    prompt: m`粒子最初在无限深方势阱的第 $N$ 个本征态。阱底每处加上同一随时间变化的 $V_0(t)$，且 $V_0(0)=V_0(T)=0$。
（a）精确求 $0\le t\le T$ 的相互作用表象系数，确定 $T$ 时刻的附加相位及跃迁概率。
（b）用一阶微扰计算并比较。解释为何结论也适用于其他固定形状的阱。`,
    hint: m`空间常数乘单位算符，在任意正交能量基底中都没有非对角矩阵元。`,
    parts: [
      part('（a）解相位方程',
        [3,m`$\langle m|H'(t)|n\rangle=V_0(t)\delta_{mn}$，含时系数方程简化为 $\dot c_m=-iV_0(t)c_m/\hbar$。给定 $c_m(0)=\delta_{mN}$，解为 $c_m(t)=\delta_{mN}\exp[-(i/\hbar)\int_0^tV_0(s)ds]$。`],
        [3,m`相对自由演化，$T$ 时附加相位角为 $-\int_0^T V_0(s)ds/\hbar$。同一指数因子的模为 1，初态布居保持为 1，所有其他能级布居均为零。`],
      ),
      part('（b）微扰结果及一般性',
        [3,m`一阶微扰给 $c_N(T)\simeq1-(i/\hbar)\int_0^TV_0(s)ds$，$c_{m\ne N}^{(1)}=0$。它恰是精确相位因子的泰勒展开。对这个截断式取模平方时，只在一阶精度上等于 1。`],
        [2,m`推导只用 $H'=V_0(t)I$，无需特定的阱本征函数。从任意叠加态出发，所有分量也获取相同附加相位，原来的相对相位与布居都保持原有自由演化。`],
      ),
    ],
  },
  {
    id: 'g11-t02', chapter: 'g11', topic: '为什么真空可以自发发射却不能自发吸收', difficulty: '基础', type: 'discussion',
    source: source('11.28', 379),
    prompt: m`在原子与光场的单光子跃迁模型中，受激发射、吸收和自发发射都可以出现。为什么处在真空光场中的基态原子没有对应的自发吸收？从能量守恒和光子数态各解释一次。`,
    hint: m`吸收项消灭一个光子，发射项产生一个光子。观察两种算符作用在真空时的结果。`,
    explanation: m`吸收使原子能量增加 $\hbar\omega_0$，要求光场提供这一能量。光场已处于真空基态，没有更低的末态可到达，因此封闭的原子加光场不能完成这种能量转移。
从算符看，吸收项含 $a|\!N\rangle=\sqrt{N}|\!N-1\rangle$，真空满足 $a|0\rangle=0$。发射项含 $a^\dagger|\!N\rangle=\sqrt{N+1}|\!N+1\rangle$，即使原光场为真空，$a^\dagger|0\rangle=|1\rangle$ 仍非零。发射的能量来自原子由激发态下降，因而允许自发发射。
真空涨落可以影响谱线和衰变率。把基态原子持续激发到较高稳定能级仍需要外部供能，比如非真空入射光或随时间改变的外场。`,
  },
  {
    id: 'g11-t03', chapter: 'g11', topic: '旋转磁场中的核磁共振', difficulty: '挑战', type: 'written',
    source: source('11.29', 379),
    prompt: m`自旋 $1/2$ 粒子有磁旋比 $\gamma>0$，处于磁场 $\mathbf B=B_{\rm rf}(\cos\omega t\,\hat{\mathbf x}-\sin\omega t\,\hat{\mathbf y})+B_0\hat{\mathbf z}$。设 $\omega_0=\gamma B_0$、$\Omega=\gamma B_{\rm rf}$。
（a）写出 $z$ 基底的哈密顿量及振幅方程。
（b）转到旋转表象，给出对任意初态的传播矩阵，以及自旋起初向上时的翻转概率。
（c）求随驱动频率变化的最大翻转概率、半高半宽与全宽。
（d）对质子用 $\gamma/(2\pi)=42.58\,\mathrm{MHz/T}$、$B_0=10000\,\mathrm G$、$B_{\rm rf}=0.01\,\mathrm G$ 求共振频率和宽度，用 Hz 表示。`,
    hint: m`用 $R(t)=e^{i\omega t\sigma_z/2}$ 使横向场变为常量。在旋转表象中，泡利矩阵组合的平方与单位矩阵成正比。`,
    parts: [
      part('（a）实验室表象',
        [3,m`$H=-\gamma\mathbf S\cdot\mathbf B=-\frac{\hbar}2\begin{pmatrix}\omega_0&\Omega e^{i\omega t}\\\Omega e^{-i\omega t}&-\omega_0\end{pmatrix}$，因为上右元为 $B_x-iB_y=B_{\rm rf}e^{i\omega t}$。`],
        [3,m`代入 $i\hbar(\dot a,\dot b)^T=H(a,b)^T$ 得 $\dot a=\frac i2(\omega_0 a+\Omega e^{i\omega t}b)$，$\dot b=\frac i2(\Omega e^{-i\omega t}a-\omega_0 b)$。`],
      ),
      part('（b）旋转表象及翻转',
        [4,m`取 $\chi=R\widetilde\chi$。$R^\dagger HR=-\frac{\hbar}2(\omega_0\sigma_z+\Omega\sigma_x)$，而 $-i\hbar R^\dagger\dot R=\hbar\omega\sigma_z/2$。令 $\delta=\omega_0-\omega$，得到 $H_{\rm rot}=-\frac{\hbar}2(\delta\sigma_z+\Omega\sigma_x)$。`],
        [3,m`令 $\omega'=\sqrt{\delta^2+\Omega^2}$。矩阵平方为 $\omega'^2I$，故 $U_{\rm lab}=R(t)[I\cos(\omega't/2)+i(\delta\sigma_z+\Omega\sigma_x)\sin(\omega't/2)/\omega']$，可作用于任意初态。`],
        [3,m`从向上态出发，下分量的模由 $\sigma_x$ 项给出，$R$ 只添加相位。因此 $P_\downarrow(t)=\frac{\Omega^2}{\delta^2+\Omega^2}\sin^2(\omega't/2)$，共振时可完整翻转。`],
      ),
      part('（c）共振曲线和宽度',
        [3,m`对每个固定驱动频率，正弦平方的最大值为 1，包络为 $P_{\max}(\omega)=\Omega^2/[(\omega-\omega_0)^2+\Omega^2]$，峰值出现在 $\omega=\omega_0$。`],
        [2,m`半高条件给 $|\omega-\omega_0|=|\Omega|$，故半高半宽为 $|\Omega|$，半高全宽为 $2|\Omega|$。转换为普通频率时，各角频率除以 $2\pi$。`],
      ),
      part('（d）质子数值',
        [2,m`$10000\,\mathrm G=1\,\mathrm T$，共振频率 $\nu_0=(\gamma/2\pi)B_0=4.258\times10^7\,\mathrm{Hz}$。`],
        [2,m`$0.01\,\mathrm G=10^{-6}\,\mathrm T$，半高半宽为 $42.58\,\mathrm{Hz}$，全宽为 $85.16\,\mathrm{Hz}$。这是理想驱动下从最大翻转概率定义的宽度。`],
      ),
    ],
  },
  {
    id: 'g12-t01', chapter: 'g12', topic: '爱因斯坦盒子与条件测量', difficulty: '基础', type: 'discussion',
    source: source('12.2', 390),
    prompt: m`将一个盒子用不可穿透隔板对称地分成 $B_1,B_2$，使得单个粒子在两侧的位置概率各为 $1/2$，再将两盒移开很远。测量发现粒子在 $B_1$。爱因斯坦会如何解释远处 $B_2$ 的结果？用投影测量解释时，$B_2$ 内的条件波函数是什么？`,
    hint: m`先清楚区分“得知 $B_1$ 的结果”和“只看远处一侧，无测量结果”。`,
    explanation: m`按爱因斯坦的局域实在论解释，每次实验中粒子在分开后已经实际位于其中一个盒子。开启 $B_1$ 查明这一事实。对远处 $B_2$ 得出结论，被解释为观察者获得信息，而非 $B_2$ 中发生新的动力学变化。
在理想投影模型中，测量前可写 $|\Psi\rangle=(|B_1\rangle+e^{i\varphi}|B_2\rangle)/\sqrt2$，两分支的空间支撑互不重叠。探到 $B_1$ 时，归一化条件态 $P_1|\Psi\rangle/\|P_1|\Psi\rangle\|=|B_1\rangle$，所以 $B_2$ 内的波函数为零。若在 $B_1$ 未探到，条件态则是 $|B_2\rangle$ 乘整体相位。
未获得 $B_1$ 的读数时，要对两种结果按权重平均。远处 $B_2$ 的本地探测概率仍为 $1/2$，所以这个模型中条件更新和本地可观测统计是两件不同的事。`,
  },
  {
    id: 'g12-t02', chapter: 'g12', topic: '纯态密度算符的性质与演化', difficulty: '进阶', type: 'written',
    source: source('12.4', 396),
    prompt: m`对归一化纯态定义 $\rho=|\psi\rangle\langle\psi|$。
（a）证明 $\rho^\dagger=\rho$、$\rho^2=\rho$、$\operatorname{Tr}\rho=1$，并证明 $\operatorname{Tr}(\rho A)=\langle\psi|A|\psi\rangle$。
（b）用薛定谔方程推导密度算符的演化方程。`,
    hint: m`迹可在任意正交完备基底计算。对外积的左右矢分别求导，右矢方程取伴随后符号反转。`,
    parts: [
      part('（a）投影性质和期望公式',
        [3,m`外积取伴随仍是自身，$\rho^2=|\psi\rangle\langle\psi|\psi\rangle\langle\psi|=\rho$，其中用到 $\langle\psi|\psi\rangle=1$。`],
        [3,m`在正交基 $\{|j\rangle\}$ 中，$\operatorname{Tr}\rho=\sum_j|\langle j|\psi\rangle|^2=1$。同理 $\operatorname{Tr}(\rho A)=\sum_j\langle\psi|A|j\rangle\langle j|\psi\rangle=\langle\psi|A|\psi\rangle$，中间用完备关系。`],
      ),
      part('（b）密度算符的薛定谔演化',
        [3,m`$i\hbar|\dot\psi\rangle=H|\psi\rangle$，其伴随给 $i\hbar\langle\dot\psi|=-\langle\psi|H$，其中 $H$ 为厄米算符。`],
        [3,m`对 $\rho$ 求导得 $i\hbar\dot\rho=H|\psi\rangle\langle\psi|-|\psi\rangle\langle\psi|H=[H,\rho]$。取迹验证 $\operatorname{Tr}\dot\rho=0$；若 $[H,\rho]=0$，则此态的密度算符不随时间变化。`],
      ),
    ],
  },
  {
    id: 'g12-t05', chapter: 'g12', topic: '沿负 y 方向的自旋纯态密度矩阵', difficulty: '基础', type: 'written',
    source: source('12.5', 396),
    prompt: m`电子沿 $y$ 轴自旋向下。
（a）在 $z$ 方向的本征基底中写出归一化旋量与密度矩阵。
（b）直接检验密度矩阵的厄米、单位迹和幂等性质，并求用该矩阵测得 $S_y=-\hbar/2$ 的概率。`,
    hint: m`先解 $\sigma_y|\chi\rangle=-|\chi\rangle$，再作外积。也可以利用对应的泡利投影。`,
    parts: [
      part('（a）旋量和外积',
        [2,m`$\sigma_y=\begin{pmatrix}0&-i\\i&0\end{pmatrix}$。负本征方程给第二分量为第一分量的 $-i$ 倍，因此取 $|\chi\rangle=(1,-i)^T/\sqrt2$。`],
        [3,m`右矢和共轭转置相乘得到 $\rho=\frac12\begin{pmatrix}1&i\\-i&1\end{pmatrix}=(I-\sigma_y)/2$。右上元素的正虚号来自共轭第二分量。`],
      ),
      part('（b）纯态检验和投影概率',
        [2,m`非对角元互为共轭，对角元实且和为 1。用 $\sigma_y^2=I$ 得 $\rho^2=(I-2\sigma_y+I)/4=\rho$，核实幂等性。`],
        [2,m`负 $y$ 结果的投影算符 $\Pi_-$ 正是 $\rho$，所以 $\Pr(-\hbar/2)=\operatorname{Tr}(\rho\Pi_-)=\operatorname{Tr}\rho^2=1$。这与旋量的本征值相符。`],
      ),
    ],
  },
  {
    id: 'g12-t03', chapter: 'g12', topic: '混合态的纯度和幂等性判据', difficulty: '进阶', type: 'written',
    source: source('12.6', 398),
    prompt: m`设 $\rho=\sum_a p_a|\psi_a\rangle\langle\psi_a|$，其中 $p_a\ge0$、$\sum_a p_a=1$，各 $\psi_a$ 已归一化且可不正交。
（a）证明厄米、单位迹及期望值公式。若权重不随时间变化、各分量由同一 $H$ 演化，证明 $i\hbar\dot\rho=[H,\rho]$。
（b）证明 $\operatorname{Tr}(\rho^2)\le1$，并给出取等条件。
（c）证明 $\rho^2=\rho$ 当且仅当 $\rho$ 表示纯态。`,
    hint: m`用于定义系综的向量可不正交。证明后两问时改用 $\rho$ 自己的正交本征基底。`,
    parts: [
      part('（a）加权外积及幺正演化',
        [3,m`每个投影 $P_a$ 都厄米且 $\operatorname{Tr}P_a=1$。迹线性给 $\operatorname{Tr}\rho=\sum_a p_a=1$ 与 $\operatorname{Tr}(\rho A)=\sum_a p_a\langle\psi_a|A|\psi_a\rangle$，正好是条件期望的加权平均。`],
        [3,m`各 $P_a$ 满足 $i\hbar\dot P_a=[H,P_a]$。因 $p_a$ 恒定，加权求和即 $i\hbar\dot\rho=[H,\rho]$。如果权重变化，求导还会出现 $i\hbar\sum_a\dot p_a P_a$。`],
      ),
      part('（b）纯度的上限',
        [3,m`对任意 $|\xi\rangle$，$\langle\xi|\rho|\xi\rangle=\sum_a p_a|\langle\xi|\psi_a\rangle|^2\ge0$，故本征值 $\lambda_j$ 非负且总和为 1。`],
        [3,m`$\operatorname{Tr}\rho^2=\sum_j\lambda_j^2=1-2\sum_{i<j}\lambda_i\lambda_j\le1$。取等时最多一个本征值非零，单位迹令它等于 1，故为秩一纯态投影。反过来纯态投影确实取等。`],
      ),
      part('（c）幂等判据',
        [2,m`幂等要求谱的每个分量 $\lambda_j^2=\lambda_j$，所以 $\lambda_j$ 只能为 0 或 1。单位迹使恰有一个 1，因此是纯态。`],
        [2,m`纯态 $\rho=|\psi\rangle\langle\psi|$ 满足 $\rho^2=\langle\psi|\psi\rangle\rho=\rho$，得另一方向。这个判据依赖密度算符，任何等价系综分解都给同样的结论。`],
      ),
    ],
  },
  {
    id: 'g12-t04', chapter: 'g12', topic: '两种非正交自旋准备的统计混合', difficulty: '基础', type: 'written',
    source: source('12.7', 398),
    prompt: m`电子以 $1/3$ 概率制备为 $x$ 方向自旋向上，以 $2/3$ 概率制备为 $y$ 方向自旋向下。
（a）在标准 $z$ 基底写出密度矩阵。
（b）求 $\langle S_y\rangle$，用两个制备分支的条件平均核对。`,
    hint: m`两种纯态的投影分别为 $(I+\sigma_x)/2$ 与 $(I-\sigma_y)/2$。`,
    parts: [
      part('（a）混合密度矩阵',
        [2,m`以经典概率加权投影，$\rho=\frac13(I+\sigma_x)/2+\frac23(I-\sigma_y)/2=\frac12I+\frac16\sigma_x-\frac13\sigma_y$。`],
        [3,m`在 $z$ 基底代入泡利矩阵，得到 $\rho=\begin{pmatrix}1/2&1/6+i/3\\1/6-i/3&1/2\end{pmatrix}$。复数非对角元互为共轭，迹为 1。`],
      ),
      part('（b）y 方向的平均值',
        [3,m`$S_y=\hbar\sigma_y/2$。用 $\operatorname{Tr}\sigma_i=0$ 和 $\operatorname{Tr}(\sigma_i\sigma_j)=2\delta_{ij}$，算出 $\langle S_y\rangle=(\hbar/2)(-2/3)=-\hbar/3$。`],
        [2,m`已知 $|+x\rangle$ 时，$S_y$ 的正负结果等概率，条件期望为零。已知 $|-y\rangle$ 时必得 $-\hbar/2$。按 $1/3,2/3$ 加权也得 $-\hbar/3$。`],
      ),
    ],
  },
];
