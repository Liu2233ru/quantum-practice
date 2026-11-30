const tex = String.raw;
const bookLabels = {
  shankar: "Shankar《量子力学原理》第 2 版",
  cohen1: "Cohen-Tannoudji 等《量子力学》第一卷",
  cohen2: "Cohen-Tannoudji 等《量子力学》第二卷",
};
const source = (book, ref, page) => ({book, label: bookLabels[book], ref, page});
const part = (label, ...steps) => ({label, steps: steps.map(([points, text]) => ({points, text}))});

export const nextExtra = [
  {
    id: "e01-u01", chapter: "e01", topic: "厄米矩阵的几何级数", difficulty: "基础", type: "written",
    source: source("shankar", "习题 1.9.1", 56),
    prompt: tex`设 $\Omega$ 为有限维厄米矩阵。通过选择本征基，求几何级数 $\sum_{n=0}^{\infty}\Omega^n$ 收敛的充要条件，并说明何时其和为 $(I-\Omega)^{-1}$。`,
    hint: tex`在本征向量 $|r\rangle$ 上，$\Omega^n$ 的作用是乘上一个标量的 $n$ 次方。`,
    parts: [
      part("（a）判断级数收敛",
        [2, tex`设 $\Omega=\sum_r\lambda_r|r\rangle\langle r|$，则 $\sum_{n=0}^N\Omega^n$ 在各本征方向上的系数为 $\sum_{n=0}^N\lambda_r^n$。有限维下，所有这些系数收敛等价于算符范数收敛。`],
        [2, tex`若某个 $|\lambda_r|\ge 1$，则第 $n$ 项在该方向上不趋零，级数发散。若全部 $|\lambda_r|<1$，所有标量几何级数收敛。`]),
      part("（b）求和并区别可逆性",
        [2, tex`逐项求和得 $\sum_r(1-\lambda_r)^{-1}|r\rangle\langle r|$。与 $I-\Omega$ 相乘得到 $I$，所以级数的和正是 $(I-\Omega)^{-1}$。`],
        [2, tex`仅有 $I-\Omega$ 可逆还不够。例如 $\Omega=2I$ 时，逆矩阵 $-I$ 存在，但 $\Omega^n=2^nI$ 使几何级数发散。`]),
    ],
  },
  {
    id: "e01-u02", chapter: "e01", topic: "矩阵指数的行列式", difficulty: "基础", type: "discussion",
    source: source("shankar", "习题 1.9.3", 57),
    prompt: tex`设 $H$ 是有限维厄米矩阵，$U=e^{iH}$。从 $H$ 的本征值出发，证明 $\det U=e^{i\operatorname{Tr}H}$。`,
    hint: tex`行列式取各本征值的乘积，迹取各本征值的和。`,
    explanation: tex`选取 $H$ 的正交归一本征基，设其实本征值为 $h_1,\ldots,h_n$。指数的幂级数逐项作用到该基上，得到 $U|j\rangle=e^{ih_j}|j\rangle$。因此
$$\det U=\prod_{j=1}^{n}e^{ih_j}
=e^{i\sum_j h_j}=e^{i\operatorname{Tr}H}.$$
迹与行列式都在相似变换下不变，因而本征基中的结果适用于任意基。还可检查 $|\det U|=1$，这与 $U$ 的幺正性一致。`,
  },
  {
    id: "e01-u03", chapter: "e01", topic: "三角初始形状的弦振动展开", difficulty: "进阶", type: "written",
    source: source("shankar", "习题 1.10.4", 73),
    prompt: tex`长度 $L$、端点固定的弦，波速为 $v$。把中点拉到高度 $h$ 后从静止释放，初始位移为 $f(x)=2hx/L$（$0\le x\le L/2$）和 $f(x)=2h(L-x)/L$（$L/2\le x\le L$）。求位移 $\psi(x,t)$ 的正弦级数，说明哪些正常模式不被激发。`,
    hint: tex`先由初始速度决定各模式的时间函数。求正弦系数时分两段积分，也可用 $f'$ 在中点的跳量。`,
    parts: [
      part("（a）写出边值问题的模式",
        [2, tex`两端固定允许 $\sin k_nx$，$k_n=n\pi/L$。代入 $\partial_t^2\psi=v^2\partial_x^2\psi$，每个时间因子以 $\omega_n=vk_n$ 振荡。`],
        [2, tex`初始速度为零，时间因子只保留 $\cos\omega_nt$。初始位移按正交性给系数 $b_n=(2/L)\int_0^L f(x)\sin k_nx\,dx$。`]),
      part("（b）计算展开系数与总解",
        [3, tex`斜率在中点从 $2h/L$ 降到 $-2h/L$，故区间内的弱导数 $f''=-(4h/L)\delta(x-L/2)$。两次分部积分时端点的 $f$ 和正弦都为零，因此 $-k_n^2\int_0^L f\sin k_n x\,dx=-(4h/L)\sin(n\pi/2)$。`],
        [3, tex`所以 $b_n=8h\sin(n\pi/2)/(\pi^2n^2)$，总解是 $\psi(x,t)=\sum_{n=1}^\infty b_n\sin(n\pi x/L)\cos(\omega_n t)$。偶数 $n$ 无贡献，符合初始形状关于中点的反射对称性。`]),
    ],
  },
  {
    id: "e01-u04", chapter: "e01", topic: "能量基的矩阵单位与迹", difficulty: "进阶", type: "written",
    source: source("cohen1", "补充材料 HⅡ · 练习 1", 206),
    prompt: tex`设 $H|n\rangle=E_n|n\rangle$，能量本征矢组成离散正交归一基。记 $U(m,n)=|m\rangle\langle n|$。求其伴随、与 $H$ 的对易子、乘积 $U(m,n)U^\dagger(p,q)$ 及迹。最后说明任意矩阵 $A$ 如何用这些算符展开，并把 $A_{pq}$ 写成迹。可在有限维下处理。`,
    hint: tex`外积的乘法中，最内侧的 bra 和 ket 给出克罗内克符号。`,
    parts: [
      part("（a）伴随、对易子与乘法",
        [2, tex`取伴随交换 ket 与 bra，故 $U^\dagger(m,n)=U(n,m)$。左乘 $H$ 给 $E_mU$，右乘给 $E_nU$，所以 $[H,U(m,n)]=(E_m-E_n)U(m,n)$。`],
        [2, tex`$U(m,n)U^\dagger(p,q)=|m\rangle\langle n|q\rangle\langle p|=\delta_{nq}U(m,p)$。对正常矩阵单位核对 $U(n,n)$，其乘方恢复自身。`]),
      part("（b）迹与任意矩阵的展开",
        [2, tex`$\operatorname{Tr}U(m,n)=\sum_r\langle r|m\rangle\langle n|r\rangle=\delta_{mn}$。在 $A$ 两侧插入单位分解得 $A=\sum_{m,n}A_{mn}|m\rangle\langle n|$。`],
        [3, tex`因为 $U^\dagger(p,q)=|q\rangle\langle p|$，$\operatorname{Tr}[AU^\dagger(p,q)]=\sum_r\langle r|A|q\rangle\langle p|r\rangle=\langle p|A|q\rangle=A_{pq}$。`]),
    ],
  },
  {
    id: "e01-u05", chapter: "e01", topic: "三种厄米矩阵的谱投影", difficulty: "挑战", type: "written",
    source: source("cohen1", "补充材料 HⅡ · 练习 2", 206),
    prompt: tex`对下列矩阵分别判定厄米性，求本征值、归一化本征矢和相应投影矩阵，再验证谱投影的正交性与完备性。
$$\sigma_y=\begin{pmatrix}0&-i\\i&0\end{pmatrix},\qquad
M=\begin{pmatrix}2&i\sqrt2\\-i\sqrt2&3\end{pmatrix},\qquad
L_y=\frac{\hbar}{2i}\begin{pmatrix}0&\sqrt2&0\\-\sqrt2&0&\sqrt2\\0&-\sqrt2&0\end{pmatrix}.$$`,
    hint: tex`投影可用归一化本征矢的外积，也可用在所需本征值为一、其余本征值为零的插值多项式。`,
    parts: [
      part("（a）对角化泡利矩阵",
        [2, tex`$\sigma_y^\dagger=\sigma_y$ 且 $\sigma_y^2=I$，迹为零，谱为 $\pm1$。归一矢量为 $v_\pm=(1,\pm i)^T/\sqrt2$。`],
        [2, tex`投影矩阵为 $P_\pm=(I\pm\sigma_y)/2=\tfrac12\begin{pmatrix}1&\mp i\\\pm i&1\end{pmatrix}$。用平方恒等式直接得 $P_+P_-=0$、$P_++P_-=I$。`]),
      part("（b）对角化非平凡二维矩阵",
        [3, tex`$M^\dagger=M$。特征多项式为 $(2-\lambda)(3-\lambda)-2=(\lambda-1)(\lambda-4)$。解 $(M-\lambda I)v=0$ 得 $v_1=(\sqrt2,i)^T/\sqrt3$ 与 $v_4=(i,\sqrt2)^T/\sqrt3$。`],
        [3, tex`外积给 $P_1=\tfrac13\begin{pmatrix}2&-i\sqrt2\\i\sqrt2&1\end{pmatrix}$ 和 $P_4=\tfrac13\begin{pmatrix}1&i\sqrt2\\-i\sqrt2&2\end{pmatrix}$。二者加起来是 $I$，且因 $v_1^\dagger v_4=0$，交叉乘积为零。`]),
      part("（c）求三维自旋矩阵的谱投影",
        [3, tex`令 $K=L_y/\hbar$。其零空间由 $v_0=(1,0,1)^T/\sqrt2$ 张成，直接作用验证 $v_\pm=(\mp i/2,\,1/\sqrt2,\,\pm i/2)^T$ 的本征值为 $\pm1$。这三个向量正交归一，$K$ 也由矩阵元满足 $K^\dagger=K$。`],
        [3, tex`用矩阵多项式写出投影 $P_0=I-K^2,\ P_\pm=(K^2\pm K)/2$，其中 $K^2=\begin{pmatrix}1/2&0&-1/2\\0&1&0\\-1/2&0&1/2\end{pmatrix}$。这些多项式分别在所选本征值取一、其余取零，故 $P_jP_k=\delta_{jk}P_j$ 且 $\sum_jP_j=I$。`]),
    ],
  },
  {
    id: "e01-u06", chapter: "e01", topic: "归一化与秩一投影矩阵", difficulty: "基础", type: "written",
    source: source("cohen1", "补充材料 HⅡ · 练习 3", 207),
    prompt: tex`在正交归一基 $|u_1\rangle,|u_2\rangle,|u_3\rangle$ 中，两向量分量为 $\psi_0=(1/\sqrt2,i/2,1/2)^T$、$\psi_1=(1,0,i)^T/\sqrt3$。判定它们是否归一，写出分别到这两条直线的正投影矩阵，并检查其厄米性。`,
    hint: tex`对未归一的向量，投影要除以它的范数平方。`,
    parts: [
      part("（a）核对两个范数",
        [2, tex`$\|\psi_0\|^2=1/2+1/4+1/4=1$，因此原来的 $\psi_0$ 已归一。`],
        [2, tex`$\|\psi_1\|^2=2/3$，故投影所需的归一代表元是 $\widehat\psi_1=(1,0,i)^T/\sqrt2$。`]),
      part("（b）构造并检验矩阵",
        [3, tex`取外积，$P_0=\begin{pmatrix}1/2&-i/(2\sqrt2)&1/(2\sqrt2)\\i/(2\sqrt2)&1/4&i/4\\1/(2\sqrt2)&-i/4&1/4\end{pmatrix}$，$P_1=\tfrac12\begin{pmatrix}1&0&-i\\0&0&0\\i&0&1\end{pmatrix}$。`],
        [2, tex`矩阵对角元实、对称位置互为复共轭，故均厄米。由 $|v\rangle\langle v|v\rangle\langle v|=|v\rangle\langle v|$ 对单位向量成立，也检验了幂等性。`]),
    ],
  },
  {
    id: "e01-u07", chapter: "e01", topic: "秩一算符何时是投影", difficulty: "挑战", type: "written",
    source: source("cohen1", "补充材料 HⅡ · 练习 4", 207),
    prompt: tex`令 $K=|\phi\rangle\langle\psi|$，其中两向量均非零。求 $K$ 为厄米算符的条件，计算 $K^2$ 并比较幂等投影与正投影的条件。最后构造 $K=\lambda P_1P_2$，允许 $P_1,P_2$ 为幂等投影，并说明若要求二者都为正投影，会遇到什么额外条件。`,
    hint: tex`比较 $K$ 和 $K^\dagger$ 的值域。两个自然的秩一正投影相乘时会出现重叠 $\langle\phi|\psi\rangle$。`,
    parts: [
      part("（a）求厄米和投影的条件",
        [3, tex`$K^\dagger=|\psi\rangle\langle\phi|$。若二者相等，其一维值域相同，所以 $\psi=c\phi$。此时 $K=c^*|\phi\rangle\langle\phi|$，厄米当且仅当 $c$ 是实数。`],
        [3, tex`$K^2=\langle\psi|\phi\rangle K$，故幂等当且仅当 $\langle\psi|\phi\rangle=1$。再施加厄米性得到 $c=1/\|\phi\|^2$，也就是投影到 $\phi$ 张成直线的正投影。`]),
      part("（b）构造投影乘积",
        [3, tex`若 $\langle\phi|\psi\rangle\ne0$，取 $P_1=|\phi\rangle\langle\phi|/\|\phi\|^2$、$P_2=|\psi\rangle\langle\psi|/\|\psi\|^2$。则 $P_1P_2=\langle\phi|\psi\rangle K/(\|\phi\|^2\|\psi\|^2)$，直接求得 $\lambda$。`],
        [3, tex`若 $\phi\perp\psi$，保留 $P_1$，另取 $|b\rangle=|\phi\rangle+|\psi\rangle/\|\psi\|^2$、$P_2=|b\rangle\langle\psi|$。$\langle\psi|b\rangle=1$ 使 $P_2$ 幂等，$P_1|b\rangle=|\phi\rangle$ 使 $P_1P_2=K$。`],
        [3, tex`若要求两个都是正投影，$K=\lambda P_1P_2$ 会迫使 $P_1\phi=\phi$、$P_2\psi=\psi$，这是分别比较 $K$、$K^\dagger$ 的值域得到的。于是 $\langle\phi|P_1P_2|\psi\rangle=\langle\phi|\psi\rangle=0$，而 $\langle\phi|K|\psi\rangle=\|\phi\|^2\|\psi\|^2\ne0$，正交情形下矛盾。`]),
    ],
  },
  {
    id: "e01-u08", chapter: "e01", topic: "两个正投影的乘积与公共子空间", difficulty: "进阶", type: "written",
    source: source("cohen1", "补充材料 HⅡ · 练习 5", 207),
    prompt: tex`设 $P_1,P_2$ 分别是到子空间 $\mathcal H_1,\mathcal H_2$ 的正投影。证明 $P_1P_2$ 仍为正投影的充要条件是二者对易，并找出它投影到的子空间。`,
    hint: tex`先取 $P_1P_2$ 的伴随。判断值域时，分别证明相互包含。`,
    parts: [
      part("（a）判定乘积的正投影性质",
        [2, tex`若 $P_1P_2$ 是正投影，它必须自伴随。而 $(P_1P_2)^\dagger=P_2P_1$，故 $P_1P_2=P_2P_1$。`],
        [2, tex`反之，若二者对易，乘积自伴随，且 $(P_1P_2)^2=P_1^2P_2^2=P_1P_2$，所以是正投影。`]),
      part("（b）找出值域",
        [2, tex`若 $x=P_1P_2y$，则 $P_1x=x$。利用对易性也有 $P_2x=x$。所以 $x\in\mathcal H_1\cap\mathcal H_2$。`],
        [2, tex`反过来，交集中的每个 $x$ 均满足 $P_1x=P_2x=x$，从而 $P_1P_2x=x$。因此乘积就是到 $\mathcal H_1\cap\mathcal H_2$ 的正投影。`]),
    ],
  },
  {
    id: "e01-u09", chapter: "e01", topic: "泡利矩阵指数的奇偶幂", difficulty: "基础", type: "discussion",
    source: source("cohen1", "补充材料 HⅡ · 练习 6", 207),
    prompt: tex`设 $\sigma_x=\begin{pmatrix}0&1\\1&0\end{pmatrix}$。证明对于实数 $\alpha$，$e^{i\alpha\sigma_x}=I\cos\alpha+i\sigma_x\sin\alpha$。`,
    hint: tex`从 $\sigma_x^2=I$ 出发，把指数的幂级数按奇偶拆开。`,
    explanation: tex`矩阵相乘给出 $\sigma_x^2=I$，所以 $\sigma_x^{2n}=I$、$\sigma_x^{2n+1}=\sigma_x$。展开绝对收敛的指数级数并分别求和，
$$e^{i\alpha\sigma_x}
=I\sum_{n=0}^{\infty}\frac{(-1)^n\alpha^{2n}}{(2n)!}
+i\sigma_x\sum_{n=0}^{\infty}\frac{(-1)^n\alpha^{2n+1}}{(2n+1)!}
=I\cos\alpha+i\sigma_x\sin\alpha.$$
在 $\sigma_x$ 的两个本征方向，这个式子给 $e^{\pm i\alpha}$。相位的模均为一，检验了指数算符的幺正性。`,
  },
  {
    id: "e01-u10", chapter: "e01", topic: "不同泡利轴的指数乘法", difficulty: "进阶", type: "written",
    source: source("cohen1", "补充材料 HⅡ · 练习 7", 207),
    prompt: tex`设实数 $\lambda,\mu$ 满足 $\lambda^2+\mu^2=1$，$\sigma_{\mathbf u}=\lambda\sigma_x+\mu\sigma_y$。推广 $e^{i\alpha\sigma_x}$ 的公式到 $\sigma_y$ 和 $\sigma_{\mathbf u}$。给出 $e^{2i\sigma_x}$、$(e^{i\sigma_x})^2$、$e^{i(\sigma_x+\sigma_y)}$ 的显式矩阵，并判断最后一项是否等于 $e^{i\sigma_x}e^{i\sigma_y}$。`,
    hint: tex`利用 $\{\sigma_x,\sigma_y\}=0$。两轴指数的乘积会出现 $\sigma_x\sigma_y=i\sigma_z$。`,
    parts: [
      part("（a）推广单轴公式",
        [2, tex`$\sigma_y^2=I$，故奇偶幂展开给 $e^{i\alpha\sigma_y}=I\cos\alpha+i\sigma_y\sin\alpha$。`],
        [2, tex`$\sigma_{\mathbf u}^2=(\lambda^2+\mu^2)I+\lambda\mu\{\sigma_x,\sigma_y\}=I$，于是同样有 $e^{i\alpha\sigma_{\mathbf u}}=\cos\alpha\,I+i\sin\alpha\,\sigma_{\mathbf u}$。`]),
      part("（b）比较矩阵指数",
        [3, tex`$e^{2i\sigma_x}=\begin{pmatrix}\cos2&i\sin2\\i\sin2&\cos2\end{pmatrix}$。直接平方 $\cos1\,I+i\sin1\,\sigma_x$ 并用倍角式也得到此矩阵，故与 $(e^{i\sigma_x})^2$ 相等。`],
        [3, tex`因 $(\sigma_x+\sigma_y)/\sqrt2$ 平方为 $I$，令 $C=\cos\sqrt2,\ S=\sin\sqrt2/\sqrt2$，则 $e^{i(\sigma_x+\sigma_y)}=\begin{pmatrix}C&(1+i)S\\(-1+i)S&C\end{pmatrix}$。`],
        [3, tex`直接相乘 $e^{i\sigma_x}e^{i\sigma_y}=\cos^2 1\,I+i\cos1\sin1(\sigma_x+\sigma_y)-i\sin^2 1\,\sigma_z$，有非零的 $\sigma_z$ 系数。指数和的矩阵两对角元相同，故两者不等。`]),
    ],
  },
  {
    id: "e01-u11", chapter: "e01", topic: "位置矩阵元的能量加权求和", difficulty: "进阶", type: "written",
    source: source("cohen1", "补充材料 HⅡ · 练习 8", 208),
    prompt: tex`$H=P^2/(2m)+V(X)$ 有完备离散正交归一本征态 $|n\rangle$ 及能量 $E_n$，且 $[X,P]=i\hbar$。假定以下矩阵元均存在。（a）将 $P_{nn'}$ 用 $X_{nn'}$ 和能差表示。（b）由完备性求 $\sum_{n'}(E_n-E_{n'})^2|X_{nn'}|^2$ 与 $\langle n|P^2|n\rangle$ 的关系。`,
    hint: tex`$X$ 与 $V(X)$ 对易。两个 $P$ 中间插入完整的能量本征基。`,
    parts: [
      part("（a）求矩阵元的比例系数",
        [2, tex`利用乘积对易法则，$[X,H]=([X,P]P+P[X,P])/(2m)=i\hbar P/m$。`],
        [3, tex`在 $\langle n|$ 与 $|n'\rangle$ 之间取矩阵元，得到 $(E_{n'}-E_n)X_{nn'}=i\hbar P_{nn'}/m$，所以 $P_{nn'}=i(m/\hbar)(E_n-E_{n'})X_{nn'}$。`]),
      part("（b）对中间态求和",
        [2, tex`由 $P$ 厄米、能量基完备，$\langle n|P^2|n\rangle=\sum_{n'}P_{nn'}P_{n'n}=\sum_{n'}|P_{nn'}|^2$。`],
        [3, tex`代入上小问，得到 $\sum_{n'}(E_n-E_{n'})^2|X_{nn'}|^2=(\hbar^2/m^2)\langle n|P^2|n\rangle$。能量简并的中间项自动为零。`]),
    ],
  },
  {
    id: "e01-u12", chapter: "e01", topic: "从对易子推出一维量子维里定理", difficulty: "进阶", type: "written",
    source: source("cohen1", "补充材料 HⅡ · 练习 9", 208),
    prompt: tex`$|n\rangle$ 是 $H$ 的能量本征态，假定涉及的算符乘积矩阵元有定义。证明 $\langle n|[A,H]|n\rangle=0$。当 $H=P^2/(2m)+V(X)$ 时，求 $[H,P]$、$[H,X]$、$[H,XP]$，推出 $\langle P\rangle=0$ 与动能均值 $T_n$ 的维里关系。若 $V(X)=V_0 X^k$，其中 $V_0>0$、$k$ 为正偶数，进一步联系 $T_n$ 与势能均值。`,
    hint: tex`在位置表象计算 $[V,P]$。再用 $[H,XP]=[H,X]P+X[H,P]$。`,
    parts: [
      part("（a）本征态上的对易子期望",
        [2, tex`$H|n\rangle=E_n|n\rangle$，由自伴随性也有 $\langle n|H=E_n\langle n|$。`],
        [2, tex`两项分别为 $\langle n|AH|n\rangle=E_n\langle A\rangle_n$ 和 $\langle n|HA|n\rangle=E_n\langle A\rangle_n$，故相减为零。`]),
      part("（b）计算三个对易子",
        [3, tex`利用 $P=-i\hbar\partial_x$ 的乘积求导，$[V(X),P]=i\hbar V'(X)$，故 $[H,P]=i\hbar V'(X)$。另由 $[P^2,X]=-2i\hbar P$，得 $[H,X]=-i\hbar P/m$。`],
        [3, tex`因此 $[H,XP]=[H,X]P+X[H,P]=i\hbar(XV'(X)-P^2/m)$。$X$ 与 $V'$ 均为位置的函数，可以交换。`]),
      part("（c）取期望并应用到幂律势",
        [2, tex`$[H,X]$ 的期望为零，给 $\langle P\rangle_n=0$。$[H,XP]$ 的期望为零，给 $2T_n=\langle XV'(X)\rangle_n$，其中 $T_n=\langle P^2/(2m)\rangle_n$。`],
        [2, tex`若 $V=V_0 X^k$，则 $XV'=kV$，所以 $T_n=(k/2)\langle V\rangle_n$。$k=2$ 时恢复谐振子的两项能量均分。`]),
    ],
  },
  {
    id: "e02-u01", chapter: "e02", topic: "任意静磁场中的自旋保持概率", difficulty: "进阶", type: "written",
    source: source("cohen1", "补充材料 JⅣ · 练习 5", 480),
    prompt: tex`自旋 $1/2$ 的磁矩为 $\gamma\mathbf S$，静磁场记作 $\mathbf B$。令 $\boldsymbol\omega=-\gamma\mathbf B$，$\omega=|\boldsymbol\omega|>0$，$H=\hbar M$。（a）在 $S_z$ 基中写 $M$ 并计算 $M^2$。（b）直接求时间演化矩阵。（c）若初态为 $|+\rangle_z$，求在 $t$ 时刻仍测得 $S_z=+\hbar/2$ 的概率并说明场方向的作用。`,
    hint: tex`由泡利反对易式求 $M^2$。时间演化的指数可以按偶幂和奇幂分别求和。`,
    parts: [
      part("（a）塞曼矩阵与平方",
        [2, tex`$H=-\gamma\mathbf B\cdot\mathbf S=\hbar\boldsymbol\omega\cdot\boldsymbol\sigma/2$，即 $M=\tfrac12\begin{pmatrix}\omega_z&\omega_x-i\omega_y\\\omega_x+i\omega_y&-\omega_z\end{pmatrix}$。`],
        [2, tex`混合项由 $\{\sigma_i,\sigma_j\}=2\delta_{ij}I$ 消去，故 $M^2=(\omega_x^2+\omega_y^2+\omega_z^2)I/4=\omega^2I/4$。`]),
      part("（b）求演化算符",
        [2, tex`$H$ 不随时间变，$U=e^{-iMt}$。其偶数项为 $I\cos(\omega t/2)$，因为每两个 $M$ 可换成标量 $\omega^2/4$。`],
        [2, tex`奇数项保留一个 $M$，合起来得 $U=I\cos(\omega t/2)-(2iM/\omega)\sin(\omega t/2)$。与 $U^\dagger$ 相乘给 $I$。`]),
      part("（c）求读数概率并解释几何关系",
        [3, tex`$\langle+|U|+\rangle=\cos(\omega t/2)-i(\omega_z/\omega)\sin(\omega t/2)$。相位项与实部的交叉项为零，故
$$P_{++}=1-\frac{\omega_x^2+\omega_y^2}{\omega^2}\sin^2(\omega t/2).$$`],
        [2, tex`布洛赫向量绕 $\boldsymbol\omega$ 转动，只有垂直于场轴的分量参与旋转。纯 $z$ 向磁场使原态只积累相位，横向场则允许在半个进动周期后完全翻转。`]),
    ],
  },
  {
    id: "g11-sx01", chapter: "g11", topic: "三格点电子的迁移与偶极选择定则", difficulty: "挑战", type: "written",
    source: source("cohen1", "补充材料 JⅣ · 练习 8", 481),
    prompt: tex`三个格点 $A,B,C$ 在一条直线上，电子的正交局域态为 $|A\rangle,|B\rangle,|C\rangle$，共同能量为 $E_0$。相邻格点间有实跃迁元 $-a$，$a>0$，其余耦合为零。（a）求 $H$ 的本征值与本征矢。（b）由初态 $|A\rangle$ 演化，求电子能完全出现在哪些格点。（c）若 $D=\operatorname{diag}(-d,0,d)$，求时刻 $t$ 的测量分布。（d）对任意初态，求 $\langle D\rangle(t)$ 能含有的非零频率，并联系沿链方向的偶极光谱。`,
    hint: tex`交换 $A$ 和 $C$ 是反射对称。把两端点先组合成奇、偶态，再研究与中心的耦合。`,
    parts: [
      part("（a）按反射分块并求能谱",
        [3, tex`用 $|S\rangle=(|A\rangle+|C\rangle)/\sqrt2$、$|O\rangle=(|A\rangle-|C\rangle)/\sqrt2$。$H-E_0I$ 消去奇态 $|O\rangle$，而在 $\{|S\rangle,|B\rangle\}$ 中是 $-\sqrt2a\,\sigma_x$。`],
        [3, tex`本征态 $|O\rangle$ 对应 $E_0$，$|v_\pm\rangle=(|S\rangle\pm|B\rangle)/\sqrt2$ 对应 $E_0\mp\sqrt2a$。三个向量正交归一。`]),
      part("（b）计算局域态的时间演化",
        [3, tex`初态 $|A\rangle=(|S\rangle+|O\rangle)/\sqrt2$。设 $\omega=\sqrt2a/\hbar$，演化为 $e^{-iE_0t/\hbar}(|O\rangle+\cos\omega t|S\rangle+i\sin\omega t|B\rangle)/\sqrt2$。`],
        [3, tex`三振幅去掉整体相位分别为 $(1+\cos\omega t)/2,\ i\sin\omega t/\sqrt2,\ (\cos\omega t-1)/2$。$\omega t$ 为偶数倍 $\pi$ 时完全位于 $A$，奇数倍时完全位于 $C$。$B$ 的概率上限为 $1/2$。`]),
      part("（c）给出偶极读数分布",
        [2, tex`$D$ 的投影测量读取三个格点标签，故读数依次为 $-d,0,d$，概率为 $(1+\cos\omega t)^2/4,\ \sin^2(\omega t)/2,\ (1-\cos\omega t)^2/4$。`],
        [2, tex`三概率之和为一。由该分布还得 $\langle D\rangle=-d\cos\omega t$，起始值是 $-d$，完整迁移到 $C$ 时是 $+d$。`]),
      part("（d）找出非零偶极跃迁频率",
        [3, tex`$D|S\rangle=-d|O\rangle,\ D|O\rangle=-d|S\rangle,\ D|B\rangle=0$。偶态间的矩阵元全为零，故实际允许的只是在 $|O\rangle$ 与两个 $|v_\pm\rangle$ 之间跃迁，矩阵元均为 $-d/\sqrt2$。`],
        [3, tex`任意初态的相干项随 $e^{i(E_i-E_j)t/\hbar}$ 演化，所有允许的非零能差模均为 $\sqrt2a$。因此角频率只有 $\omega=\sqrt2a/\hbar$，普通频率为 $\sqrt2a/(2\pi\hbar)$，对应沿链偶极吸收或发射。两端能级间的 $2\omega$ 跃迁被反射奇偶性禁止。`]),
    ],
  },
  {
    id: "g06-sx01", chapter: "g06", topic: "苯环格点模型的平移本征态", difficulty: "进阶", type: "written",
    source: source("cohen1", "补充材料 JⅣ · 练习 9", 482),
    prompt: tex`六个等价格点排成正六边形。记局域态为 $|j\rangle$（$j=0,\ldots,5$，下标按模 $6$），一步旋转为 $R|j\rangle=|j+1\rangle$。求 $R$ 的本征值和一组本征基。再考虑 $H|j\rangle=E_0|j\rangle-a(|j-1\rangle+|j+1\rangle)$，$a>0$，证明 $[R,H]=0$，求本征能量和本征态，讨论电子是否局域，并联系苯的六个 $\pi$ 电子。`,
    hint: tex`$R^6=I$。试用离散傅里叶态，同时留意每个空间轨道可以容纳两种自旋。`,
    parts: [
      part("（a）构造旋转本征基",
        [2, tex`$R^6=I$ 要求本征值是六次单位根。令 $k_n=2\pi n/6$，试取 $|k_n\rangle=6^{-1/2}\sum_{j=0}^5 e^{-ik_nj}|j\rangle$，换指标得 $R|k_n\rangle=e^{ik_n}|k_n\rangle$。`],
        [2, tex`内积是 $(1/6)\sum_{j=0}^5e^{i(k_n-k_m)j}$，在 $n=m$ 时为一，否则有限几何级数为零。六个向量在六维空间构成基。`]),
      part("（b）对角化紧束缚哈密顿量",
        [2, tex`$H=E_0I-a(R+R^{-1})$ 是 $R$ 及其逆的组合，故与 $R$ 对易。作用于傅里叶态得 $E_n=E_0-2a\cos k_n$。`],
        [3, tex`依低到高为 $E_0-2a$、$E_0-a$（二重）、$E_0+a$（二重）、$E_0+2a$。每个傅里叶本征态在各格点的概率均为 $1/6$，所以这些共同本征态遍布全环。简并空间可改取不均匀的驻波，但单一格点态仍不是能量本征态。`]),
      part("（c）应用到苯环的占据",
        [2, tex`忽略电子间相互作用，六个 $\pi$ 电子以两种自旋各填充每个空间轨道。最低单态放两电子，下一对简并态各放两电子，形成闭壳层。`],
        [2, tex`各已占据傅里叶轨道都在六点平均分布，求和得每点同样的平均电子数。模型反映了六个碳原子上 $\pi$ 电子的离域。`]),
    ],
  },
  {
    id: "g04-sx01", chapter: "g04", topic: "球谐自旋子的联合测量", difficulty: "挑战", type: "written",
    source: source("cohen2", "补充材料 BⅨ · 练习 1", 85),
    prompt: tex`某粒子在 $S_z$ 基中的空间自旋分量为 $\psi_+=R(r)(Y_0^0+Y_1^0/\sqrt3)$、$\psi_-=R(r)(Y_1^1-Y_1^0)/\sqrt3$，球谐取正交归一约定。（a）给出径向函数满足的归一条件。（b）分别计算测 $S_z$、$L_z$、$S_x$ 的分布。（c）若测 $L^2$ 得到 $0$ 或 $2\hbar^2$，求对应概率及测后归一态。`,
    hint: tex`先用球谐正交性去掉不同 $(\ell,m)$ 的交叉项。测 $S_x$ 则需保留两自旋分量在同一球谐上的重叠。`,
    parts: [
      part("（a）用角向正交性归一",
        [2, tex`记 $I_R=\int_0^\infty r^2|R(r)|^2dr$。角向求积给 $\int|\psi_+|^2 d^3r=(4/3)I_R$、$\int|\psi_-|^2d^3r=(2/3)I_R$。`],
        [2, tex`两种自旋正交，总范数为 $2I_R$，所以必须 $I_R=1/2$。`]),
      part("（b）三个测量的概率分布",
        [3, tex`$S_z=\pm\hbar/2$ 的概率是 $2/3,1/3$。对 $L_z$，所有 $m=0$ 分量的总权为 $(1+1/3+1/3)I_R=5/6$，$m=1$ 的权为 $I_R/3=1/6$。故读数 $0,\hbar$ 的概率依次是 $5/6,1/6$。`],
        [4, tex`在 $S_x$ 本征基中，空间幅度是 $(\psi_+\pm\psi_-)/\sqrt2$。唯一的非零交叉来自两个 $Y_1^0$，$\langle\psi_+|\psi_-\rangle=-I_R/3=-1/6$。因此 $S_x=\pm\hbar/2$ 的概率依次为 $(1+2\operatorname{Re}\langle\psi_+|\psi_-\rangle)/2=1/3$ 与 $2/3$。`]),
      part("（c）投影到指定的轨道角动量",
        [3, tex`$\ell=0$ 只保留 $RY_0^0|+\rangle$，概率为 $I_R=1/2$，归一测后态为 $\sqrt2 RY_0^0|+\rangle$。`],
        [3, tex`$\ell=1$ 投影保留三个 $Y_1^m$ 自旋项，总概率为 $1/2$，归一态为 $\sqrt{2/3}\,R[Y_1^0|+\rangle+(Y_1^1-Y_1^0)|-\rangle]$。同一简并能值内的相对相位由投影保留。`]),
    ],
  },
  {
    id: "g04-sx02", chapter: "g04", topic: "自旋沿动量方向的螺旋度本征态", difficulty: "进阶", type: "written",
    source: source("cohen2", "补充材料 BⅨ · 练习 2", 85),
    prompt: tex`对自旋 $1/2$，令 $A=\mathbf S\cdot\mathbf P$。确定其厄米性及与各 $P_j$ 的对易关系。对固定动量 $\mathbf p$，在 $S_z$ 基中写出 $A$ 的矩阵，并求本征值、固定动量块的简并度和一个 $A,P_x,P_y,P_z$ 的共同本征组。说明同一个非零 $A$ 的本征值由哪些动量取得。`,
    hint: tex`固定动量后，$A$ 等于 $\hbar\boldsymbol\sigma\cdot\mathbf p/2$，其平方用泡利反对易式计算。`,
    parts: [
      part("（a）证明厄米性并化成动量分块",
        [2, tex`$S_i$ 与 $P_i$ 分别作用于自旋和空间因子，因此在自然共同定义域上 $S_iP_i=P_iS_i$。在动量表象，$A$ 是厄米矩阵值函数的乘法算符，自然最大定义域使其自伴随。`],
        [3, tex`$[P_i,P_j]=[S_i,P_j]=0$，故 $A$ 保持每个动量块。在 $S_z$ 基内为 $A(\mathbf p)=\tfrac\hbar2\begin{pmatrix}p_z&p_x-ip_y\\p_x+ip_y&-p_z\end{pmatrix}$。`]),
      part("（b）求谱与共同本征态",
        [3, tex`$A(\mathbf p)^2=\hbar^2p^2I/4$ 且迹为零。若 $p=|\mathbf p|>0$，谱为 $\pm\hbar p/2$，各在固定动量块中单重。若 $\mathbf p=0$，整个二维块的本征值为零。`],
        [4, tex`设 $\mathbf p$ 的极角、方位角为 $\theta,\phi$。取 $u_+=(\cos(\theta/2),e^{i\phi}\sin(\theta/2))^T$、$u_-=(-e^{-i\phi}\sin(\theta/2),\cos(\theta/2))^T$。代回矩阵可得对应正、负本征值，故 $|\mathbf p\rangle\otimes u_\pm$ 是共同广义本征态。`],
        [2, tex`给定 $A$ 的非零值 $a$，所有满足 $|\mathbf p|=2|a|/\hbar$ 的动量方向都可取得它，自旋方向由 $a$ 的符号指定。固定动量块的单重性与完整连续谱中的方向简并是两个层次。`]),
    ],
  },
  {
    id: "g04-sx03", chapter: "g04", topic: "泡利哈密顿量中的自旋磁耦合", difficulty: "挑战", type: "written",
    source: source("cohen2", "补充材料 BⅨ · 练习 3", 86),
    prompt: tex`令 $\boldsymbol\Pi=\mathbf P-q\mathbf A(\mathbf R,t)$，标势为 $U$，$\mathbf B=\nabla\times\mathbf A$。用泡利矩阵的乘法证明
$$\frac{(\boldsymbol\sigma\cdot\boldsymbol\Pi)^2}{2m}+qU
=\frac{\boldsymbol\Pi^2}{2m}+qU-\frac{q\hbar}{2m}\boldsymbol\sigma\cdot\mathbf B.$$
指出磁耦合为什么在忽略动量分量的非对易性时会丢失。`,
    hint: tex`先算 $[\Pi_i,\Pi_j]$。与反对称的 $\epsilon_{ijk}$ 收缩时，乘积 $\Pi_i\Pi_j$ 只有反对称部分留下。`,
    parts: [
      part("（a）求动力学动量的对易子",
        [3, tex`$[P_i,f(\mathbf R)]=-i\hbar\partial_i f$，可对测试波函数使用乘积法则验证。$[P_i,P_j]=0$，且 $A_i,A_j$ 作为乘法算符彼此对易。`],
        [3, tex`交叉项是 $[P_i,-qA_j]+[-qA_i,P_j]=iq\hbar(\partial_iA_j-\partial_jA_i)=iq\hbar\sum_\ell\epsilon_{ij\ell}B_\ell$。`]),
      part("（b）平方并收缩反对称项",
        [3, tex`由 $\sigma_i\sigma_j=\delta_{ij}I+i\sum_k\epsilon_{ijk}\sigma_k$，标量项是 $\Pi^2I$。自旋项为 $\tfrac i2\sum_{ijk}\epsilon_{ijk}\sigma_k[\Pi_i,\Pi_j]$。`],
        [4, tex`代入对易子并用 $\sum_{ij}\epsilon_{ijk}\epsilon_{ij\ell}=2\delta_{k\ell}$，得到自旋项 $-q\hbar\boldsymbol\sigma\cdot\mathbf B$。除以 $2m$ 再加 $qU$ 即所求。如果错误地令 $[\Pi_i,\Pi_j]=0$，反对称项会被完全删除。`]),
    ],
  },
  {
    id: "g10-sx01", chapter: "g10", topic: "磁性介面的自旋选择性反射", difficulty: "挑战", type: "written",
    source: source("cohen2", "补充材料 BⅨ · 练习 4", 86),
    prompt: tex`质量为 $m$、能量为 $E>0$ 的中子自 $x<0$ 正入射。$x<0$ 的势为零，$x>0$ 的势为 $V_0+\omega_0 S_z$，且 $0<\hbar\omega_0/2<V_0$。令 $V_\pm=V_0\pm\hbar\omega_0/2$。（a）求入射为 $S_z$ 正、负本征态时的散射定态和反射振幅。（b）若 $V_-<E<V_+$，求非偏振入射的反射束沿 $z$ 的偏振度并举出用途。（c）若入射自旋沿 $+x$，用反射振幅求反射束的自旋方向，比较 $E<V_-$、$V_-<E<V_+$、$E>V_+$。`,
    hint: tex`两个 $S_z$ 分量各经历一个不同高度的势阶。反射的模值控制两分量权重，相对相位控制横向自旋分量。`,
    parts: [
      part("（a）解两个独立的势阶通道",
        [3, tex`$[H,S_z]=0$，设 $k=\sqrt{2mE}/\hbar$，$k_\pm=\sqrt{2m(E-V_\pm)}/\hbar$ 并选择 $\operatorname{Im}k_\pm\ge0$。在各通道，左侧为 $e^{ikx}+r_\pm e^{-ikx}$，右侧为 $t_\pm e^{ik_\pm x}$。低于阈值时右侧自动衰减。`],
        [4, tex`在 $x=0$ 匹配波函数和导数，$1+r_\pm=t_\pm$、$k(1-r_\pm)=k_\pm t_\pm$。解得 $r_\pm=(k-k_\pm)/(k+k_\pm)$、$t_\pm=2k/(k+k_\pm)$。当 $k_\pm=i\kappa_\pm$，$|r_\pm|=1$。`]),
      part("（b）求反射束的偏振度",
        [3, tex`入射混合态两通道各占一半，反射后随 $R_\pm=|r_\pm|^2$ 重加权，故 $\langle\sigma_z\rangle_{\rm ref}=(R_+-R_-)/(R_++R_-)$。`],
        [4, tex`在中间区间，$R_+=1$，$k_->0$ 且 $R_-=[(k-k_-)/(k+k_-)]^2<1$。偏振度为 $2kk_-/(k^2+k_-^2)>0$，表现为反射对 $+z$ 通道的选择。可用作磁性中子偏振器或分析器。`]),
      part("（c）跟踪反射自旋的方向",
        [4, tex`入射态为 $(|+\rangle+|-\rangle)/\sqrt2$，反射后归一为 $(r_+|+\rangle+r_-|-\rangle)/\sqrt{R_++R_-}$。故三个泡利均值为
$$\frac{(2\operatorname{Re}(r_+^*r_-),\,2\operatorname{Im}(r_+^*r_-),\,R_+-R_-)}{R_++R_-}.$$`],
        [4, tex`若 $E<V_-$，两反射模都为一，只有相对相位改变，自旋保持在 $xy$ 平面。若 $V_-<E<V_+$，模与相位都可不同，通常有非零 $y$ 和正的 $z$ 分量。若 $E>V_+$，两个 $r_\pm$ 均为正实且 $r_+>r_-$，自旋转到朝 $+z$ 倾斜的 $xz$ 平面。阈值处用 $k_\pm=0$ 连续取值。`]),
    ],
  },
  {
    id: "g06-sx02", chapter: "g06", topic: "柱对称势与磁量子数成对简并", difficulty: "进阶", type: "written",
    source: source("cohen1", "补充材料 GⅦ · 练习 1", 877),
    prompt: tex`无自旋粒子质量为 $\mu$，势能只依赖柱坐标的 $\rho=\sqrt{x^2+y^2}$。$z$ 方向为全实轴。（a）在柱坐标写出 $H$，证明它与 $L_z,P_z$ 对易，并由共同本征态确定波函数形式以及 $m,k$ 的取值。（b）求径向方程。（c）令 $\Sigma_y$ 表示反射 $y\mapsto-y$，考察它与 $H,L_z$ 的关系，说明对能谱简并的影响。`,
    hint: tex`$L_z=-i\hbar\partial_\phi$，$P_z=-i\hbar\partial_z$。反射把 $\phi$ 送到 $-\phi$，而 $\rho,z$ 保持不变。`,
    parts: [
      part("（a）找出共同本征态",
        [3, tex`柱坐标中的哈密顿量是
$$H=-\frac{\hbar^2}{2\mu}
\left(\partial_\rho^2+\frac1\rho\partial_\rho+\frac1{\rho^2}\partial_\phi^2+\partial_z^2\right)+V(\rho).$$
系数与 $\phi,z$ 无关，故在自然的共同算符定义域上 $[H,L_z]=[H,P_z]=0$。`],
        [3, tex`解 $L_z\psi=m\hbar\psi$、$P_z\psi=\hbar k\psi$，得到 $\psi=f_{n,m}(\rho)e^{im\phi}e^{ikz}$。单值性要求 $m\in\mathbb Z$，全实轴的平移方向给连续 $k\in\mathbb R$。$n$ 标记允许的径向解，径向谱也可能含连续部分。`]),
      part("（b）分离径向与轴向能量",
        [2, tex`代入 $H\psi=E\psi$，$\partial_\phi^2$ 给 $-m^2$，$\partial_z^2$ 给 $-k^2$，除掉共同相位。`],
        [3, tex`整理为
$$-\frac{\hbar^2}{2\mu}\left(f''+\frac{f'}{\rho}-\frac{m^2}{\rho^2}f\right)+V(\rho)f
=\left(E-\frac{\hbar^2k^2}{2\mu}\right)f.$$
轴向能量直接加上 $\hbar^2k^2/(2\mu)$。选择径向解时仍须施加原点的正则条件及无穷远处的物理边界条件。`]),
      part("（c）由反射推出成对简并",
        [2, tex`反射等于 $(\Sigma_y\psi)(\rho,\phi,z)=\psi(\rho,-\phi,z)$。$H$ 对 $\phi$ 只含二阶导数，所以 $[H,\Sigma_y]=0$。一阶导数变号则给 $L_z\Sigma_y=-\Sigma_y L_z$。`],
        [3, tex`因此若原态有标签 $(E,m,k)$，反射态有 $(E,-m,k)$。$m\ne0$ 时二态的角向相位正交，构成至少二重的能量简并。径向方程依赖 $m^2$，直接显示同样的结果。$m=0$ 时反射并未给出另一独立态。`]),
    ],
  },
  {
    id: "g04-sx04", chapter: "g04", topic: "三维谐振子的轨道塞曼与抗磁效应", difficulty: "挑战", type: "written",
    source: source("cohen1", "补充材料 GⅦ · 练习 2", 877),
    prompt: tex`无自旋粒子质量 $\mu$、电荷 $q$，初始势为 $\mu\omega_0^2r^2/2$。加上均匀磁场 $B\hat{\mathbf z}$，使用 $\mathbf A=\tfrac12\mathbf B\times\mathbf r$，令 $\omega_L=-qB/(2\mu)$。（a）列出无场能谱和简并，说明 $H_0,L^2,L_z$ 能否同时对角化为一组完整基。（b）分离线性和二次磁场项，求完整的精确能谱及其简并判据。（c–d）讨论弱场下忽略二次项的适用范围，求第一、第二激发壳的一阶分裂与简并。（e）求随磁场变化的基态能量、磁化率、波函数和概率流，判断基态是否为 $L^2,L_z,L_x$ 的本征态。`,
    hint: tex`二次项只改动横向振子频率。用带有角动量 $\hbar m$ 的二维各向同性振子或左右圆偏振模式求能谱。`,
    parts: [
      part("（a）无场能级与共同基",
        [2, tex`三个笛卡尔模式给 $E_N=\hbar\omega_0(N+3/2)$，$N=n_x+n_y+n_z$。非负整数组合数是 $(N+1)(N+2)/2$。`],
        [2, tex`中心势下三个算符两两对易。球坐标的态以 $(n_r,\ell,m)$ 标记，$N=2n_r+\ell$，所以给定 $N$ 的 $\ell=N,N-2,\ldots$，各有 $2\ell+1$ 个 $m$。总数与笛卡尔模式相同，给出完整共同本征基。`]),
      part("（b）精确分离哈密顿量与能谱",
        [4, tex`因 $\nabla\cdot\mathbf A=0$，展开最小耦合得 $H=H_0+\omega_LL_z+\tfrac12\mu\omega_L^2\rho^2$。线性项来自 $\mathbf A\cdot\mathbf P=BL_z/2$，二次项来自 $q^2\mathbf A^2/(2\mu)$。`],
        [4, tex`横向振子的频率为 $\Omega=\sqrt{\omega_0^2+\omega_L^2}$，轴向仍为 $\omega_0$。用二维径向指标 $n_\rho\ge0$ 和 $m\in\mathbb Z$，精确谱为
$$E=\hbar\Omega(2n_\rho+|m|+1)+\hbar\omega_0(n_z+\tfrac12)+\hbar\omega_Lm.$$
各态是横向振子态与轴向态的直积。`],
        [2, tex`令 $n_\pm\ge0$ 满足 $n_++n_-=2n_\rho+|m|$、$n_+-n_-=m$，则三个模式的频率为 $\Omega+\omega_L,\Omega-\omega_L,\omega_0$。不同占据数组只有在这些频率的加权和相等时才简并，一般非零磁场解除原来的壳层简并。`]),
      part("（c–d）弱场下的一阶分裂",
        [2, tex`$\Omega=\omega_0+\omega_L^2/(2\omega_0)+O(\omega_L^4/\omega_0^3)$。固定低能态，横向曲率的修正为二阶，可求一阶分裂时略去。对于 $m=0$ 的态，线性项为零，二次项却是首个磁场修正。`],
        [2, tex`$N=1$ 时允许 $m=-1,0,1$，各一次，故三条线的能量为 $5\hbar\omega_0/2+m\hbar\omega_L$，一阶均为单重。`],
        [3, tex`$N=2$ 时 $\ell=2,0$，允许 $m=-2,-1,0,1,2$。能量为 $7\hbar\omega_0/2+m\hbar\omega_L$，其中 $m=0$ 有两态，其余单重。对这两态，横向与轴向占据不同，精确谱显示二阶还可继续分裂。`]),
      part("（e）基态收缩、磁化率与概率流",
        [3, tex`三模式均取基态，$E_g(B)=\hbar\Omega+\hbar\omega_0/2$。令 $\eta=q/(2\mu)$，磁矩为 $-\partial_B E_g=-\hbar\eta^2 B/\Omega$。微分磁化率为 $-\hbar\eta^2\omega_0^2/\Omega^3$，弱场极限 $-\hbar\eta^2/\omega_0$ 为负。`],
        [3, tex`归一基态为 $\psi_g=(\mu\Omega/\pi\hbar)^{1/2}(\mu\omega_0/\pi\hbar)^{1/4}\exp[-\mu(\Omega\rho^2+\omega_0 z^2)/(2\hbar)]$。横向长度相对无场乘 $\sqrt{\omega_0/\Omega}=[1+(\omega_L/\omega_0)^2]^{-1/4}$，即向 $z$ 轴收缩。`],
        [2, tex`$\psi_g$ 无方位角依赖，故 $L_z\psi_g=0$。非零磁场使高斯不具球对称性，且每个固定 $r>0$ 的球面平均为正，说明同时含有 $\ell=0$ 和其它角动量分量，因而不是 $L^2$ 本征态。直接得 $L_x\psi_g=-i\mu(\Omega-\omega_0)yz\,\psi_g$，也不是 $L_x$ 本征态。`],
        [2, tex`最小耦合下 $\mathbf j=(\hbar/\mu)\operatorname{Im}(\psi_g^*\nabla\psi_g)-(q/\mu)\mathbf A|\psi_g|^2$。基态波函数可取实，第一项为零，剩余 $\mathbf j=\omega_L\rho|\psi_g|^2\hat{\boldsymbol\phi}$。电流密度是 $q\mathbf j$，磁场使其沿轴周围环流。`]),
    ],
  },
  {
    id: "g10-sx02", chapter: "g10", topic: "硬球的 p 波相移与低能抑制", difficulty: "进阶", type: "written",
    source: source("cohen2", "补充材料 CⅧ · 练习 3a", 57),
    prompt: tex`半径 $R$ 的刚性球外有自由粒子，波数为 $k>0$。研究 $\ell=1$ 分波，写出约化径向函数 $u(r)$ 的外区方程与通解，把系数比与相移 $\delta_1$ 联系起来。再用硬球边界条件求 $\tan\delta_1$，并与 $s$ 波相移 $\delta_0=-kR$ 比较低能阶数。`,
    hint: tex`取 $z=kr$。用 $\sin z/z-\cos z$ 和 $\cos z/z+\sin z$ 作一组实解，到大 $r$ 时忽略 $1/z$ 项。`,
    parts: [
      part("（a）求外区的通解",
        [2, tex`$r>R$ 时势能为零，$\ell=1$ 给 $u''+(k^2-2/r^2)u=0$。换成 $z=kr$ 后，方程为 $u_{zz}+(1-2/z^2)u=0$。`],
        [3, tex`两个独立解为 $f(z)=\sin z/z-\cos z$ 和 $g(z)=\cos z/z+\sin z$，分别为 $zj_1(z)$ 与 $-zn_1(z)$。代入方程可核对，因此写 $u=C(f+a g)$。`]),
      part("（b）由系数识别相移并匹配边界",
        [2, tex`大 $r$ 时 $u/C\sim-\cos kr+a\sin kr$。和 $-\cos kr\cos\delta_1+\sin kr\sin\delta_1=\sin(kr-\pi/2+\delta_1)$ 对比，得 $a=\tan\delta_1$。`],
        [3, tex`令 $s=kR$。硬球要求 $u(R)=0$，故 $\tan\delta_1=-f(s)/g(s)=(\cos s-\sin s/s)/(\cos s/s+\sin s)$，在分母为零时按极限理解。`]),
      part("（c）比较低能分波",
        [3, tex`当 $s\ll1$，分子为 $-s^2/3+O(s^4)$，分母为 $1/s+s/2+O(s^3)$。取低能连续分支，$\delta_1=-s^3/3+O(s^5)$，而 $\delta_0=-s$。`],
        [2, tex`分波积分截面与 $(2\ell+1)\sin^2\delta_\ell$ 成正比，故 $\sigma_1/\sigma_0\sim 3(s^3/3)^2/s^2=s^4/3$。低能时 $p$ 波确实远弱于 $s$ 波。`]),
    ],
  },
  {
    id: "g10-sx03", chapter: "g10", topic: "球形方势阱的束缚阈值与散射共振", difficulty: "挑战", type: "written",
    source: source("cohen2", "补充材料 CⅧ · 练习 3b", 58),
    prompt: tex`中心势 $V(r)=-V_0$（$r<R$）、$V(r)=0$（$r>R$），$V_0>0$，仅考虑 $s$ 波。记 $k_0=\sqrt{2\mu V_0}/\hbar$。（a）求束缚态匹配方程，并给出固定 $R$ 下束缚态数随阱深的规律。（b）对正能量，用外解 $\sin(kr+\delta_0)$ 归一，求内区振幅平方和相移，描述其共振峰及低能截面的表现。（c）令 $k_0R=(n+\tfrac12)\pi+\epsilon$，$|\epsilon|\ll1$。分别在 $\epsilon>0$ 和 $\epsilon<0$ 时给出近阈束缚态或散射共振的领先波数，并解释二者的关系。`,
    hint: tex`在 $r=R$ 匹配 $u,u'$。计数束缚态时把阱深写成 $g=k_0R$，把内区波数写成 $x=KR$，考察 $x/|\sin x|$ 在允许支上的变化。`,
    parts: [
      part("（a）求束缚态并按阱深计数",
        [3, tex`若 $E<0$，令 $\rho=\sqrt{-2\mu E}/\hbar$、$K=\sqrt{k_0^2-\rho^2}$。$u(0)=0$ 和可归一化分别选出 $u_{\rm in}=B_-\sin Kr$、$u_{\rm out}=A_-e^{-\rho r}$。两解满足 $u_{\rm in}''+K^2u_{\rm in}=0$、$u_{\rm out}''-\rho^2u_{\rm out}=0$。`],
        [3, tex`连续条件给 $B_-\sin KR=A_-e^{-\rho R}$、$B_-K\cos KR=-\rho A_-e^{-\rho R}$。相除得 $K\cot KR=-\rho$，或 $\tan KR=-K/\rho$。`],
        [4, tex`令 $x=KR,\ g=k_0R$。由 $x\cot x=-\sqrt{g^2-x^2}$ 得 $g=x/|\sin x|$，但只取 $\cot x<0$ 的支。每支 $((j+\tfrac12)\pi,(j+1)\pi)$ 上，右侧严格递增，从 $(j+\tfrac12)\pi$ 变到无穷，因其导数为 $(1-x\cot x)/|\sin x|>0$。故束缚态数为满足 $g>(j+\tfrac12)\pi$ 的非负整数 $j$ 的个数。等号给不归一的零能阈态，$g\le\pi/2$ 时无束缚态。`]),
      part("（b）求正能散射并确定共振峰",
        [3, tex`记 $k=\sqrt{2\mu E}/\hbar,\ K'=\sqrt{k_0^2+k^2}$，$u_{\rm in}=B_+\sin K'r$，$u_{\rm out}=\sin(kr+\delta_0)$。令 $\alpha=kR+\delta_0$，连续条件为 $B_+\sin K'R=\sin\alpha$、$B_+K'\cos K'R=k\cos\alpha$。`],
        [4, tex`相除得 $\tan\alpha=(k/K')\tan K'R$。把等式分别平方并消去 $\alpha$，得到
$$B_+^2=\frac{k^2}{k^2+k_0^2\cos^2 K'R}.$$
曲线在 $K'R=(j+\tfrac12)\pi$ 有峰 $B_+^2=1$，其余处低于一。对应 $k_j=\sqrt{[(j+\tfrac12)\pi/R]^2-k_0^2}$，只保留实的正值，且此时 $\alpha=\pi/2\bmod \pi$。若 $\cos(k_0R)\ne0$，曲线在 $k\to0$ 时从零按 $k^2$ 升起。高能时由 $k^2/(k^2+k_0^2)\le B_+^2\le1$ 可知起伏逐渐缩小。`],
        [3, tex`在峰值处 $\delta_0=\pi/2-kR\bmod \pi$。若 $kR\ll1$，则 $\sigma_0=4\pi\sin^2\delta_0/k^2=4\pi\cos^2(kR)/k^2$，接近在该波数的 $s$ 波幺正上限 $4\pi/k^2$。`]),
      part("（c）比较阈值两侧的近阈解",
        [4, tex`记 $g_*=(n+\tfrac12)\pi$。当 $\epsilon>0$，$KR=\sqrt{(g_*+\epsilon)^2-(\rho R)^2}=g_*+\epsilon+O((\rho R)^2)$。在 $g_*$ 处展开 $\cot(g_*+y)=-y+O(y^3)$，束缚条件给 $\rho R\simeq g_*\epsilon$，即 $\rho\simeq k_0\epsilon$。`],
        [4, tex`当 $\epsilon<0$，峰值条件为 $\sqrt{(g_*+\epsilon)^2+(kR)^2}=g_*$，故 $k^2\simeq-2k_0\epsilon/R$。逐渐减小深度时，浅束缚态的能量从负侧趋于零，越过阈值后不再可归一，同一近阈结构在正能散射中形成低能共振。`]),
    ],
  },
];
