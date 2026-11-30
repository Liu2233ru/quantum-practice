const tex = String.raw;
const part = (label, ...steps) => ({label, steps: steps.map(([points, text]) => ({points, text}))});
function question(id, chapter, reference, page, topic, difficulty, prompt, hint, solution) {
  return {
    id, chapter, topic, difficulty, prompt, hint,
    source: {book: "shankar", label: "Shankar《量子力学原理》第 2 版", ref: "习题 " + reference, page},
    ...(Array.isArray(solution) ? {type: "written", parts: solution} : {type: "discussion", explanation: solution}),
  };
}

export const nextShankar = [
  question("g04-sh01", "g04", "4.2.1", 126, "自旋一的测量、简并投影与相对相位", "挑战",
    tex`在 $L_z$ 本征基中取无量纲矩阵 $L_z=\operatorname{diag}(1,0,-1)$、$L_x=\frac1{\sqrt2}\begin{pmatrix}0&1&0\\1&0&1\\0&1&0\end{pmatrix}$、$L_y=\frac1{\sqrt2}\begin{pmatrix}0&-i&0\\i&0&-i\\0&i&0\end{pmatrix}$。（1）列出 $L_z$ 的可能结果。（2）在 $L_z=1$ 态求 $\langle L_x\rangle,\langle L_x^2\rangle,\Delta L_x$。（3）求 $L_x$ 的归一本征态。（4）若处于 $L_z=-1$ 态，求测量 $L_x$ 的概率。（5）对初态 $(1/2,1/2,1/\sqrt2)^T$ 测 $L_z^2$，求读到 $1$ 的概率、投影后态和再测 $L_z$ 的概率。（6）写出产生 $L_z$ 概率 $(1/4,1/2,1/4)$ 的所有归一化纯态，并以 $P(L_x=0)$ 检验各分量相位是否有物理影响。`,
    "测量平方算符只知道两个非零读数之一的绝对值；用投影子空间处理简并结果。概率可对本征矢取内积再平方。",
    [
      part("（1–2）轴向结果及另一分量的方差",
        [2, tex`$L_z$ 已对角，其可能结果为 $+1,0,-1$。$L_z=1$ 对应 $e_+=(1,0,0)^T$。`],
        [3, tex`$L_xe_+=(0,1/\sqrt2,0)^T$ 与 $e_+$ 正交，故 $\langle L_x\rangle=0$。用厄米性有 $\langle L_x^2\rangle=\|L_xe_+\|^2=1/2$，所以 $\Delta L_x=1/\sqrt2$。`]),
      part("（3–4）对角化与测量概率",
        [3, tex`令 $L_x(a,b,c)^T=\lambda(a,b,c)^T$，首尾方程同为 $b/\sqrt2$。若 $\lambda=0$，有 $b=0,c=-a$；若 $\lambda\ne0$，则 $a=c$，代中间方程得 $\lambda^2=1$、$b=\sqrt2\lambda a$。`],
        [3, tex`归一化后 $u_\pm=(1,\pm\sqrt2,1)^T/2$、$u_0=(1,0,-1)^T/\sqrt2$。对 $e_-=(0,0,1)^T$ 与各态取内积，按 $+1,0,-1$ 的概率为 $1/4,1/2,1/4$，和为一。`]),
      part("（5）简并结果的投影",
        [3, tex`$L_z^2=\operatorname{diag}(1,0,1)$。对只辨认平方结果的理想投影测量，读到 $1$ 的投影为 $P_1=\operatorname{diag}(1,0,1)$，概率 $\|P_1\psi\|^2=1/4+1/2=3/4$。`],
        [3, tex`将 $P_1\psi=(1/2,0,1/\sqrt2)^T$ 除以 $\sqrt{3/4}$ 得 $(1/\sqrt3,0,\sqrt{2/3})^T$。立即测 $L_z$ 得 $+1,-1$ 的条件概率分别为 $1/3,2/3$；保持第一、三分量间的相干。`]),
      part("（6）相位自由度与跨基干涉",
        [3, tex`给定三个模平方，最一般态是 $(e^{i\delta_1}/2,e^{i\delta_2}/\sqrt2,e^{i\delta_3}/2)^T$。同时改变三个相位只乘整体相位。`],
        [3, tex`投影到 $u_0$ 的振幅为 $(e^{i\delta_1}-e^{i\delta_3})/(2\sqrt2)$，所以 $P(L_x=0)=[1-\cos(\delta_1-\delta_3)]/4$。相位差为 $0$ 或 $\pi$ 时分别得 $0$ 或 $1/2$，证明各分量相对相位可观测。`]),
    ]),
  question("g03-sh01", "g03", "4.2.2", 136, "实波函数、动量反演与整体相位", "基础",
    tex`设归一化位置波函数 $u(x)$ 为实，且动量期望存在。证明正负相反的动量等概率，并由此推出 $\langle P\rangle=0$。结论对 $\psi(x)=c\,u(x)$（$c$ 为非零复常数）是否仍成立？`,
    "利用 Fourier 变换的共轭性质。计算概率之前要使用归一化的态。",
    tex`用约定 $\widetilde u(p)=(2\pi\hbar)^{-1/2}\int e^{-ipx/\hbar}u(x)dx$。因 $u$ 为实，取复共轭只把指数的符号反过来，所以 $\widetilde u(p)^*=\widetilde u(-p)$。因此动量密度 $|\widetilde u(p)|^2$ 为偶函数。任意区间和其反射区间等概率，尤其正负动量两侧概率相等。
当一阶矩存在时，$p|\widetilde u(p)|^2$ 为可积奇函数，其全轴积分为零。若只知道形式上的奇性而一阶矩不收敛，则不能称期望为零。
$\widetilde\psi=c\widetilde u$；归一化时密度中的 $|c|^2$ 约掉，恢复原分布。对归一化 $u$ 也可直接写 $\psi/\|\psi\|=(c/|c|)u$，这是纯整体相位。位置依赖的相位一般不会有这个结论。`),
  question("g03-sh02", "g03", "4.2.3", 136, "给波函数乘线性相位后的平均动量", "基础",
    tex`若归一化 $\psi(x)$ 有平均动量 $\langle P\rangle_\psi$，证明 $\chi(x)=e^{ip_0x/\hbar}\psi(x)$ 的平均动量为 $\langle P\rangle_\psi+p_0$，其中 $p_0$ 为实数。`,
    "用乘积求导法则，或直接计算动量表象。",
    tex`在位置表象 $P=-i\hbar\partial_x$。用乘积法则得 $P\chi=e^{ip_0x/\hbar}(p_0\psi+P\psi)$。在期望积分中乘 $\chi^*$ 后相位抵消，因此 $\langle P\rangle_\chi=p_0\int|\psi|^2dx+\langle P\rangle_\psi=p_0+\langle P\rangle_\psi$。
也可直接看全分布：$\widetilde\chi(p)=\widetilde\psi(p-p_0)$，因此密度整体向右平移 $p_0$。把积分变量换成 $p-p_0$ 可再次得到平均值的平移，同时验证动量方差不变。位置密度完全相同，因为乘上的因子逐点模为一。`),
  question("g01-sh01", "g01", "9.4.1", 233, "第一激发谐振子态的倒平方位置矩", "进阶",
    tex`对一维简谐振子的第一激发态 $|n=1\rangle$，比较 $\langle X^{-2}\rangle$、$1/\langle X^2\rangle$ 和 $m\omega/\hbar$。书中的三者近似符号表示数量级。`,
    "第一激发态在原点有节点。倒平方因子的表观奇性是否还能出现在概率积分中？",
    [
      part("（a）归一化密度和倒平方矩",
        [2, tex`设 $\alpha=m\omega/\hbar$。密度可写成 $N x^2e^{-\alpha x^2}$，由 $\int_{\mathbb R}x^2 e^{-\alpha x^2}dx=\sqrt\pi/(2\alpha^{3/2})$ 得 $N=2\alpha^{3/2}/\sqrt\pi$。`],
        [2, tex`对 $x\ne0$，用倒平方消去密度中的 $x^2$。剩余高斯在零点可积，所以 $\langle X^{-2}\rangle=N\sqrt{\pi/\alpha}=2\alpha$。态的节点使该期望有限。`]),
      part("（b）普通二阶矩和量级比较",
        [2, tex`对高斯积分求导两次得 $\int_{\mathbb R}x^4e^{-\alpha x^2}dx=3\sqrt\pi/(4\alpha^{5/2})$。乘 $N$ 得 $\langle X^2\rangle=3/(2\alpha)$。`],
        [2, tex`故 $1/\langle X^2\rangle=2\alpha/3$，与 $\langle X^{-2}\rangle=2\alpha$ 相差因子 $3$，二者都与 $\alpha=m\omega/\hbar$ 同量级。`]),
    ]),
  question("g04-sh02", "g04", "9.4.2", 233, "氢原子基态的径向矩与直角坐标不确定度", "进阶",
    tex`给定球对称波函数 $\psi=(\pi a_0^3)^{-1/2}e^{-r/a_0}$，$a_0=\hbar^2/(me^2)$，其中势能写成 $-e^2/r$。验证归一化，求 $(\Delta X)^2$、$\langle 1/r\rangle$ 和 $1/\langle r\rangle$，说明它们与 $a_0$ 的关系。`,
    "要在球坐标体元中保留 r²。球对称性使三个方向的二阶矩相等。",
    [
      part("（a）径向测度和归一化",
        [2, tex`对角度积分后，径向概率密度为 $4r^2 e^{-2r/a_0}/a_0^3$。不能将 $|\psi(r)|^2$ 本身当作径向密度。`],
        [2, tex`记 $c=2/a_0$，用 $\int_0^\infty r^n e^{-cr}dr=n!/c^{n+1}$，$n=2$ 时得 $4(2/c^3)/a_0^3=1$。`]),
      part("（b）位置方差",
        [2, tex`以 $n=4$ 算 $\langle r^2\rangle=(4/a_0^3)(24/c^5)=3a_0^2$。`],
        [2, tex`球对称性给 $\langle X^2\rangle=\langle Y^2\rangle=\langle Z^2\rangle$，且反射对称给 $\langle X\rangle=0$。所以 $(\Delta X)^2=\langle r^2\rangle/3=a_0^2$，$\Delta X=a_0$。`]),
      part("（c）倒数期望与期望的倒数",
        [2, tex`$\langle1/r\rangle=(4/a_0^3)(1/c^2)=1/a_0$，而 $\langle r\rangle=(4/a_0^3)(6/c^4)=3a_0/2$。`],
        [1, tex`所以 $1/\langle r\rangle=2/(3a_0)$，两者同量级 $a_0^{-1}=me^2/\hbar^2$；前者大，是因为近核部分有更高权重。`]),
    ]),
  question("g04-sh03", "g04", "9.4.3", 233, "把氢原子粗略看作一维系统时的基态估计", "进阶",
    tex`将 $H=P^2/(2m)-e^2/(R^2)^{1/2}$ 粗看成单自由度系统，假设 $\Delta P\Delta R\ge\hbar/2$。由这种近似估计基态能量，并指出与三维氢基态精确值的差别。`,
    "令 R 的典型尺度为 r，饱和题设的不确定度下界，再极小化动能与势能的和。",
    [
      part("（a）构建能量估计",
        [2, tex`令 $\langle P\rangle\approx 0$、$\Delta R\sim r$，并用 $\Delta P\sim\hbar/(2r)$。相应典型动能约为 $\hbar^2/(8mr^2)$。`],
        [2, tex`再以典型半径估计库仑能 $-e^2/r$，得到 $E_{\rm est}(r)=\hbar^2/(8mr^2)-e^2/r$。这些替换是量级估计，并没有构造试探波函数。`]),
      part("（b）极小化与结果比较",
        [3, tex`求导得 $E'_{\rm est}(r)=-\hbar^2/(4mr^3)+e^2/r^2$，故极小值在 $r_*=\hbar^2/(4me^2)=a_0/4$。在这一点动能项恰为 $e^2/(2r_*)$，于是 $E_*=-e^2/(2r_*)=-2me^4/\hbar^2$。`],
        [2, tex`精确三维结果为 $-me^4/(2\hbar^2)$，本估计的束缚能大了四倍。它只能提供能标，因为三维径向量与动量大小不是题设的一对一维共轭变量，也未准确计算 $\langle1/R\rangle$。`]),
    ]),
  question("g03-sh03", "g03", "9.4.4", 234, "位置与动能的不确定度下界为何依赖状态", "进阶",
    tex`对 $T=P^2/(2m)$，用一般不确定度关系给出 $\Delta T\Delta X$ 的下界，并讨论为何它不如位置与动量的关系常用。`,
    "用乘积对易恒等式展开 [P²,X]。比较对易子的期望是否为固定常数。",
    tex`$[P^2,X]=P[P,X]+[P,X]P=-2i\hbar P$，故 $[T,X]=-i\hbar P/m$。Robertson 不等式给
$$\Delta T\,\Delta X\ge\frac12|\langle[T,X]\rangle|=\frac{\hbar}{2m}|\langle P\rangle|.$$
这里左边的 $\Delta T$ 是动能读数的标准差，若四阶动量矩有限，它是 $\sqrt{\langle P^4\rangle-\langle P^2\rangle^2}/(2m)$。
下界取决于状态的平均动量。许多静止或反射对称的波包有 $\langle P\rangle=0$，此时这个不等式只给零下界，并不意味着两个标准差实际为零。与之相比，$[X,P]=i\hbar I$ 使 $\Delta X\Delta P$ 对所有合适状态都有同一个正下界 $\hbar/2$。`),
];
