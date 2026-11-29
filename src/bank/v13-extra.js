const tex = String.raw;
const shankar = "Shankar《量子力学原理》第 2 版";
const cohen1 = "Cohen-Tannoudji 等《量子力学》第一卷";
const cohen2 = "Cohen-Tannoudji 等《量子力学》第二卷";
const part = (label, ...steps) => ({label, steps: steps.map(([points, text]) => ({points, text}))});

export const v13Extra = [
  {
    id: "e01-t01", chapter: "e01", topic: "狄拉克 δ 的伸缩因子", difficulty: "基础", type: "discussion",
    source: {book: "shankar", label: shankar, ref: "习题 1.10.1", page: 64},
    prompt: tex`对于任意非零实数 $a$，证明 $\delta(ax)=\delta(x)/|a|$。说明负的 $a$ 为什么不会使分布的权重变成负数。`,
    hint: tex`先乘任意光滑紧支撑函数 $g(x)$ 并在实轴积分，再取 $u=ax$。`,
    explanation: tex`分布的等式通过对任意测试函数的作用来验证。令 $I=\int_{-\infty}^{\infty}dx\,\delta(ax)g(x)$。若 $a>0$，换元 $u=ax$ 后积分方向不变，得到 $I=a^{-1}\int_{\mathbb R}du\,\delta(u)g(u/a)=g(0)/a$。

若 $a<0$，$x$ 从负无穷走到正无穷时，$u$ 从正无穷走到负无穷。把积分限恢复为从小到大时产生一个负号，抵消 $dx=du/a$ 中原来的负号。因此 $I=(-1/a)g(0)=g(0)/|a|$。两种情形都给 $\langle \delta(ax),g\rangle=\langle\delta(x)/|a|,g\rangle$。例如 $\delta(-x)=\delta(x)$，可检查符号。$a=0$ 不满足换元的前提。`,
  },
  {
    id: "e01-t02", chapter: "e01", topic: "阶跃函数的分布导数", difficulty: "基础", type: "discussion",
    source: {book: "shankar", label: shankar, ref: "习题 1.10.3", page: 64},
    prompt: tex`阶跃函数 $\Theta(x-x')$ 在 $x<x'$ 时为零，在 $x>x'$ 时为一。固定 $x'$，证明它对 $x$ 的分布导数是 $\delta(x-x')$。为什么在 $x=x'$ 给阶跃任选一个有限值都不会影响答案？`,
    hint: tex`按弱导数的定义，把对阶跃的求导转移到测试函数上，保留负号。`,
    explanation: tex`对任意光滑紧支撑的 $g$，弱导数定义给出
$$\left\langle\frac{d}{dx}\Theta(x-x'),g\right\rangle
=-\int_{-\infty}^{\infty}\Theta(x-x')g'(x)\,dx
=-\int_{x'}^\infty g'(x)\,dx=g(x').$$
右端正是 $\delta(x-x')$ 对测试函数的作用。改变 $x=x'$ 这一单点的有限取值不会改变任意测试积分，所以阶跃所代表的分布及其导数均不变。普通导数在跳跃点以外为零，分布导数把大小为一的跳跃作为一个点质量保留下来。`,
  },
  {
    id: "e02-t01", chapter: "e02", topic: "线性斜坡磁场中的自旋测量", difficulty: "进阶", type: "written",
    source: {book: "cohen1", label: cohen1, ref: "补充材料 JⅣ · 练习 2", page: 478},
    prompt: tex`一个自旋 $1/2$ 在 $t=0$ 测得 $S_y=+\hbar/2$。此后受 $H(t)=\omega(t)S_z$ 作用，其中 $\omega(t)=\omega_0 t/T$（$0\le t\le T$，$T>0$），其余时刻为零。（a）写出测量后的归一态。（b）求任意 $t\ge0$ 的态。（c）若在 $t>T$ 再测 $S_y$，求两个概率，讨论读数确定的条件。`,
    hint: tex`各时刻的哈密顿量都和 $S_z$ 成比例。累计转角取 $\phi(t)=\int_0^t\omega(s)\,ds$。`,
    parts: [
      part("（a）第一次投影后的状态",
        [1, tex`在 $S_z$ 的有序基 $|+\rangle,|-\rangle$ 中，$\sigma_y$ 的非对角元为 $-i,i$，正本征值的分量关系为 $b=ia$。`],
        [2, tex`因此归一化的投影后状态为 $|y_+\rangle=(|+\rangle+i|-\rangle)/\sqrt2$，整体相位任意。`]),
      part("（b）积分相位并演化",
        [2, tex`$[H(s),H(t)]=0$，故 $U(t,0)=e^{-i S_z\phi(t)/\hbar}$，无需时间排序。脉冲期间 $\phi(t)=\omega_0t^2/(2T)$，结束后固定为 $\omega_0T/2$。`],
        [2, tex`分别乘以 $S_z$ 两个本征值对应的相位，
$$|\psi(t)\rangle=\frac{e^{-i\phi(t)/2}|+\rangle+i e^{i\phi(t)/2}|-\rangle}{\sqrt2}.$$`]),
      part("（c）第二次测量的概率",
        [2, tex`$\langle y_+|\psi(t)\rangle=\cos(\phi/2)$，$\langle y_-|\psi(t)\rangle=-i\sin(\phi/2)$。所以 $p_\pm=(1\pm \cos(\omega_0T/2))/2$。`],
        [2, tex`读数确定须 $\omega_0T/2=n\pi$。偶数 $n$ 得正读数，奇数 $n$ 得负读数。这是初始沿 $+y$ 的自旋绕 $z$ 转后恰好落在 $\pm y$ 方向。`]),
    ],
  },
  {
    id: "e02-t02", chapter: "e02", topic: "倾斜磁场下的能量测量与进动", difficulty: "进阶", type: "written",
    source: {book: "cohen1", label: cohen1, ref: "补充材料 JⅣ · 练习 3", page: 479},
    prompt: tex`磁矩 $\boldsymbol\mu=\gamma\mathbf S$ 的自旋 $1/2$ 处于 $\mathbf B=B_0(\hat{\mathbf x}+\hat{\mathbf z})/\sqrt2$，且 $\gamma B_0\ne0$。（a）在 $S_z$ 基中写出 $H$。（b）求本征能量和本征态。（c）若初态为 $|-\rangle$，求此时测能量的分布。（d）另取同样的初态而不测能量，求随时间变化的态与 $\langle S_z\rangle$，并说明几何意义。`,
    hint: tex`场轴与 $z$ 轴夹角为 $\pi/4$。自旋本征态的分量使用半角，且 $(\boldsymbol\sigma\cdot\hat{\mathbf n})^2=I$。`,
    parts: [
      part("（a）写出哈密顿量",
        [2, tex`塞曼项为 $H=-\boldsymbol\mu\cdot\mathbf B=-\gamma B_0(S_x+S_z)/\sqrt2$。`],
        [2, tex`令带符号的 $\omega_B=-\gamma B_0$，则 $H=\tfrac{\hbar\omega_B}{2\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}$。`]),
      part("（b）求能谱和态",
        [2, tex`归一场轴 $\hat{\mathbf n}=(\hat{\mathbf x}+\hat{\mathbf z})/\sqrt2$ 给 $(\boldsymbol\sigma\cdot\hat{\mathbf n})^2=I$。能量为 $E_\pm=\pm\hbar\omega_B/2$，下标标记沿场轴的自旋方向。`],
        [3, tex`令 $c=\cos(\pi/8),s=\sin(\pi/8)$。用矩阵直接代入可得 $|n+\rangle=c|+\rangle+s|-\rangle,\quad |n-\rangle=-s|+\rangle+c|-\rangle$，二者归一且正交。`]),
      part("（c）给出初始能量分布",
        [2, tex`展开 $|-\rangle=s|n+\rangle+c|n-\rangle$，所以能量测量的幅度分别为 $s,c$。`],
        [2, tex`两个读数 $E_+,E_-$ 的概率是 $\sin^2(\pi/8),\cos^2(\pi/8)$，即 $(1-1/\sqrt2)/2,(1+1/\sqrt2)/2$。`]),
      part("（d）计算后续的自由进动",
        [3, tex`记 $\phi=\omega_B t$。由 $U(t)=\cos(\phi/2)I-i(\boldsymbol\sigma\cdot\hat{\mathbf n})\sin(\phi/2)$，得到 $|\psi(t)\rangle=-i\sin(\phi/2)|+\rangle/\sqrt2+[\cos(\phi/2)+i\sin(\phi/2)/\sqrt2]|-\rangle$。`],
        [3, tex`$P_+=\sin^2(\phi/2)/2$，所以 $\langle S_z\rangle=\tfrac\hbar2(2P_+-1)=-\tfrac\hbar4(1+\cos\phi)$。布洛赫向量绕场轴进动，纵向投影恒定。$t=0$ 恢复 $-\hbar/2$，半周期时的 $z$ 均值为零。`]),
    ],
  },
  {
    id: "e03-t01", chapter: "e03", topic: "矢势短时传播的中点规则", difficulty: "挑战", type: "written",
    source: {book: "shankar", label: shankar, ref: "习题 8.6.4", page: 226},
    prompt: tex`设 $\eta=x'-x$，考察一步 $\epsilon>0$ 的一维传播核，使用自由核 $G_\epsilon(\eta)=\sqrt{m/(2\pi i\hbar\epsilon)}\,e^{im\eta^2/(2\hbar\epsilon)}$ 并乘上因子 $e^{-i\epsilon V(x+\alpha\eta)/\hbar}e^{-iq\eta A(x+\alpha\eta)/(\hbar c)}$，其中 $V,A$ 是光滑实函数，$\alpha\in[0,1]$，$q\ne0$。将核作用于 $\psi(x+\eta,t)$，推导到 $\epsilon$ 一阶。说明标量势的取样点为何不影响这一阶，并找出使连续方程具有最小耦合形式 $H=(P-qA/c)^2/(2m)+V$ 的 $\alpha$。可用自由核的矩 $\int G_\epsilon d\eta=1,\ \int\eta^2G_\epsilon d\eta=i\hbar\epsilon/m$ 与奇次矩为零。`,
    hint: tex`令 $\kappa=q/(\hbar c)$。矢势因子中的 $\epsilon$ 已经抵消，所以同时保留 $\eta A,\alpha\eta^2 A'$ 和指数展开的二次项。`,
    parts: [
      part("（a）整理短时展开",
        [3, tex`按自由核的矩，$\eta^2$ 积分后贡献 $\epsilon$。标量因子带一个显式 $\epsilon$，因此保留 $1-i\epsilon V(x)/\hbar$ 即可。其取样点的线性差含 $\epsilon\eta$，奇次项消失，与波函数一次项相乘后才是二阶。`],
        [4, tex`矢势因子没有显式 $\epsilon$，故
$$e^{-i\kappa\eta A(x+\alpha\eta)}
=1-i\kappa A\eta-\left(i\kappa\alpha A'+\tfrac12\kappa^2A^2\right)\eta^2+\cdots.$$`]),
      part("（b）求生成时间演化的算符",
        [4, tex`乘以 $\psi+\eta\psi'+\eta^2\psi''/2$，所得二次项系数为 $\psi''/2-i\kappa A\psi'-i\kappa\alpha A'\psi-\kappa^2A^2\psi/2$。积分时该项乘 $i\hbar\epsilon/m$，另加标量的一阶项。`],
        [4, tex`减去原态、除以 $\epsilon$ 并乘 $i\hbar$，得到
$$i\hbar\partial_t\psi=-\frac{\hbar^2}{2m}\psi''
+\frac{i\hbar q}{mc}\big(A\psi'+\alpha A'\psi\big)
+\left(\frac{q^2A^2}{2mc^2}+V\right)\psi.$$`]),
      part("（c）核对算符次序并确定中点",
        [3, tex`$(P-qA/c)^2=P^2-(q/c)(PA+AP)+q^2A^2/c^2$。对 $\psi$，$PA+AP$ 的作用是 $-i\hbar(A'\psi+2A\psi')$。`],
        [3, tex`与上式比对，一般 $A'\ne0$ 时必须取 $\alpha=1/2$，即在路径段的中点取矢势。如果 $A$ 是常量，$A'$ 为零，各取样点当然一致。`]),
    ],
  },
  {
    id: "e04-t01", chapter: "e04", topic: "δ 势阱的光电离与阈值", difficulty: "挑战", type: "written",
    source: {book: "cohen2", label: cohen2, ref: "补充材料 EⅩⅢ · 练习 7", page: 445},
    prompt: tex`一维势 $V(x)=-\alpha\delta(x)$，$\alpha>0$，记 $\kappa=m\alpha/\hbar^2$。束缚态 $\varphi_0(x)=\sqrt\kappa\,e^{-\kappa|x|}$、$E_0=-\hbar^2\kappa^2/(2m)$。正能连续谱用 $k>0$ 标记，$E=\hbar^2k^2/(2m)$。左入射态在 $x<0$ 为 $(e^{ikx}+R_ke^{-ikx})/\sqrt{2\pi}$，在 $x>0$ 为 $T_ke^{ikx}/\sqrt{2\pi}$，其中 $R_k=-\kappa/(\kappa+ik)$、$T_k=1+R_k$，右入射态可令 $x\mapsto-x$ 得到。（a）证明左入射态按 $\delta(k-k')$ 归一，并给出每个通道的能量态密度。（b）计算 $\langle\chi_k^{L}|X|\varphi_0\rangle$。（c）施加弱扰动 $-q\mathcal E X\sin\omega t$，用黄金规则求两通道合计的光电离率及其对 $\omega,\mathcal E$ 的依赖。`,
    hint: tex`将左、右入射态组成偶、奇宇称态。偶态只承担归一化检查，而 $X\varphi_0$ 是奇函数。可用 $\int_0^\infty e^{iax}dx=\pi\delta(a)+i\,\mathrm{PV}(1/a)$。`,
    parts: [
      part("（a）连续谱的归一化及态密度",
        [3, tex`取 $\tan\delta_k=\kappa/k$，由 $T_k+R_k=e^{2i\delta_k}$ 与 $T_k-R_k=1$，得偶、奇组合分别为 $e^{i\delta_k}\varphi_{e,k}$ 与 $i\varphi_{o,k}$，其中 $\varphi_{e,k}(x)=\cos(k|x|+\delta_k)/\sqrt\pi$、$\varphi_{o,k}(x)=\sin(kx)/\sqrt\pi$。故 $\chi_k^L=(e^{i\delta_k}\varphi_{e,k}+i\varphi_{o,k})/\sqrt2$。`],
        [5, tex`奇态的正弦变换给 $\delta(k-k')$，奇偶交叉内积为零。偶态内积是 $\tfrac2\pi\int_0^\infty \cos(kx+\delta_k)\cos(k'x+\delta_{k'})\,dx$。积化和差后，$\delta(k-k')$ 项系数为一，$\delta(k+k')$ 在 $k,k'>0$ 不贡献。余下的主值项正比于
$$\frac{\sin(\delta_k-\delta_{k'})}{k-k'}+\frac{\sin(\delta_k+\delta_{k'})}{k+k'}.$$
由 $\sin\delta_k=\kappa/\sqrt{k^2+\kappa^2}$、$\cos\delta_k=k/\sqrt{k^2+\kappa^2}$，两项分别为 $-\kappa/[\sqrt{k^2+\kappa^2}\sqrt{k'^2+\kappa^2}]$ 和它的相反量，因此恰好抵消。`],
        [3, tex`于是左入射态的两个分量各给一半的 $\delta(k-k')$，和为 $\delta(k-k')$。每个 $k$ 归一通道按能量积分的 Jacobian 是 $dk/dE=m/(\hbar^2 k)$，左右两通道的总态密度为其两倍。`]),
      part("（b）计算连续谱偶极矩阵元",
        [3, tex`$X\varphi_0$ 是奇函数，偶态的矩阵元为零。奇态矩阵元为 $M_o=\tfrac{2\sqrt\kappa}{\sqrt\pi}\int_0^\infty x e^{-\kappa x}\sin(kx)\,dx$。`],
        [4, tex`对 $\int_0^\infty e^{-\kappa x}\sin(kx)\,dx=k/(\kappa^2+k^2)$ 取 $-\partial_\kappa$，得 $M_o=4\kappa^{3/2}k/[\sqrt\pi(\kappa^2+k^2)^2]$。故 $\langle \chi_k^L|X|\varphi_0\rangle=-iM_o/\sqrt2$，右入射的矩阵元反号。两通道模方之和为 $|M_o|^2$。`]),
      part("（c）跃迁率与阈值行为",
        [4, tex`吸收频率 $\omega$ 对应的扰动傅里叶系数模为 $|q\mathcal E|/2$。能量守恒选取 $E_k=\hbar\omega+E_0$，于是
$$w=\frac{2\pi}{\hbar}\frac{q^2\mathcal E^2}{4}|M_o|^2\frac{m}{\hbar^2 k}
=\frac{8m q^2\mathcal E^2\kappa^3 k}{\hbar^3(\kappa^2+k^2)^4}.$$`],
        [4, tex`$k=\sqrt{2m(\hbar\omega+E_0)}/\hbar$ 只在 $\hbar\omega>-E_0$ 时为正，阈值以下一光子过程的速率为零。阈值之上紧邻阈值时 $w\propto\mathcal E^2\sqrt{\omega-|E_0|/\hbar}$，而当 $k\gg\kappa$ 时 $w\propto\mathcal E^2 k^{-7}\propto\mathcal E^2\omega^{-7/2}$。`]),
    ],
  },
  {
    id: "g10-c01", chapter: "g10", topic: "束缚靶的弹性散射形状因子", difficulty: "挑战", type: "written",
    source: {book: "cohen2", label: cohen2, ref: "补充材料 EⅩⅢ · 练习 6", page: 444},
    prompt: tex`探针粒子质量 $m$，入射、出射态用 $(2\pi)^{-3/2}e^{i\mathbf k\cdot\mathbf r}$ 归一。靶粒子起初在归一束缚态 $\varphi_0(\mathbf r_a)$，弹性散射后仍在该态。相互作用为 $W(\mathbf r_b-\mathbf r_a)$，采用傅里叶约定 $\widetilde W(\mathbf Q)=(2\pi)^{-3/2}\int d^3r\,W(\mathbf r)e^{-i\mathbf Q\cdot\mathbf r}$。（a）求散射矩阵元。（b）证明一阶玻恩微分截面有靶粒子的形状因子，并说明仅由强度数据可以反推什么。`,
    hint: tex`令 $\mathbf Q=\mathbf k_f-\mathbf k_i$，在探针坐标积分中先取 $\mathbf r=\mathbf r_b-\mathbf r_a$。微分截面是振幅的模平方。`,
    parts: [
      part("（a）分离势与靶密度的傅里叶因子",
        [3, tex`把外积代入，$M=(2\pi)^{-3}\int d^3r_a d^3r_b\,|\varphi_0(\mathbf r_a)|^2W(\mathbf r_b-\mathbf r_a)e^{-i\mathbf Q\cdot\mathbf r_b}$。`],
        [3, tex`令 $\mathbf r_b=\mathbf r+\mathbf r_a$，两个积分分开。定义 $F(\mathbf Q)=\int d^3r_a\,|\varphi_0(\mathbf r_a)|^2e^{-i\mathbf Q\cdot\mathbf r_a}$，得 $M=(2\pi)^{-3/2}\widetilde W(\mathbf Q)F(\mathbf Q)$。$F(0)=1$。`]),
      part("（b）由振幅得到截面和反演限制",
        [3, tex`对靶保持同态的通道，一阶玻恩振幅为 $f=-\tfrac{m}{2\pi\hbar^2}\int d^3r_b\,e^{-i\mathbf Q\cdot\mathbf r_b}W_{\rm eff}(\mathbf r_b)$，其中 $W_{\rm eff}=\int d^3r_a\,|\varphi_0|^2 W(\mathbf r_b-\mathbf r_a)$。所以上述傅里叶分离给 $f=f_W F$。`],
        [3, tex`平方得到 $d\sigma/d\Omega=|F(\mathbf Q)|^2(d\sigma/d\Omega)_W$。弹性时 $|\mathbf Q|=2k_i\sin(\theta/2)$。如果 $\widetilde W$ 已知且非零，测量截面可反推出采样点的 $|F|^2$。`],
        [3, tex`如果完整复数 $F$ 已知，靶概率密度可用逆傅里叶变换恢复。只测强度通常丢失相位，例如整体平移靶密度只给 $F$ 乘一个单位模相位。一般需要相位信息或额外的对称性等约束。`]),
    ],
  },
  {
    id: "e02-t03", chapter: "e02", topic: "用密度算符的谱识别纯态", difficulty: "基础", type: "discussion",
    source: {book: "cohen1", label: cohen1, ref: "补充材料 LⅢ · 练习 17", page: 351},
    prompt: tex`设密度算符 $\rho$ 的规范正交本征态为 $|u_i\rangle$，相应本征值为 $p_i$。在这组基中写出 $\rho$ 与 $\rho^2$ 的矩阵，比较纯态和混合态时它们的对角元，并证明 $\operatorname{Tr}\rho^2=1$ 当且仅当 $\rho$ 表示纯态。`,
    hint: tex`把 $\operatorname{Tr}\rho-\operatorname{Tr}\rho^2$ 写成各项都非负的和。`,
    explanation: tex`谱分解给 $\rho=\sum_i p_i|u_i\rangle\langle u_i|$，其中 $p_i\ge0$ 且 $\sum_i p_i=1$，所以各 $p_i\le1$。正交性让不同投影的乘积为零，从而 $\rho^2=\sum_i p_i^2|u_i\rangle\langle u_i|$。因此两矩阵都对角，分别由 $p_i$ 和 $p_i^2$ 排列。

纯态只有一个非零本征值 $1$，所以 $\rho^2=\rho$ 并且 $\operatorname{Tr}\rho^2=1$。反过来，
$$1-\operatorname{Tr}\rho^2=\sum_i p_i(1-p_i).$$
若左端为零，每项非负，所以每个 $p_i$ 只能是 $0$ 或 $1$。迹为一迫使恰有一个 $p_i=1$，相应的 $\rho$ 是秩一投影，代表纯态。混合态至少有两个非零的 $p_i$，这样的本征值都严格小于 $1$，纯度因而严格小于 $1$。`,
  },
  {
    id: "e02-t04", chapter: "e02", topic: "闭系统演化下的纯度守恒", difficulty: "进阶", type: "discussion",
    source: {book: "cohen1", label: cohen1, ref: "补充材料 LⅢ · 练习 18", page: 351},
    prompt: tex`密度算符 $\rho(t)$ 在可能显含时间的哈密顿量 $H(t)$ 下进行闭系统演化。证明 $\operatorname{Tr}\rho^2(t)$ 守恒。仅靠这类演化，系统能否从纯态变成统计混合态，或反向转变？`,
    hint: tex`可以用 $\rho(t)=U(t,t_0)\rho(t_0)U^\dagger(t,t_0)$，也可对纯度求导使用迹的循环性。`,
    explanation: tex`有自伴随哈密顿量时，即使不同时刻的 $H(t)$ 不对易，完整传播算符 $U(t,t_0)$ 仍幺正。谱共轭关系为 $\rho(t)=U\rho(t_0)U^\dagger$，所以 $\rho(t)^2=U\rho(t_0)^2U^\dagger$。取迹并循环移动算符，得到 $\operatorname{Tr}\rho(t)^2=\operatorname{Tr}\rho(t_0)^2$。

也可直接从 $i\hbar\dot\rho=[H,\rho]$ 算，
$$\frac{d}{dt}\operatorname{Tr}\rho^2
=\frac{2}{i\hbar}\big[\operatorname{Tr}(\rho H\rho)-\operatorname{Tr}(\rho^2H)\big]=0.$$
两个迹相等，因为第一项的最左边因子可循环到最右边，再移动 $H$。纯度等于一恰对应纯态，因此在这种演化下纯、混两类不能互换。某个子系统可以由纯变混，因为对其补系统取迹以后，子系统的约化动力学一般不是幺正的。`,
  },
];
