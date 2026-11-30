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

export const nextB = [
  {
    id: 'g09-u03', chapter: 'g09', topic: '矩形势垒的厚垒极限', difficulty: '进阶', type: 'written',
    source: source('9.3', 314),
    prompt: m`宽 $2a$、高 $V_0$ 的方势垒两侧势能皆为零，入射粒子能量 $0<E<V_0$。
（a）求 WKB 透射率的领先指数。
（b）取精确透射公式的厚垒极限，判断该近似保留了哪些信息。`,
    hint: m`禁阻区动量大小是常数。精确结果中的 $\sinh^2$ 在大正自变量时只保留增长指数的平方。`,
    parts: [
      part('（a）禁阻区作用量',
        [2,m`令 $\kappa=\sqrt{2m(V_0-E)}/\hbar$。整个宽度 $2a$ 都是禁阻区，衰减波振幅含因子 $e^{-2a\kappa}$。`],
        [3,m`两侧波数相同。取振幅模平方，WKB 领先指数为 $T_{\rm WKB}\sim e^{-4a\kappa}$，其中 $4a\kappa$ 是无量纲量。`],
      ),
      part('（b）与精确匹配比较',
        [3,m`矩形边界的精确匹配给 $T=[1+V_0^2\sinh^2(2a\kappa)/(4E(V_0-E))]^{-1}$。当 $2a\kappa\gg1$，$\sinh^2(2a\kappa)\sim e^{4a\kappa}/4$。`],
        [3,m`因此 $T\simeq[16E(V_0-E)/V_0^2]e^{-4a\kappa}$。二者的指数一致，精确边界匹配还给出依赖 $E/V_0$ 的前因子。在接近垒顶时 $\kappa$ 变小，应先检查厚垒条件。`],
      ),
    ],
  },
  {
    id: 'g09-u04', chapter: 'g09', topic: '伽莫夫模型估计两种 α 衰变寿命', difficulty: '挑战', type: 'written',
    source: source('9.4', 314),
    prompt: m`用伽莫夫模型估计 $\vphantom{\mathrm{U}}^{238}\mathrm{U}$ 与 $\vphantom{\mathrm{Po}}^{212}\mathrm{Po}$ 的平均寿命。给定 $r_1=(1.25\,\mathrm{fm})A^{1/3}$、$\gamma=1.980\,Z/\sqrt{E/\mathrm{MeV}}-1.485\sqrt{Zr_1/\mathrm{fm}}$、$\tau=(2r_1/v)e^{2\gamma}$，其中 $Z$ 是子核电荷数，$E\simeq m_\alpha v^2/2$。
（a）由质量差估计 $E$。可用两组母核、子核的近似原子质量 $(238.0507884,234.0436014)\,\mathrm u$ 及 $(211.9888684,207.9766525)\,\mathrm u$，氦原子质量为 $4.002603254\,\mathrm u$。
（b）估算寿命，并与教材给出的 $6\times10^9$ 年和 $0.5\,\mu\mathrm s$ 比较。`,
    hint: m`α 衰变使质量数降 4、电荷数降 2。用 $1\,\mathrm u\,c^2=931.494\,\mathrm{MeV}$，并转成统一时间单位。`,
    parts: [
      part('（a）核素和释放能',
        [3,m`两道衰变的子核依次为 $\vphantom{\mathrm{Th}}^{234}\mathrm{Th}$（$Z=90$）、$\vphantom{\mathrm{Pb}}^{208}\mathrm{Pb}$（$Z=82$）。质量数和电荷数都守恒，所以用中性原子质量作差时电子静质量抵消，精度较高时还需处理电子结合能。`],
        [4,m`以 $E\simeq Q=(M_{\rm parent}-M_{\rm daughter}-M_{\rm He})c^2$ 忽略子核反冲，得到 $E_{\rm U}\simeq4.270\,\mathrm{MeV}$、$E_{\rm Po}\simeq8.954\,\mathrm{MeV}$。质量数据可按 NIST 的同位素质量表核对。反冲会略降低实际 α 粒子的动能。`],
      ),
      part('（b）势垒指数和寿命',
        [3,m`根据母核质量数，$r_{\rm U}\simeq7.75\,\mathrm{fm}$、$r_{\rm Po}\simeq7.45\,\mathrm{fm}$。代入题给指数得 $\gamma_{\rm U}\simeq47.03$、$\gamma_{\rm Po}\simeq17.55$。取 $m_\alpha c^2\simeq3727.4\,\mathrm{MeV}$，用 $v/c=\sqrt{2E/(m_\alpha c^2)}$ 求速度。`],
        [4,m`代入 $\tau$ 得铀约 $7.6\times10^{19}\,\mathrm s$，即 $2.4\times10^{12}$ 年。钋约 $1.25\times10^{-6}\,\mathrm s$。模型抓住了相差约 26 个数量级的趋势。铀的绝对寿命偏大约 400 倍，钋偏大约 2.5 倍。半径、核内速度及 α 预形成概率都会影响这个粗略估计，尤其是指数对参数很敏感。`],
      ),
    ],
  },
  {
    id: 'g09-u05', chapter: 'g09', topic: '齐纳隧穿的带隙和电场依赖', difficulty: '进阶', type: 'written',
    source: source('9.5', 314),
    prompt: m`在教科书的齐纳隧穿模型中，均匀电场使价带和导带边缘随位置以斜率 $-eE_0$ 平移，零场带隙为 $E_g>0$，$e,E_0>0$。
（a）求同一能量下的势垒宽度及禁阻区作用量。
（b）写出 WKB 透射因子，说明电场、带隙分别怎样影响它。`,
    hint: m`把出发点设为 $x=0$。电子不改变总能量，导带边缘相对该能量从 $E_g$ 线性降至零。`,
    parts: [
      part('（a）三角禁阻区',
        [2,m`相对入射能量，有效势垒为 $E_g-eE_0x$，到达右转折点时为零，宽度为 $d=E_g/(eE_0)$。`],
        [4,m`令 $u=E_g-eE_0x$，则作用量 $S=\sqrt{2m}\int_0^d \sqrt{E_g-eE_0x}\,dx=\frac{\sqrt{2m}}{eE_0}\int_0^{E_g}\sqrt u\,du=\frac{2\sqrt{2m}}{3eE_0}E_g^{3/2}$。`],
      ),
      part('（b）透射指数',
        [3,m`取振幅平方得到 $T\sim\exp[-4\sqrt{2m}\,E_g^{3/2}/(3\hbar eE_0)]$。这里 $m$ 是简化模型的质量参数，$eE_0$ 的量纲是能量除以长度。`],
        [2,m`固定带隙时强电场使势垒变窄，透射增强。固定电场时增加带隙既增大高度也增大宽度，导致 $\log T$ 按 $-E_g^{3/2}$ 变得更负。厚垒近似要求 $S/\hbar\gg1$。`],
      ),
    ],
  },
  {
    id: 'g09-u06', chapter: 'g09', topic: '量子弹跳球的艾里函数精确能谱', difficulty: '挑战', type: 'written',
    source: source('9.6', 320),
    prompt: m`质量 $m$ 的粒子在重力场中处于不允许进入地板的半直线 $x\ge0$。重力加速度为 $g$。
（a）写出势能和边界条件，将定态方程化成艾里方程，求能谱。可用 $\operatorname{Ai}(-z_n)=0$ 的前四个正值 $z_n=2.338107,4.087949,5.520560,6.786708$。
（b）取 $m=0.100\,\mathrm{kg}$、$g=9.80\,\mathrm{m/s^2}$，列出前四个能量值。
（c）同一重力场下，若粒子换成电子，求基态能量（eV）及平均高度。`,
    hint: m`长度尺度为 $\ell=(\hbar^2/(2m^2g))^{1/3}$。可以将硬壁当作先规定 $\psi(0)=0$ 的边界，再由标度或位力关系求 $\langle x\rangle$。`,
    parts: [
      part('（a）从定态方程到零点',
        [3,m`$x<0$ 处 $V=+\infty$，$x\ge0$ 处 $V=mgx$。引入 $z=(x-E/(mg))/\ell$，定态方程成为 $\psi_{zz}=z\psi$，其中 $\ell^3=\hbar^2/(2m^2g)$。`],
        [4,m`$\operatorname{Bi}(z)$ 向正无穷发散。保留 $\operatorname{Ai}(z)$，硬壁 $\psi(0)=0$ 要求 $-E/(mg\ell)=-z_n$，故 $E_n=mg\ell z_n$。`],
      ),
      part('（b）宏观球的前四个能级',
        [2,m`代入题设数据，能量尺度 $mg\ell=(\hbar^2mg^2/2)^{1/3}=3.766\times10^{-23}\,\mathrm J$。`],
        [3,m`乘上四个艾里零点并保留三位有效数字，得到 $8.80\times10^{-23}$、$1.54\times10^{-22}$、$2.08\times10^{-22}$、$2.56\times10^{-22}\,\mathrm J$。`],
      ),
      part('（c）电子的能量和平均高度',
        [3,m`取电子质量 $9.1094\times10^{-31}\,\mathrm{kg}$，$E_1\simeq1.84\times10^{-32}\,\mathrm J=1.15\times10^{-13}\,\mathrm{eV}$。`],
        [3,m`由于伸缩变换保持 $x=0$ 的边界，位力关系给 $2\langle T\rangle=mg\langle x\rangle$，从而 $\langle x\rangle=2E_1/(3mg)\simeq1.37\times10^{-3}\,\mathrm m$。也可由 $E_1\propto g^{2/3}$ 对 $g$ 求导核对。`],
      ),
    ],
  },
  {
    id: 'g09-u07', chapter: 'g09', topic: '量子弹跳球的 WKB 能谱和宏观高度', difficulty: '挑战', type: 'written',
    source: source('9.7', 321),
    prompt: m`在半直线 $x\ge0$ 上的弹跳球势为 $mgx$，$x=0$ 是硬壁。
（a）写出含一个硬壁、一个平滑转折点的 WKB 条件，从 $n=1$ 编号求 $E_n$。
（b）给定 $m=0.100\,\mathrm{kg}$、$g=9.80\,\mathrm{m/s^2}$，比较前四个结果和艾里函数的精确能量。四个精确零点 $z_n$ 约为 $2.33811,4.08795,5.52056,6.78671$，精确 $E_n=(\hbar^2mg^2/2)^{1/3}z_n$。
（c）估计上述球的平均高度为 $1\,\mathrm m$ 时量子数的量级。`,
    hint: m`平滑转折点引入 $\pi/4$。平均高度可由 $2\langle T\rangle=mg\langle x\rangle$ 得到。`,
    parts: [
      part('（a）作用量量子化',
        [3,m`右转折点 $x_t=E/(mg)$。平滑端与衰减解匹配后，允许区的相位因子为 $\sin[\hbar^{-1}\int_x^{x_t}p\,dx+\pi/4]$。令 $x=0$ 处为节点，得 $S=(n-1/4)\pi\hbar$。`],
        [4,m`直接积分得 $S=\sqrt{2m}\int_0^{x_t}\sqrt{E-mgx}\,dx=2\sqrt{2m}E^{3/2}/(3mg)$。反解为 $E_n=(\hbar^2mg^2/2)^{1/3}[(3\pi/2)(n-1/4)]^{2/3}$。`],
      ),
      part('（b）四个能级比较',
        [3,m`乘以能量尺度 $3.766\times10^{-23}\,\mathrm J$，WKB 值依次为 $8.738\times10^{-23}$、$1.5371\times10^{-22}$、$2.0777\times10^{-22}$、$2.5549\times10^{-22}\,\mathrm J$。`],
        [3,m`精确值约为 $8.8049\times10^{-23}$、$1.5394\times10^{-22}$、$2.0789\times10^{-22}$、$2.5557\times10^{-22}\,\mathrm J$。相对误差从约 $0.76\%$ 降至 $0.033\%$，与高量子数的半经典趋势相符。`],
      ),
      part('（c）一米对应的量子数',
        [3,m`位力关系给 $E=(3/2)mg\langle x\rangle$，对 $1\,\mathrm m$ 的题设球得 $E=1.47\,\mathrm J$。`],
        [3,m`从能谱求 $n-1/4=\frac2{3\pi}[E/(3.766\times10^{-23}\,\mathrm J)]^{3/2}$，得到 $n\simeq1.64\times10^{33}$。这时 $1/4$ 远小于 $n$。`],
      ),
    ],
  },
  {
    id: 'g09-u08', chapter: 'g09', topic: '简谐振子的双转折点量子化', difficulty: '基础', type: 'written',
    source: source('9.8', 321),
    prompt: m`一维简谐振子势为 $m\omega^2x^2/2$。
（a）确定转折点并完成允许区的动量积分。
（b）用双平滑转折点 WKB 条件给出能级，从 $n=0$ 编号，并和精确结果比较。`,
    hint: m`置 $x=x_t u$，作用量积分中的无量纲部分是单位半圆的面积。`,
    parts: [
      part('（a）作用量',
        [2,m`令 $E=m\omega^2x_t^2/2$，转折点为 $\pm x_t$，$x_t=\sqrt{2E/(m\omega^2)}$。$p(x)=\sqrt{2mE}\sqrt{1-(x/x_t)^2}$。`],
        [3,m`因此 $\int_{-x_t}^{x_t}p\,dx=\sqrt{2mE}x_t\int_{-1}^1\sqrt{1-u^2}du=(2E/\omega)(\pi/2)=\pi E/\omega$。`],
      ),
      part('（b）零点能与间距',
        [2,m`两端各贡献 $\pi/4$。从 $n=0$ 编号，量子化要求 $\pi E/\omega=(n+1/2)\pi\hbar$。`],
        [2,m`得 $E_n=\hbar\omega(n+1/2)$，既给出正确的基态能量 $\hbar\omega/2$，又给出精确间距 $\hbar\omega$。二次势的这一能谱结果是 WKB 的特殊精确情形。`],
      ),
    ],
  },
  {
    id: 'g09-u10', chapter: 'g09', topic: '从艾里函数导出下降转折点的连接式', difficulty: '进阶', type: 'written',
    source: source('9.10', 321),
    prompt: m`在转折点 $x_1$ 附近令 $V(x)\simeq E-F(x-x_1)$，$F>0$。粒子向左远离转折点时，物理解取衰减分支。
（a）选合适的无量纲变量，写出满足该条件的局部艾里函数。
（b）用正、负大自变量的渐近式匹配两侧 WKB 波，确定振幅系数及 $\pi/4$ 相位。`,
    hint: m`用 $z=(2mF/\hbar^2)^{1/3}(x_1-x)$，此时禁阻区 $z>0$。负自变量的艾里渐近式含 $\sin(2|z|^{3/2}/3+\pi/4)$。`,
    parts: [
      part('（a）下降转折点的局部方程',
        [3,m`$V-E\simeq F(x_1-x)$，取 $\alpha=(2mF/\hbar^2)^{1/3}$、$z=\alpha(x_1-x)$，则 $\psi_{zz}=z\psi$。$x<x_1$ 即 $z>0$，向左衰减选择 $C\operatorname{Ai}(z)$。`],
        [3,m`在局部线性势中，动量模为 $\hbar\alpha\sqrt{|z|}$，从转折点的作用量模除以 $\hbar$ 为 $2|z|^{3/2}/3$。这些组合使两种表示可在同一重叠区比较。`],
      ),
      part('（b）衰减支到振荡支',
        [3,m`禁阻侧用 $\operatorname{Ai}(z)\sim z^{-1/4}e^{-2z^{3/2}/3}/(2\sqrt\pi)$，把它写成 $D|\!p(x)|^{-1/2}\exp[-\hbar^{-1}\int_x^{x_1}|p|dx']$，可识别 $D=C\sqrt{\hbar\alpha}/(2\sqrt\pi)$。`],
        [4,m`允许侧 $\operatorname{Ai}(-s)\sim s^{-1/4}\sin(2s^{3/2}/3+\pi/4)/\sqrt\pi$。匹配给 $\psi\simeq 2D p^{-1/2}\sin[\hbar^{-1}\int_{x_1}^x p\,dx'+\pi/4]$。振幅系数是禁阻侧的两倍，积分方向选向允许区。`],
      ),
    ],
  },
  {
    id: 'g09-u11', chapter: 'g09', topic: '两个软转折点之间的势垒透射', difficulty: '挑战', type: 'written',
    source: source('9.11', 321),
    prompt: m`设光滑势垒的两个简单转折点为 $x_1<x_2$，粒子由左入射，右侧只有出射波。用带振幅 $1/\sqrt p$ 的 WKB 行波表示，记左右入射、透射系数为 $A,F$，$\gamma=\hbar^{-1}\int_{x_1}^{x_2}|p|dx$。
（a）从右侧单一出射波反向匹配，求禁阻区两支指数波的系数。两支均应保留。
（b）在左转折点继续匹配，求 $T=|F/A|^2$ 并取 $\gamma\gg1$ 的极限。`,
    hint: m`同一软转折点附近，衰减指数波连接 $2\sin(u+\pi/4)$，增长指数波连接 $\cos(u+\pi/4)$，$u$ 为向允许侧量得的正作用量相位。`,
    parts: [
      part('（a）右侧连接及两支传播',
        [4,m`令 $w=\hbar^{-1}\int_{x_2}^x p\,dx$，右行出射振荡因子 $Fe^{iw}=Fe^{-i\pi/4}[\cos(w+\pi/4)+i\sin(w+\pi/4)]$。因此在以 $x_2$ 为起点、向左量取的禁阻相位 $\bar v$ 中，增长、衰减指数系数分别为 $Fe^{-i\pi/4}$、$(i/2)Fe^{-i\pi/4}$。`],
        [4,m`改用从 $x_1$ 向右的禁阻相位 $v=\hbar^{-1}\int_{x_1}^x|p|dx$，则 $\bar v=\gamma-v$。禁阻波写作 $(Ce^v+De^{-v})/\sqrt{|p|}$，其中 $C=(i/2)Fe^{-i\pi/4}e^{-\gamma}$、$D=Fe^{-i\pi/4}e^\gamma$。`],
      ),
      part('（b）左侧连接和透射率',
        [4,m`在左允许区令 $u=\hbar^{-1}\int_x^{x_1}p\,dx$，右行入射对应 $e^{-iu}$。连接给 $C\cos(u+\pi/4)+2D\sin(u+\pi/4)$，其中 $e^{-iu}$ 的系数为 $A=e^{-i\pi/4}(C/2+iD)$。`],
        [4,m`代入得 $A=F(e^\gamma+e^{-\gamma}/4)$，因此这一 WKB 连接近似给 $T=(e^\gamma+e^{-\gamma}/4)^{-2}$。当 $\gamma\gg1$ 时还原 $e^{-2\gamma}$。同法得反射率 $R=(e^\gamma-e^{-\gamma}/4)^2/(e^\gamma+e^{-\gamma}/4)^2$，满足 $R+T=1$。`],
      ),
    ],
  },
  {
    id: 'g09-u12', chapter: 'g09', topic: '半谐振子第三能级的 WKB 数值比较', difficulty: '挑战', type: 'written',
    source: source('9.12', 322),
    prompt: m`半谐振子在 $x\ge0$ 的势为 $m\omega^2x^2/2$，在 $x=0$ 设硬壁。按 $n=1,2,\ldots$ 计能级。
（a）写出 $n=3$ 的归一化精确波函数和 WKB 允许区、禁阻区、转折点补片的公式，采用 $\xi=x/\sqrt{\hbar/(m\omega)}$。
（b）选择补片的工作区间，数值归一化拼接波函数，画在同一坐标系，比较两者的节点、转折点和尾部。给出至少一组可用于复算的参数或采样值。`,
    hint: m`半谐振子的第 3 态对应完整谐振子的第 5 个激发态。用 $\operatorname{Ai}$ 的渐近振幅匹配禁阻区 WKB 的衰减分支。`,
    parts: [
      part('（a）精确与半经典表达式',
        [4,m`在无量纲坐标 $\xi$ 下，$E/(\hbar\omega)=11/2$，转折点 $X=\sqrt{11}$。奇函数截取到正半轴后须乘 $\sqrt2$。精确的无量纲归一化函数为 $\chi_{\rm ex}=\sqrt2\,\pi^{-1/4}(2^5 5!)^{-1/2}H_5(\xi)e^{-\xi^2/2}$，$H_5=32\xi^5-160\xi^3+120\xi$。`],
        [4,m`取禁阻侧未归一化系数为 1。允许侧为 $2(11-\xi^2)^{-1/4}\sin[S(\xi)+\pi/4]$，$S=\int_\xi^X\sqrt{11-u^2}\,du$。禁阻侧为 $(\xi^2-11)^{-1/4}e^{-K(\xi)}$，$K=\int_X^\xi\sqrt{u^2-11}\,du$。`],
        [3,m`令 $\alpha=(2X)^{1/3}$。线性化给艾里变量 $z=\alpha(\xi-X)$。由 $p_{\rm forb}\simeq\alpha\sqrt z$ 和 $\operatorname{Ai}(z)\sim z^{-1/4}e^{-2z^{3/2}/3}/(2\sqrt\pi)$，补片为 $2\sqrt{\pi/\alpha}\operatorname{Ai}(z)$。`],
      ),
      part('（b）补片、数值归一化与比较',
        [4,m`一个可复算的选择是 $d=|\xi-X|\le0.5$ 用艾里式，$d\ge1$ 用 WKB。中间以 $u=2(d-0.5)$、$w=3u^2-2u^3$，取 $(1-w)\chi_{\rm Ai}+w\chi_{\rm WKB}$，保证在拼接端点连续且斜率连续。`],
        [4,m`对拼接函数的模平方在 $[0,12]$ 分段积分，获得单位范数的乘子约 $0.56696$，更远尾部可忽略。采样 $(\xi,\chi_{\rm ex},\chi_{\rm app})$ 可用 $(1,-0.08318,-0.07891)$、$(2,-0.03712,-0.05388)$、$(X,0.51860,0.52056)$、$(4,0.13231,0.13980)$、$(5,0.00515,0.00524)$。绘图时用相同纵轴和整体符号。`],
        [3,m`两条曲线在墙处均为零，正半轴的两个内节点位置相近。艾里补片使转折点保持有限，禁阻尾部随 $\xi$ 很快变小。一例数值内积为 $0.99987$，节点附近的相对误差仍会比整体重叠误差大。补片宽度是数值选择，变化后应重新归一化。`],
      ),
    ],
  },
  {
    id: 'g09-u14', chapter: 'g09', topic: '双曲正割势阱的 WKB 束缚能', difficulty: '挑战', type: 'written',
    source: source('9.14', 322),
    prompt: m`对 $V(x)=-(\hbar^2\alpha^2/m)\operatorname{sech}^2(\alpha x)$，$\alpha>0$，计算 WKB 束缚态能量并与精确结果 $-\hbar^2\alpha^2/(2m)$ 比较。
（a）求转折点及允许区作用量。
（b）确定允许的量子数及 WKB 能量，估计误差。`,
    hint: m`令 $U=\hbar^2\alpha^2/m$、$E=-bU$，再取 $y=\tanh(\alpha x)$ 和 $y=\sqrt{1-b}\sin\theta$。`,
    parts: [
      part('（a）作用量积分',
        [3,m`令 $0<b<1$。转折点满足 $\operatorname{sech}^2(\alpha x_t)=b$，在变量 $y=\tanh(\alpha x)$ 下是 $\pm c$，$c=\sqrt{1-b}$。作用量为 $\frac{2\sqrt{2mU}}{\alpha}\int_0^c\frac{\sqrt{c^2-y^2}}{1-y^2}dy$。`],
        [4,m`再令 $y=c\sin\theta$，被积比值变为 $1-b/(1-c^2\sin^2\theta)$。用 $t=\tan\theta$ 得 $\int_0^{\pi/2}d\theta/(1-c^2\sin^2\theta)=\pi/(2\sqrt b)$，所以 $S=\frac{\pi\sqrt{2mU}}{\alpha}(1-\sqrt b)$。`],
      ),
      part('（b）能级和比较',
        [4,m`双软转折点条件 $S=(n-1/2)\pi\hbar$ 给 $\sqrt b=1-(n-1/2)/\sqrt2$。$n$ 从 1 编号，右边必须为正，因此只有 $n=1$。`],
        [3,m`$E_{\rm WKB}=-U(1-1/(2\sqrt2))^2=-U(9/8-1/\sqrt2)\simeq-0.418U$，精确为 $-0.500U$。两者都给一个束缚态，WKB 束缚能绝对值约偏小 $16\%$。`],
      ),
    ],
  },
  {
    id: 'g09-u17', chapter: 'g09', topic: '对称双井的隧穿劈裂与布居振荡', difficulty: '挑战', type: 'written',
    source: source('9.17', 323),
    prompt: m`设对称双井的中心势垒高于能量 $E$，右井两转折点为 $0<x_1<x_2$。记 $\theta=\hbar^{-1}\int_{x_1}^{x_2}p\,dx$、$\Phi=\hbar^{-1}\int_{-x_1}^{x_1}|p|\,dx$。
（a）从 $x>x_2$ 的衰减波出发，给出 $x>x_2$、$x_1<x<x_2$、$0<x<x_1$ 的 WKB 形式，并用中心的偶、奇边界条件量子化。
（b）求 $\Phi\gg1$ 时两支相位的偏移。若两井为 $V(x)=m\omega^2(|x|-a)^2/2$，画势形并求两能量。
（c）单井初态由等幅的偶、奇波叠加构成，求左右隧穿往返周期。
（d）对上述抛物线双井计算 $\Phi$，并取 $E\ll V(0)$ 的极限。`,
    hint: m`先从 $x_2$ 匹配成正弦。在 $x_1$ 用从该点量起的相位把正弦拆成两支。中心处可取 $\psi'(0)=0$ 或 $\psi(0)=0$。`,
    parts: [
      part('（a）连接公式与宇称量子化',
        [4,m`令 $I_2(x)=\hbar^{-1}\int_{x_2}^x |p|dx$（外侧），外侧解为 $D e^{-I_2}/\sqrt{|p|}$。允许区令 $u=\hbar^{-1}\int_{x_1}^x p\,dx$，从右端连接得 $2D\sin(\theta-u+\pi/4)/\sqrt p$。`],
        [4,m`$\sin(\theta-u+\pi/4)=\cos\theta\cos(u+\pi/4)+\sin\theta\sin(u+\pi/4)$。在内侧令 $v=\hbar^{-1}\int_x^{x_1}|p|dx$，由连接式得 $\psi=D[2\cos\theta\,e^v+\sin\theta\,e^{-v}]/\sqrt{|p|}$。`],
        [4,m`$v(0)=\Phi/2$。奇态要求分子为零，给 $\tan\theta=-2e^\Phi$。偶态在 WKB 主阶令指数导数相消，给 $\tan\theta=+2e^\Phi$。平滑偶势的中心振幅导数为零。对下文有尖点的双抛物线，这里采用同一主阶匹配。`],
      ),
      part('（b）成对能级',
        [3,m`写 $\theta=(n+1/2)\pi+\epsilon$，有 $\tan\theta\simeq-1/\epsilon$。因此 $\theta_\pm\simeq(n+1/2)\pi\mp e^{-\Phi}/2$，上标 $+$ 指偶态。`],
        [4,m`双抛物线有在 $\pm a$ 的两个零势井底，中心高度为 $m\omega^2 a^2/2$，两外侧向上增大。对右井用 $x-a$ 平移后，允许区作用量正是整段谐振子积分 $\pi E/\omega$。代回 $\theta=\pi E/(\hbar\omega)$，得 $E_n^\pm\simeq\hbar\omega(n+1/2)\mp \frac{\hbar\omega}{2\pi}e^{-\Phi}$。偶态更低。`],
      ),
      part('（c）相对相位和振荡',
        [3,m`选取整体符号使 $|L\rangle=(|+\rangle+|-\rangle)/\sqrt2$、$|R\rangle=(|+\rangle-|-\rangle)/\sqrt2$。从左井出发时，两分支积累相对相位 $\Delta E\,t/\hbar$，于是右井布居为 $\sin^2(\Delta E\,t/(2\hbar))$。`],
        [3,m`一整次往返要求相对相位变化 $2\pi$，周期 $T=2\pi\hbar/\Delta E=(2\pi^2/\omega)e^\Phi$。从右井出发给相同周期。`],
      ),
      part('（d）中央势垒作用量',
        [4,m`记 $d=\sqrt{2E/(m\omega^2)}<a$，内转折点 $x_1=a-d$。利用偶性和变量 $u=a-x$，$\Phi=(2m\omega/\hbar)\int_d^a\sqrt{u^2-d^2}du$，即 $(m\omega/\hbar)[a\sqrt{a^2-d^2}-d^2\ln((a+\sqrt{a^2-d^2})/d)]$。`],
        [2,m`当 $d/a\to0$，第一项趋于 $a^2$，对数乘 $d^2$ 趋于零，故 $\Phi\sim m\omega a^2/\hbar$。适用区间内，劈裂指数小而周期指数大。`],
      ),
    ],
  },
  {
    id: 'g09-u18', chapter: 'g09', topic: '斯塔克效应模型中的场致隧穿', difficulty: '挑战', type: 'written',
    source: source('9.18', 325),
    prompt: m`宽 $2a$、深 $V_0$ 的方阱位于 $-a<x<a$，外势原为零。加上均匀弱场使势能多出 $-\alpha x$，$\alpha=eE_{\rm ext}>0$。
（a）用深阱近似求基态离阱底的高度，并描述总势草图。
（b）估算向右逃逸的 WKB 指数 $\gamma$ 与平均逃逸时间。
（c）取 $V_0=20\,\mathrm{eV}$、$a=10^{-10}\,\mathrm m$、$E_{\rm ext}=7\times10^6\,\mathrm{V/m}$ 代入电子质量和电荷，比较宇宙年龄的量级。`,
    hint: m`模型把右侧阱边到线性势交点视为三角势垒。比较极大数值时使用 $\log_{10}\tau$。`,
    parts: [
      part('（a）基态与势形',
        [3,m`深阱内近似无限阱。宽 $2a$ 给离底能量 $\epsilon_0=\pi^2\hbar^2/(8ma^2)$，相对阱外原势能的能量为 $E\simeq-V_0+\epsilon_0$。对称基态的线性扰动一阶能移为零。`],
        [3,m`叠加外场后，内外三段势均向右下降，$x=-a$ 下降一阶，$x=a$ 上升一阶。右侧阱外势 $-\alpha x$ 在 $x_b=(V_0-\epsilon_0)/\alpha$ 降到能量线，禁阻区是 $a<x<x_b$。`],
      ),
      part('（b）作用量与尝试频率',
        [4,m`对右壁积分得 $\gamma=\frac{\sqrt{2m}}{\hbar}\int_a^{x_b}\sqrt{V_0-\epsilon_0-\alpha x}\,dx=\frac{2\sqrt{2m}}{3\alpha\hbar}(V_0-\epsilon_0-\alpha a)^{3/2}$。深阱、弱场近似给 $\gamma\simeq\sqrt{8mV_0^3}/(3\alpha\hbar)$。`],
        [3,m`以 $v\simeq\sqrt{2\epsilon_0/m}=\pi\hbar/(2ma)$ 估计阱内速度。同一侧两次碰壁之间走 $4a$，所以 $\tau\simeq(4a/v)e^{2\gamma}=(8ma^2/(\pi\hbar))e^{2\gamma}$。`],
      ),
      part('（c）数值和适用性',
        [3,m`代入题中常数，教材主阶近似给 $\gamma\simeq4.36\times10^4$、前因子约 $2.20\times10^{-16}\,\mathrm s$，即 $\log_{10}(\tau/\mathrm{yr})\simeq3.79\times10^4$，远大于宇宙年龄的对数约 10。`],
        [3,m`这些数下无限阱估计的 $\epsilon_0\simeq9.4\,\mathrm{eV}$，相对 $20\,\mathrm{eV}$ 并不很小。保留 $\epsilon_0$ 会明显改变巨大指数的数值，但指数仍达万量级。因此这里能可靠读出的只是普通实验时间内隧穿极小这一数量级结论。`],
      ),
    ],
  },
  {
    id: 'g09-u19', chapter: 'g09', topic: '圆柱倾倒模型的隧穿时间数量级', difficulty: '进阶', type: 'written',
    source: source('9.19', 325),
    prompt: m`把一罐装满的饮料近似成质量 $m$、半径 $R$、高 $h$ 的均匀圆柱。记其倾斜时质心相对于竖直平衡的增高为 $x$，有效势为 $mgx$，临界高度 $x_0=\sqrt{R^2+(h/2)^2}-h/2$。
（a）令有效入射能量为零，求从 $0$ 到 $x_0$ 的 WKB 指数。
（b）取 $m=0.355\,\mathrm{kg}$、$R=0.033\,\mathrm m$、$h=0.12\,\mathrm m$、$T=293\,\mathrm K$，由 $mv^2=k_{\rm B}T$ 估算尝试速度及隧穿时间的数量级。`,
    hint: m`用 $2x_0/v$ 作为尝试时间的粗略尺度。该前因子在以年为单位取对数后远小于势垒指数。`,
    parts: [
      part('（a）重力势垒的指数',
        [2,m`$x_0$ 是质心恰过支撑边缘时的最高点。按题设的平移质量模型，$|p|=\sqrt{2m\,mgx}=m\sqrt{2gx}$。`],
        [3,m`所以 $\gamma=\hbar^{-1}\int_0^{x_0}|p|dx=2m\sqrt{2g}\,x_0^{3/2}/(3\hbar)$，透射因子为 $e^{-2\gamma}$。这里 $x$ 为质心高度增量。`],
      ),
      part('（b）数值数量级',
        [3,m`题设几何给 $x_0\simeq8.48\times10^{-3}\,\mathrm m$。热尺度给 $v=\sqrt{k_{\rm B}T/m}\simeq1.07\times10^{-10}\,\mathrm{m/s}$，而 $mgx_0\simeq0.0295\,\mathrm J$，远大于 $k_{\rm B}T$。`],
        [4,m`$\gamma\simeq7.75\times10^{30}$，故 $\log_{10}(\tau/\mathrm{yr})\simeq 2\gamma/\ln10\simeq6.73\times10^{30}$。前因子 $2x_0/v$ 约 $5$ 年，对这个对数几乎没有影响。转动惯量和环境耦合都未进入该模型，此数值只用来说明量级。`],
      ),
    ],
  },
  {
    id: 'g09-u20', chapter: 'g09', topic: '高于势垒时的半经典反射', difficulty: '挑战', type: 'written',
    source: source('9.20', 325),
    prompt: m`粒子能量 $E$ 高于对称势垒峰值 $V_0>0$。半经典指数由 $R\simeq e^{-2\lambda}$、$\lambda=(2/\hbar)\int_0^{y_0}p(iy)\,dy$ 给出，其中 $p(iy_0)=0$。
（a）如在平坦的接头把实轴 WKB 行波匹配到两侧自由波，说明为何领先近似得到 $R=0$。
（b）对 $V(x)=V_0\operatorname{sech}^2(x/a)$ 求 $\lambda$。
（c）对 $V(x)=V_0/[1+(x/a)^2]$，用完全椭圆积分写 $\lambda$。描述这些势及反射曲线的形状。`,
    hint: m`（b）令 $s=\sin(y/a)$。（c）令 $s=y/a$。两种情形上限都化为 $c=\sqrt{1-V_0/E}$，随后用 $s=c\sin\theta$。`,
    parts: [
      part('（a）实轴行波近似的局限',
        [3,m`在允许区取两支 $p^{-1/2}e^{\pm i\int p/\hbar}$。题设把两端接到 $V=0$ 的平坦区域，端点处 $p$ 与自由动量一致，主阶导数为 $\pm ip/\hbar$ 乘相应分量。`],
        [3,m`在右端，函数与导数匹配给入向分量为零。这个分量的系数在主阶 WKB 沿允许区保持为零，故左端也只有入射波。真实势的反射超出这种实轴主阶，复转折点可给出指数小的量。`],
      ),
      part('（b）双曲正割势垒',
        [4,m`设 $r=V_0/E$、$c=\sqrt{1-r}$。在 $x=iy$ 有 $V=V_0\sec^2(y/a)$，转折点满足 $\sin(y_0/a)=c$。以 $s=\sin(y/a)$，被积项变为 $\lambda=(2a\sqrt{2mE}/\hbar)\int_0^c\sqrt{c^2-s^2}\,ds/(1-s^2)$。`],
        [4,m`取 $s=c\sin\theta$ 后，积分等于 $\int_0^{\pi/2}[1-r/(1-c^2\sin^2\theta)]d\theta=(\pi/2)(1-\sqrt r)$。因此 $\lambda=(\pi a/\hbar)(\sqrt{2mE}-\sqrt{2mV_0})$。`],
      ),
      part('（c）洛伦兹形势垒和能量趋势',
        [4,m`此时 $V(iy)=V_0/(1-s^2)$，$s=y/a$，转折点仍在 $s=c$。换 $s=c\sin\theta$ 后，积分为 $c^2\int_0^{\pi/2}\cos^2\theta/\sqrt{1-c^2\sin^2\theta}\,d\theta=\mathrm E(c)-r\,\mathrm K(c)$。这里 $\mathrm K,\mathrm E$ 分别定义为完全椭圆积分的逆平方根与平方根积分，模数为 $c$。`],
        [3,m`所以 $\lambda=2a\sqrt{2mE}[\mathrm E(c)-r\,\mathrm K(c)]/\hbar$。两种势均是中心峰，双曲正割势的远尾指数衰减，洛伦兹势远尾按 $1/x^2$。能量增加使复路径上的动量与积分区间增大，$R$ 下降。接近垒顶时两式外推至 $R\to1$，但主指数近似在该处不宜定量使用。`],
      ),
    ],
  },
  {
    id: 'g09-u21', chapter: 'g09', topic: '从伽莫夫模型到半衰期图的斜率', difficulty: '进阶', type: 'written',
    source: source('9.21', 326),
    prompt: m`伽莫夫模型写作 $\tau\simeq(2r_1/v)\exp[2K_1Z/\sqrt E-2K_2\sqrt{Zr_1}]$，$K_1=1.980\sqrt{\mathrm{MeV}}$。
（a）对同一元素的同位素序列，估计 $\log_{10}(\tau_{1/2}/\mathrm{yr})$ 对 $1/\sqrt{E/\mathrm{MeV}}$ 的斜率。
（b）以近似的图上读数比较铀系与钍系。图 9.6 中可用铀线两点 $(E,\log_{10}(\tau_{1/2}/\mathrm{yr}))\simeq(4.3,9.6),(6.8,-4.8)$，钍线约 $(4.1,10.2),(6.5,-4.2)$。约定 $Z$ 为衰变后子核电荷数。`,
    hint: m`半衰期为 $\tau\ln2$。先换成自然对数，再除以 $\ln10$。作图横坐标的数值虽然标能量，其位置按能量平方根的倒数排布。`,
    parts: [
      part('（a）指数决定斜率',
        [3,m`记 $X=1/\sqrt{E/\mathrm{MeV}}$。取十进对数得到 $\log_{10}\tau_{1/2}=[2(1.980)Z/\ln10]X$ 加上随 $r_1,v$ 缓慢变化的项。年与秒的转换和 $\ln2$ 只移动截距。`],
        [3,m`铀系子核 $Z=90$，预测斜率约 $154.8$。钍系子核 $Z=88$，预测约 $151.3$。`],
      ),
      part('（b）图上有限差分',
        [3,m`铀线的读图斜率约 $14.4/(1/\sqrt{4.3}-1/\sqrt{6.8})\simeq145$；钍线约 $14.4/(1/\sqrt{4.1}-1/\sqrt{6.5})\simeq142$。`],
        [2,m`粗略读图给出几至十个百分点的差别。首项预测的主趋势与两条线相符。选择图上其他点会改变近似差值，核半径、子核反冲与速度的缓慢变化也会贡献剩余偏差。`],
      ),
    ],
  },
  {
    id: 'g10-u01', chapter: 'g10', topic: '经典卢瑟福散射的角分布', difficulty: '挑战', type: 'written',
    source: source('10.1', 329),
    prompt: m`动能为 $E>0$、质量为 $m$、电荷为 $q_1$ 的粒子受到固定重粒子 $q_2$ 的排斥库仑势 $V(r)=C/r$，$C=q_1q_2/(4\pi\varepsilon_0)>0$。
（a）由经典轨道推出碰撞参数 $b$ 与偏转角 $\theta$ 的关系。
（b）求微分截面。
（c）用小角阈值检查总截面是否有限。`,
    hint: m`轨道方程可用 $u=1/r$ 求解。相对最近点方向，两支无穷远渐近线的极角为 $\pm\phi_\infty$，偏转角是 $\pi-2\phi_\infty$。`,
    parts: [
      part('（a）从双曲线轨道到碰撞参数',
        [4,m`角动量 $L=mv_\infty b$。Binet 方程 $u''+u=-mC/L^2$ 的解可写为 $u=(mC/L^2)(e\cos\phi-1)$，最近点取 $\phi=0$。将此解代入能量守恒给 $e^2=1+2EL^2/(mC^2)$。`],
        [4,m`在 $r\to\infty$，$\cos\phi_\infty=1/e$，故 $\cot(\theta/2)=\tan\phi_\infty=\sqrt{e^2-1}=2Eb/C$。整理得 $b=(C/(2E))\cot(\theta/2)$。`],
      ),
      part('（b）由碰撞参数计算微分截面',
        [3,m`入射环面积为 $2\pi b|db|$，出射立体角环为 $2\pi\sin\theta\,d\theta$，相除得 $D(\theta)=b|\partial_\theta b|/\sin\theta$。`],
        [3,m`$|db/d\theta|=(C/(4E))\csc^2(\theta/2)$。结合 $\sin\theta=2\sin(\theta/2)\cos(\theta/2)$ 得 $D(\theta)=[C/(4E\sin^2(\theta/2))]^2$。`],
      ),
      part('（c）前向发散',
        [3,m`只数 $\theta\ge\theta_{\min}$ 的事件，允许的碰撞参数为 $b\le b(\theta_{\min})$，所以 $\sigma(\theta_{\min})=\pi(C/(2E))^2\cot^2(\theta_{\min}/2)$。`],
        [2,m`当 $\theta_{\min}\to0$，截面按 $\theta_{\min}^{-2}$ 发散。这来自长程库仑势使任意大的碰撞参数仍有极小偏转。背散射方向本身是有限的。`],
      ),
    ],
  },
  {
    id: 'g10-u02', chapter: 'g10', topic: '一维和二维散射的远场波', difficulty: '基础', type: 'written',
    source: source('10.2', 330),
    prompt: m`三维局域散射势的远场出射部分按 $e^{ikr}/r$ 衰减。
（a）从左入射的一维问题，分别写出势区左右的渐近形式，定义反射与透射振幅。
（b）二维问题以 $x$ 方向入射，求出射部分的径向尺度并写出渐近形式。用概率流解释与三维的差异。`,
    hint: m`单位角度的远场弧长与 $r$ 成正比，穿过它的散射概率流在自由传播区保持恒定。`,
    parts: [
      part('（a）一维的左右行波',
        [2,m`对同一左右波数 $k$，势区远左写 $A(e^{ikx}+r e^{-ikx})$，远右写 $At e^{ikx}$。$r$、$t$ 分别是相对同一个入射振幅的反射、透射振幅。`],
        [2,m`自由行波的流为速度 $\hbar k/m$ 乘密度。两侧速度相同，故 $R=|r|^2$、$T=|t|^2$。一维没有随距离增加的径向角面积来稀释波。`],
      ),
      part('（b）二维的柱面扩展',
        [3,m`半径 $r$ 的圆弧 $r\,d\theta$ 上，固定角带的远场流为 $j_r r\,d\theta$。向外波的 $j_r$ 主要正比于波函数模平方，所以振幅须按 $r^{-1/2}$ 衰减。`],
        [2,m`故 $\psi(r,\theta)\sim A[e^{ikx}+f(\theta)e^{ikr}/\sqrt r]$。三维角元对应面积 $r^2d\Omega$，其振幅因而为 $1/r$，与球面扩展相符。`],
      ),
    ],
  },
  {
    id: 'g10-u05', chapter: 'g10', topic: '硬壁前吸引层的全反射相移', difficulty: '挑战', type: 'written',
    source: source('10.5', 336),
    prompt: m`粒子从左边入射，在 $x<-a$ 自由，$-a\le x\le0$ 有吸引势 $-V_0$，$x>0$ 是无限硬壁，$0<E<V_0$。令 $k=\sqrt{2mE}/\hbar$、$q=\sqrt{2m(E+V_0)}/\hbar$。
（a）求 $Ae^{ikx}$ 对应的反射波，证明全反射。
（b）以 $B/A=-e^{2i\delta}$ 定义相移，求深阱极限的近似，并说明共振附近需要检查什么条件。`,
    hint: m`选吸引层内的波函数 $C\sin(-qx)$，先计算它在 $-a$ 处的对数导数。`,
    parts: [
      part('（a）边界匹配和流',
        [3,m`左侧为 $Ae^{ikx}+Be^{-ikx}$，内层 $C\sin(-qx)$ 自动满足 $\psi(0)=0$。内层在 $-a$ 处的对数导数是 $-q\cot(qa)$。`],
        [4,m`令 $L=q\cot(qa)$，连续匹配等价于 $ik(Ae^{-ika}-Be^{ika})=-L(Ae^{-ika}+Be^{ika})$。因此 $B/A=e^{-2ika}(k-iL)/(k+iL)$，在内侧节点处可取连续极限。`],
        [2,m`$k,L$ 为实数，分子分母模相等，故 $|B|=|A|$ 且反射概率为 1。硬壁处没有流逸出。`],
      ),
      part('（b）相移和深阱近似',
        [3,m`在实 $L\ne0$ 的区间可用 $B/A=-e^{-2ika}(L+ik)/(L-ik)$，于是 $\delta=-ka+\arctan(k/L)$，模 $\pi$ 定义。若 $|L|\gg k$，则 $\delta\simeq-ka$。`],
        [3,m`$E\ll V_0$ 通常使 $q\gg k$，但还需 $\cot(qa)$ 未接近零。靠近 $qa=(n+1/2)\pi$，$L$ 可与 $k$ 同量级，反射概率仍为 1，相移会偏离 $-ka$。在 $L=0$ 时，原反射式给 $Be^{2ika}/A=1$。`],
      ),
    ],
  },
  {
    id: 'g10-u06', chapter: 'g10', topic: '硬球边界给出的分波相移', difficulty: '进阶', type: 'written',
    source: source('10.6', 336),
    prompt: m`半径为 $a$ 的球内是无限高势，球外为自由区。记球贝塞尔、球诺伊曼函数为 $j_l,n_l$。
（a）把外部径向解写成相移形式，并用 $r=a$ 的边界求各 $\delta_l$。
（b）单独核对 $l=0$ 并写出低能截面。`,
    hint: m`$j_l$ 的远场是 $\sin(kr-l\pi/2)/(kr)$，$n_l$ 的远场带负余弦。`,
    parts: [
      part('（a）分波的边界方程',
        [3,m`外部取 $R_l=C_l[j_l(kr)\cos\delta_l-n_l(kr)\sin\delta_l]$。远处合成为 $C_l\sin(kr-l\pi/2+\delta_l)/(kr)$，因此 $\delta_l$ 的符号与定义一致。`],
        [3,m`令 $R_l(a)=0$ 得 $\tan\delta_l=j_l(ka)/n_l(ka)$。若分母为零，可用原三角方程确定相移，模 $\pi$ 的歧义不会改变截面。分波振幅可写为 $e^{i\delta_l}\sin\delta_l/k$。`],
      ),
      part('（b）零角动量及低能结果',
        [3,m`$j_0(x)=\sin x/x$，$n_0(x)=-\cos x/x$，因此 $\delta_0=-ka$ 模 $\pi$。直接用 $u_0\propto\sin[k(r-a)]$ 也给相同结果。`],
        [3,m`当 $ka\ll1$，高分波的 $j_l/n_l=O((ka)^{2l+1})$，故 $s$ 波主导。于是 $\sigma\simeq(4\pi/k^2)\sin^2(ka)\to4\pi a^2$。`],
      ),
    ],
  },
  {
    id: 'g10-u07', chapter: 'g10', topic: 'δ 球壳的有限能量 s 波相移', difficulty: '进阶', type: 'written',
    source: source('10.7', 337),
    prompt: m`质量 $m$ 粒子的中心势为 $V(r)=\alpha\delta(r-a)$，$\alpha,a>0$。考虑任意 $k>0$ 的 $l=0$ 分波，要求约化波函数 $u(0)=0$。令 $\beta=2m\alpha a/\hbar^2$。
（a）用跨壳匹配求 $\delta_0(k)$。
（b）取 $ka\ll1$ 的极限，并解释 $ka$ 恰为 $\pi$ 的整数倍时如何理解答案。`,
    hint: m`内外可取 $\sin(kr)$ 和 $\sin(kr+\delta_0)$。导数跳变先除以共同边界值，最后把答案整理成 $\tan\delta_0$ 的形式。`,
    parts: [
      part('（a）跨壳跳变得到相移',
        [3,m`内侧 $u=A\sin kr$ 自动满足原点条件，外侧 $u=B\sin(kr+\delta_0)$。对于非零边界值，$[u'(a^+)-u'(a^-)]/u(a)=\beta/a$ 给 $x[\cot(x+\delta_0)-\cot x]=\beta$，其中 $x=ka$。`],
        [4,m`由 $\cot(x+\delta)-\cot x=-\csc^2x/(\cot x+\cot\delta)$ 得 $\cot\delta_0=-\cot x-x/(\beta\sin^2x)$。等价地 $\tan\delta_0=-\beta\sin^2 x/(x+\beta\sin x\cos x)$，相移可按连续性选支。`],
      ),
      part('（b）低能与节点极限',
        [3,m`$x\ll1$ 时 $\sin x\simeq x,\cos x\simeq1$，故 $\delta_0\simeq-\beta ka/(1+\beta)$。散射长度 $-\delta_0/k$ 回到 $a\beta/(1+\beta)$。`],
        [2,m`当 $ka=n\pi$（$n\ge1$），无扰动的 $s$ 波在壳处有节点，导数跳变右端为零。它可直接延续为自由正弦，故该分波 $\delta_0=0$ 模 $\pi$。此结论也可从整理后的正切式连续取极限。`],
      ),
    ],
  },
  {
    id: 'g10-u08', chapter: 'g10', topic: '三维出射亥姆霍兹格林函数的验证', difficulty: '进阶', type: 'written',
    source: source('10.8', 340),
    prompt: m`直接验证 $G(\mathbf r)=-e^{ikr}/(4\pi r)$ 满足 $(\nabla^2+k^2)G=\delta^3(\mathbf r)$。
（a）检查 $r>0$；
（b）确定原点处分布源的系数，说明出射条件。`,
    hint: m`在小球内积分，拉普拉斯项可化成球面的法向导数通量。$G$ 在原点的最强奇性与 $-1/(4\pi r)$ 相同。`,
    parts: [
      part('（a）源点以外的齐次方程',
        [2,m`任一径向函数在 $r>0$ 满足 $\nabla^2G=(rG)''/r$。由于 $(rG)''=-k^2(rG)$，球外确有 $(\nabla^2+k^2)G=0$。`],
        [2,m`采用时间因子 $e^{-iEt/\hbar}$ 时，$e^{ikr}/r$ 的相位沿 $r$ 向外传播。因而选的是出射格林函数。`],
      ),
      part('（b）原点的单位分布源',
        [3,m`在 $r=\epsilon$ 上，$G'_\epsilon=e^{ik\epsilon}(1-ik\epsilon)/(4\pi\epsilon^2)$，故通量 $4\pi\epsilon^2G'_\epsilon\to1$。小球内 $\int k^2G\,d^3r=O(\epsilon^2)$，极限为零。`],
        [3,m`更严格地，和光滑测试函数一起积分时，表面通量项乘测试函数在原点的值。另一边界项含 $G\sim1/\epsilon$、测试函数有限导数和面积 $O(\epsilon^2)$，因此消失。剩余作用正是 $\delta^3$。`],
      ),
    ],
  },
  {
    id: 'g10-u09', chapter: 'g10', topic: '库仑基态代入积分薛定谔方程', difficulty: '挑战', type: 'written',
    source: source('10.9', 340),
    prompt: m`氢样点核势 $V=-C/r$，令 $\kappa=mC/\hbar^2$、$E=-\hbar^2\kappa^2/(2m)$。验证 $\psi=N e^{-\kappa r}$ 满足束缚态积分方程
$$
\psi(\mathbf r)=-\frac{m}{2\pi\hbar^2}\int \frac{e^{-\kappa|\mathbf r-\mathbf r'|}}{|\mathbf r-\mathbf r'|}\,V(\mathbf r')\psi(\mathbf r')\,d^3r'.
$$
（a）将积分写成两份相同核的卷积并计算。
（b）核对系数与边界条件。`,
    hint: m`用不带归一化前因子的变换 $\widetilde{e^{-\kappa r}/r}=4\pi/(q^2+\kappa^2)$。卷积的变换可由这个式子对 $\kappa$ 求导写出。`,
    parts: [
      part('（a）卷积化简',
        [4,m`取 $Y_\kappa(r)=e^{-\kappa r}/r$。$V\psi=-CN Y_\kappa$，故积分右端为 $mCN (Y_\kappa*Y_\kappa)/(2\pi\hbar^2)$。变换中 $(\widetilde Y_\kappa)^2=16\pi^2/(q^2+\kappa^2)^2$。`],
        [4,m`$\partial_\kappa \widetilde Y_\kappa=-8\pi\kappa/(q^2+\kappa^2)^2$，因此 $(\widetilde Y_\kappa)^2=-(2\pi/\kappa)\partial_\kappa\widetilde Y_\kappa$。变回实空间，$Y_\kappa*Y_\kappa=(2\pi/\kappa)e^{-\kappa r}$。`],
      ),
      part('（b）系数和束缚态条件',
        [3,m`乘回系数得到 $(mC/(\hbar^2\kappa))N e^{-\kappa r}=\psi(\mathbf r)$，正好用到 $\kappa=mC/\hbar^2$。$k=i\kappa$ 对应负能量，出射核延拓为衰减核。`],
        [2,m`边界要求 $\psi$ 在原点有限、无穷远衰减。整空间的自由齐次项若同时正则和平方可积，只能为零，因此束缚态方程没有入射平面波。`],
      ),
    ],
  },
  {
    id: 'g10-u10', chapter: 'g10', topic: '有限半径软球的一阶玻恩振幅', difficulty: '进阶', type: 'written',
    source: source('10.10', 343),
    prompt: m`半径 $a$ 的软球内部势能为常数 $V_0$，球外为零。
（a）在一阶玻恩近似下求任意波数 $k$ 的散射振幅，令 $q=2k\sin(\theta/2)$。
（b）取低能极限，给出角分布与总截面的领先项。`,
    hint: m`中心势的一阶振幅是 $-\frac{2m}{\hbar^2q}\int_0^\infty rV(r)\sin(qr)dr$。先完成积分再展开。`,
    parts: [
      part('（a）有限半径的形状因子',
        [3,m`径向积分裁剪到 $[0,a]$。分部积分给 $\int_0^a r\sin(qr)dr=[\sin(qa)-qa\cos(qa)]/q^2$。`],
        [3,m`于是 $f_B(\theta)=-\frac{2mV_0}{\hbar^2q^3}[\sin(qa)-qa\cos(qa)]$。当 $q=0$ 时按连续极限解读，振幅保持有限。`],
      ),
      part('（b）长波极限',
        [3,m`令 $x=qa$，$\sin x-x\cos x=x^3/3+O(x^5)$。所以 $f_B\simeq-2mV_0a^3/(3\hbar^2)$，恰为低能球内势体积分所给的结果。`],
        [2,m`领先阶为各向同性，$D\simeq(2mV_0a^3/(3\hbar^2))^2$、$\sigma\simeq4\pi D$。需同时保持玻恩近似的弱散射条件。`],
      ),
    ],
  },
  {
    id: 'g10-u11', chapter: 'g10', topic: '汤川势玻恩积分的复数求法', difficulty: '基础', type: 'written',
    source: source('10.11', 343),
    prompt: m`在汤川势 $V(r)=\beta e^{-\mu r}/r$ 中，$\mu>0$。玻恩近似给 $f_B=-\frac{2m\beta}{\hbar^2q}\int_0^\infty e^{-\mu r}\sin(qr)dr$。
（a）用复指数或两次分部积分计算积分。
（b）把结果代回振幅，检查前向极限。`,
    hint: m`把正弦视为 $e^{iqr}$ 的虚部，$\mu>0$ 保证无穷远项消失。`,
    parts: [
      part('（a）复指数积分',
        [2,m`$\int_0^\infty e^{-(\mu-iq)r}dr=(\mu-iq)^{-1}$，因为 $\mu>0$。乘上共轭因子，将它写成 $(\mu+iq)/(\mu^2+q^2)$。`],
        [2,m`取虚部，所求正弦积分为 $q/(\mu^2+q^2)$。它与 $q$ 同号，且 $q\to0$ 时按 $q/\mu^2$ 缩放。`],
      ),
      part('（b）散射振幅',
        [2,m`代回得到 $f_B(\theta)=-2m\beta/[\hbar^2(\mu^2+q^2)]$，其中 $q=2k\sin(\theta/2)$。`],
        [2,m`尽管原式显式含 $1/q$，分子积分在 $q=0$ 线性归零，故前向振幅为 $-2m\beta/(\hbar^2\mu^2)$。$\mu$ 非零的屏蔽对这个有限值很重要。`],
      ),
    ],
  },
  {
    id: 'g10-u12', chapter: 'g10', topic: '汤川势的玻恩总截面和能量极限', difficulty: '进阶', type: 'written',
    source: source('10.12', 343),
    prompt: m`对汤川势 $V(r)=\beta e^{-\mu r}/r$（$\mu>0$），可用一阶振幅 $f_B=-2m\beta/[\hbar^2(\mu^2+4k^2\sin^2(\theta/2))]$。
（a）计算总截面并写成入射能量 $E$ 的函数。
（b）检查低能、高能及去屏蔽极限。`,
    hint: m`用 $u=\cos\theta$，则分母中 $4k^2\sin^2(\theta/2)=2k^2(1-u)$。`,
    parts: [
      part('（a）角积分与能量关系',
        [3,m`取 $C=4m^2\beta^2/\hbar^4$，有 $\sigma=2\pi C\int_{-1}^1[\mu^2+2k^2(1-u)]^{-2}du$。`],
        [4,m`积分给 $(2k^2)^{-1}[\mu^{-2}-(\mu^2+4k^2)^{-1}]=2/[\mu^2(\mu^2+4k^2)]$。结果 $\sigma=16\pi m^2\beta^2/[\hbar^4\mu^2(\mu^2+8mE/\hbar^2)]$。`],
      ),
      part('（b）三个极限',
        [3,m`在 $k/\mu\to0$，$\sigma\to16\pi m^2\beta^2/(\hbar^4\mu^4)=4\pi|f_B(0)|^2$，对应各向同性。固定屏蔽而 $k$ 增大时，$\sigma\propto k^{-2}\propto E^{-1}$。`],
        [2,m`固定 $k>0$，$\mu\to0^+$ 时总截面按 $\mu^{-2}$ 发散。原因是势趋向无屏蔽库仑势，前向方向的角积分不再可积。`],
      ),
    ],
  },
  {
    id: 'g10-u13', chapter: 'g10', topic: '球面 δ 壳的玻恩近似与分波结果比较', difficulty: '进阶', type: 'written',
    source: source('10.13', 343),
    prompt: m`对球壳势 $V(r)=\alpha\delta(r-a)$（$\alpha,a>0$），令 $\beta=2m\alpha a/\hbar^2$。
（a）在低能玻恩近似下求 $f(\theta)$、$d\sigma/d\Omega$ 和 $\sigma$。
（b）去掉低能限制，但仍使用一阶玻恩近似，求任意能量的振幅。
（c）将低能结果与分波法的 $f\simeq-a\beta/(1+\beta)$ 比较，说明何时一致。`,
    hint: m`在 $qa\ll1$ 时先把 $\sin(qr)/(qr)$ 取为 1，或者先完成 $\delta$ 积分再取极限。`,
    parts: [
      part('（a）低能玻恩结果',
        [3,m`低能下 $f_B\simeq-\frac{2m}{\hbar^2}\int r^2V(r)dr=-2m\alpha a^2/\hbar^2=-a\beta$，立体角不再出现。`],
        [2,m`振幅取模平方给 $d\sigma/d\Omega=a^2\beta^2$，在整个立体角积分得 $\sigma=4\pi a^2\beta^2$。`],
      ),
      part('（b）任意能量的一阶振幅',
        [3,m`使用 $q=2k\sin(\theta/2)$，球对称玻恩公式给 $f_B=-\frac{2m}{\hbar^2q}\int r\alpha\delta(r-a)\sin(qr)dr=-a\beta\,\sin(qa)/(qa)$。`],
        [2,m`对前向取 $\sin(qa)/(qa)\to1$。当 $ka\ll1$ 时全角范围均有 $qa\ll1$，所以恢复（a）。`],
      ),
      part('（c）与低能分波法的交集',
        [3,m`分波结果为 $-a\beta/(1+\beta)=-a\beta+a\beta^2+O(\beta^3)$。所以在 $ka\ll1$ 且 $|\beta|\ll1$ 时，最低阶振幅和最低非零阶截面都一致。`],
        [2,m`低能本身无法保证势弱。若 $\beta\to\infty$，分波振幅趋于 $-a$，玻恩表达却会无界增大，显示出超用弱散射展开的问题。`],
      ),
    ],
  },
  {
    id: 'g10-u14', chapter: 'g10', topic: '冲量近似何时重现卢瑟福偏转角', difficulty: '进阶', type: 'written',
    source: source('10.14', 345),
    prompt: m`质量 $m$、初速度 $v$ 的粒子在排斥势 $C/r$（$C>0$）中散射，碰撞参数为 $b$。
（a）按冲量近似把轨迹取为偏移 $b$ 的直线，求横向动量改变和偏转角。
（b）与精确库仑关系 $\cot(\theta/2)=2Eb/C$ 比较，找出一致的极限。`,
    hint: m`直线参数取 $x=vt$。由 $r^2=b^2+v^2t^2$ 求横向力，纵向力的时间积分为零。`,
    parts: [
      part('（a）直线轨迹上的冲量',
        [3,m`横向分力为 $F_\perp(t)=Cb/(b^2+v^2t^2)^{3/2}$。令 $u=vt/b$，得到 $I_\perp=C/(bv)\int_{-\infty}^{\infty}(1+u^2)^{-3/2}du=2C/(bv)$。`],
        [3,m`纵向冲量的被积函数为奇函数，积分为零。用入射动量 $mv$ 作纵向分量，得 $\theta_{\rm imp}\simeq\arctan[I_\perp/(mv)]=\arctan[C/(Eb)]$，其中 $E=mv^2/2$。`],
      ),
      part('（b）小角一致性',
        [3,m`精确关系等价于 $\theta_{\rm ex}=2\arctan[C/(2Eb)]$。令 $\eta=C/(Eb)\ll1$，两者均给 $\theta\simeq\eta$。两式的首次形式差别出现在 $\eta^3$ 阶。`],
        [2,m`该极限需要大 $b$ 或高 $E$，使偏转足够小，才可沿未偏转直线估计力。小 $b$ 时实际轨迹明显弯曲，近似偏转不能用于预测大角结果。`],
      ),
    ],
  },
  {
    id: 'g10-u15', chapter: 'g10', topic: '低能软球的二阶玻恩修正', difficulty: '挑战', type: 'written',
    source: source('10.15', 345),
    prompt: m`质量 $m$、波数 $k$ 的粒子在半径 $a$ 内的常势 $V_0$ 上散射，球外势为零。取 $ka\ll1$。
（a）从玻恩级数写出一阶、二阶振幅在低能下的积分。
（b）计算圆球内的双重积分，给出二阶振幅和修正的适用条件。`,
    hint: m`低能极限可将传播核的指数相位置为 1。对固定球内点 $\mathbf r$，$\int_{r'<a}d^3r'/|\mathbf r-\mathbf r'|$ 可对角积分，结果等价于均匀球的库仑势核。`,
    parts: [
      part('（a）一阶与二阶的积分核',
        [3,m`远场振幅为 $f=-\frac{m}{2\pi\hbar^2}\int e^{-i\mathbf k_{\rm out}\cdot\mathbf r}V(\mathbf r)\psi(\mathbf r)d^3r$。低能一阶把 $\psi$ 和外部相位均取为 1，因此 $f^{(1)}=-2mV_0a^3/(3\hbar^2)$。`],
        [4,m`在 $\psi$ 上再做一次格林函数迭代，带来另一个因子 $-m/(2\pi\hbar^2)$ 及核 $e^{ik|\mathbf r-\mathbf r'|}/|\mathbf r-\mathbf r'|$。低能下核的指数趋 1，故 $f^{(2)}=\frac{m^2V_0^2}{4\pi^2\hbar^4}\iint_{r,r'<a}\frac{d^3r\,d^3r'}{|\mathbf r-\mathbf r'|}$，为正。`],
      ),
      part('（b）双积分与级数比较',
        [4,m`对给定 $r<a$，有 $\int d\Omega'/|\mathbf r-\mathbf r'|=4\pi/\max(r,r')$。分成 $r'<r$ 与 $r'>r$ 两段，内积分为 $4\pi[r^2/3+(a^2-r^2)/2]=2\pi(a^2-r^2/3)$。`],
        [4,m`再乘 $4\pi r^2dr$ 从 0 积到 $a$，双积分为 $32\pi^2a^5/15$。因此 $f^{(2)}=8m^2V_0^2a^5/(15\hbar^4)$，总振幅到二阶为 $-\frac{2mV_0a^3}{3\hbar^2}[1-\frac{4mV_0a^2}{5\hbar^2}]$。弱势要求 $m|V_0|a^2/\hbar^2\ll1$，使第二项小于第一项。`],
      ),
    ],
  },
];
