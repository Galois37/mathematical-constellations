/** Curated mathematical concepts. Years are representative milestones.
 * Wikipedia page identities and Wikidata concept IDs checked on 2026-12-08.
 * Page resolution is not automatic validation of every historical claim.
 */
export const theories = [
  {
    "id": "theory-quadratic-reciprocity",
    "kind": "theory",
    "name": "二次互反律",
    "nameEn": "Quadratic reciprocity",
    "year": 1801,
    "branch": "number",
    "summary": "奇素数之间的二次剩余关系具有精确的互反对称性。高斯在《算术研究》中证明此定律，它成为类域论及更高互反律的出发点。",
    "formula": "\\left(\\frac pq\\right)\\left(\\frac qp\\right)=(-1)^{\\frac{(p-1)(q-1)}4}",
    "wikiTitle": "Quadratic reciprocity",
    "sources": [
      "https://en.wikipedia.org/wiki/Quadratic_reciprocity"
    ],
    "aliases": [
      "Quadratic reciprocity"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "p、q 是不同的奇素数，括号表示 Legendre 符号。",
    "qid": "Q472883",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-prime-number",
    "kind": "theory",
    "name": "素数定理",
    "nameEn": "Prime number theorem",
    "year": 1896,
    "branch": "number",
    "summary": "素数计数函数渐近于 x/log x。阿达马与德拉瓦莱·普桑通过黎曼 ζ 函数在实部为一的直线上的非零性独立证明该定理。",
    "formula": "\\pi(x)\\sim\\frac{x}{\\log x}",
    "wikiTitle": "Prime number theorem",
    "sources": [
      "https://en.wikipedia.org/wiki/Prime_number_theorem"
    ],
    "aliases": [
      "Prime number theorem"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "π(x) 统计不超过 x 的素数；渐近等价指两侧之比趋于 1。",
    "qid": "Q386292",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-dirichlet-primes",
    "kind": "theory",
    "name": "算术级数中的素数",
    "nameEn": "Dirichlet's theorem",
    "year": 1837,
    "branch": "number",
    "summary": "当首项与公差互素时，算术级数含有无穷多个素数。狄利克雷引入特征及其 L 函数，将素数分布与调和分析联系起来。",
    "formula": "\\gcd(a,q)=1\\ \\Longrightarrow\\ \\#\\{p:p\\equiv a\\pmod q\\}=\\infty",
    "wikiTitle": "Dirichlet's theorem on arithmetic progressions",
    "sources": [
      "https://en.wikipedia.org/wiki/Dirichlet%27s_theorem_on_arithmetic_progressions"
    ],
    "aliases": [
      "Dirichlet's theorem"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "q 为正整数、a 为整数，集合中的 p 仅取素数。",
    "qid": "Q550402",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-zeta",
    "kind": "theory",
    "name": "黎曼 ζ 函数",
    "nameEn": "Riemann zeta function",
    "year": 1859,
    "branch": "number",
    "summary": "欧拉乘积把 ζ 函数与素数相连，黎曼将其亚纯延拓到复平面并研究函数方程与零点。零点的位置控制素数分布中的误差。",
    "formula": "\\zeta(s)=\\sum_{n\\ge1}n^{-s}=\\prod_p(1-p^{-s})^{-1}\\quad(\\Re s>1)",
    "wikiTitle": "Riemann zeta function",
    "sources": [
      "https://en.wikipedia.org/wiki/Riemann_zeta_function"
    ],
    "aliases": [
      "Riemann zeta function",
      "黎曼泽塔函数",
      "黎曼ζ函数",
      "泽塔函数"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "级数与 Euler 乘积在 Re(s)>1 绝对收敛；ζ 的亚纯延拓在 s=1 有一个单极点。",
    "qid": "Q187235",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-class-field",
    "kind": "theory",
    "name": "类域论",
    "nameEn": "Class field theory",
    "year": 1927,
    "branch": "number",
    "summary": "类域论以理想类群、范数子群及 idèle 类群描述数域的阿贝尔扩张。阿廷互反律将素理想的分解与伽罗瓦群中的 Frobenius 元素对应。",
    "formula": "C_K/N_{L/K}C_L\\cong\\operatorname{Gal}(L/K)",
    "wikiTitle": "Class field theory",
    "sources": [
      "https://en.wikipedia.org/wiki/Class_field_theory"
    ],
    "aliases": [
      "Class field theory"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "L/K 是数域的有限阿贝尔扩张，C_K 是 K 的 idèle 类群；同构由 Artin 互反映射诱导。",
    "qid": "Q1744580",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-langlands",
    "kind": "theory",
    "name": "Langlands 纲领",
    "nameEn": "Langlands program",
    "year": 1967,
    "branch": "number",
    "summary": "Langlands 纲领预言伽罗瓦表示、自守表示及其 L 函数之间的广泛对应。它把互反律推广到非阿贝尔情形，并联结数论、表示论与几何。",
    "formula": "L(s,\\rho)=L(s,\\pi)",
    "wikiTitle": "Langlands program",
    "sources": [
      "https://en.wikipedia.org/wiki/Langlands_program"
    ],
    "aliases": [
      "Langlands program",
      "朗兰兹纲领",
      "朗兰兹计划",
      "朗兰兹对应"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "此式示意对应的伽罗瓦表示与自守表示具有相同 L 函数；具体对象及归一化取决于相应的 Langlands 对应。",
    "qid": "Q1393253",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-modular-forms",
    "kind": "theory",
    "name": "模形式与 Hecke 理论",
    "nameEn": "Modular forms",
    "year": 1937,
    "branch": "number",
    "summary": "模形式在模群作用下满足特定变换律，其 Fourier 系数携带算术信息。Hecke 算子与特征形式使相应 L 函数具有 Euler 乘积。",
    "formula": "f\\!\\left(\\frac{az+b}{cz+d}\\right)=(cz+d)^k f(z)",
    "wikiTitle": "Modular form",
    "sources": [
      "https://en.wikipedia.org/wiki/Modular_form"
    ],
    "aliases": [
      "Modular forms",
      "模形式与赫克理论",
      "赫克理论",
      "赫克算子",
      "模形式"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "z 属于上半平面，矩阵属于模群 Γ；这是平凡特征下的权 k 变换律，另需全纯性及尖点条件。",
    "qid": "Q870797",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-elliptic-curves",
    "kind": "theory",
    "name": "椭圆曲线的算术",
    "nameEn": "Arithmetic of elliptic curves",
    "year": 1922,
    "branch": "number",
    "summary": "椭圆曲线的有理点构成阿贝尔群；Mordell–Weil 定理断言数域上的有理点群有限生成。高度、约化与 L 函数刻画其深层算术。",
    "formula": "E(K)\\cong E(K)_{\\rm tors}\\oplus\\mathbb Z^r",
    "wikiTitle": "Elliptic curve",
    "sources": [
      "https://en.wikipedia.org/wiki/Elliptic_curve"
    ],
    "aliases": [
      "Arithmetic of elliptic curves"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "K 是数域，r 是 Mordell–Weil 秩；有限挠子群与自由部分的分解一般不是典范的。",
    "qid": "Q268493",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-modularity",
    "kind": "theory",
    "name": "模性定理",
    "nameEn": "Modularity theorem",
    "year": 2001,
    "branch": "number",
    "summary": "每一条有理数域上的椭圆曲线都对应一个权二模形式。怀尔斯与泰勒首先完成半稳定情形，随后布勒伊、康拉德、戴蒙德与泰勒证明一般情形。",
    "formula": "L(E,s)=L(f,s),\\qquad f\\in S_2(\\Gamma_0(N))",
    "wikiTitle": "Modularity theorem",
    "sources": [
      "https://en.wikipedia.org/wiki/Modularity_theorem"
    ],
    "aliases": [
      "Modularity theorem"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "E 定义在有理数域上，N 是其导子，f 是对应的权二正规化新形式。",
    "qid": "Q649469",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-fermat",
    "kind": "theory",
    "name": "费马大定理",
    "nameEn": "Fermat's Last Theorem",
    "year": 1995,
    "branch": "number",
    "summary": "指数大于二时，费马方程不存在正整数解。Frey 曲线、Ribet 定理及怀尔斯的半稳定模性证明把这一丢番图问题与模形式连接起来。",
    "formula": "x^n+y^n\\ne z^n\\quad(x,y,z\\in\\mathbb Z_{>0},\\ n>2)",
    "wikiTitle": "Fermat's Last Theorem",
    "sources": [
      "https://en.wikipedia.org/wiki/Fermat%27s_Last_Theorem"
    ],
    "aliases": [
      "Fermat's Last Theorem"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "x、y、z 为正整数，n 为大于 2 的整数。",
    "qid": "Q132469",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-iwasawa",
    "kind": "theory",
    "name": "岩泽理论",
    "nameEn": "Iwasawa theory",
    "year": 1959,
    "branch": "number",
    "summary": "岩泽理论在无穷 p 扩张中研究理想类群与 Selmer 群的增长。其主猜想将这些代数对象的特征理想与 p 进 L 函数联系起来。",
    "formula": "\\Lambda=\\mathbb Z_p[[\\Gamma]]\\cong\\mathbb Z_p[[T]]",
    "wikiTitle": "Iwasawa theory",
    "sources": [
      "https://en.wikipedia.org/wiki/Iwasawa_theory"
    ],
    "aliases": [
      "Iwasawa theory"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "Γ 同构于加法群 Z_p；选择一个拓扑生成元 γ 后，用 γ−1 对应 T。",
    "qid": "Q1392559",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-p-adic",
    "kind": "theory",
    "name": "p 进分析",
    "nameEn": "p-adic analysis",
    "year": 1897,
    "branch": "number",
    "summary": "p 进绝对值以整除性衡量接近程度，完备化后得到 p 进数域。Hensel 引理、局部域与 p 进解析方法是现代算术研究的基本工具。",
    "formula": "|p^nu|_p=p^{-n}\\quad(u\\in\\mathbb Z_p^\\times)",
    "wikiTitle": "P-adic analysis",
    "sources": [
      "https://en.wikipedia.org/wiki/P-adic_analysis"
    ],
    "aliases": [
      "p-adic analysis",
      "p进分析"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "p 为素数，n 为整数，u 是 p 进整数环中的单位。",
    "qid": "Q2845236",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-algebraic-number",
    "kind": "theory",
    "name": "代数数论与理想",
    "nameEn": "Algebraic number theory",
    "year": 1871,
    "branch": "number",
    "summary": "代数整数环中的元素分解可能失去唯一性，而非零理想在 Dedekind 环中具有唯一素理想分解。判别式、类群与单位群刻画数域结构。",
    "formula": "\\mathfrak a=\\prod_{\\mathfrak p}\\mathfrak p^{v_{\\mathfrak p}(\\mathfrak a)}",
    "wikiTitle": "Algebraic number theory",
    "sources": [
      "https://en.wikipedia.org/wiki/Algebraic_number_theory"
    ],
    "aliases": [
      "Algebraic number theory"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "a 是 Dedekind 环的非零整理想或分式理想，只有有限多个指数非零。",
    "qid": "Q613048",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-diophantine",
    "kind": "theory",
    "name": "丢番图逼近",
    "nameEn": "Diophantine approximation",
    "year": 1955,
    "branch": "number",
    "summary": "丢番图逼近研究实数被有理数逼近的精度。Roth 定理表明代数无理数不可能无穷多次获得优于任意固定二次指数的逼近。",
    "formula": "\\left|\\alpha-\\frac pq\\right|<q^{-2-\\varepsilon}\\quad\\text{仅有限多解}",
    "wikiTitle": "Diophantine approximation",
    "sources": [
      "https://en.wikipedia.org/wiki/Diophantine_approximation"
    ],
    "aliases": [
      "Diophantine approximation"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "α 是实代数无理数，ε>0；p、q 互素且 q>0，有限性是对有理数 p/q 而言。",
    "qid": "Q1227061",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-transcendence",
    "kind": "theory",
    "name": "超越数理论",
    "nameEn": "Transcendental number theory",
    "year": 1873,
    "branch": "number",
    "summary": "超越数理论研究不满足有理系数多项式的数。Hermite、Lindemann、Gelfond、Schneider 与 Baker 的工作建立了指数与对数值的强有力判据。",
    "formula": "\\alpha\\in\\overline{\\mathbb Q}\\setminus\\{0\\}\\ \\Longrightarrow\\ e^\\alpha\\notin\\overline{\\mathbb Q}",
    "wikiTitle": "Transcendental number theory",
    "sources": [
      "https://en.wikipedia.org/wiki/Transcendental_number_theory"
    ],
    "aliases": [
      "Transcendental number theory"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "这是 Hermite–Lindemann 定理：非零代数数的指数值是超越数。",
    "qid": "Q2460595",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-circle-method",
    "kind": "theory",
    "name": "Hardy–Littlewood 圆法",
    "nameEn": "Hardy–Littlewood circle method",
    "year": 1918,
    "branch": "number",
    "summary": "圆法把加法表示问题写成生成函数的积分，并分别分析主弧与次弧。它广泛用于整数分拆、Waring 问题及素数的加法问题。",
    "formula": "r_s(N)=\\int_0^1\\left(\\sum_{n\\le P}e^{2\\pi i\\alpha n^k}\\right)^s e^{-2\\pi iN\\alpha}\\,d\\alpha",
    "wikiTitle": "Hardy–Ramanujan–Littlewood circle method",
    "sources": [
      "https://en.wikipedia.org/wiki/Hardy%E2%80%93Ramanujan%E2%80%93Littlewood_circle_method"
    ],
    "aliases": [
      "Hardy–Littlewood circle method",
      "哈代李特尔伍德圆法",
      "哈代利特尔伍德圆法",
      "哈代拉马努金李特尔伍德圆法",
      "圆法"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "内和取 1≤n≤P，k、s 为正整数；r_s(N) 统计该范围内 N=n₁ᵏ+⋯+nₛᵏ 的有序表示。",
    "qid": "Q2543359",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-sieve",
    "kind": "theory",
    "name": "筛法",
    "nameEn": "Sieve theory",
    "year": 1915,
    "branch": "number",
    "summary": "现代筛法通过排除小素因子估计整数集合，常能获得素数或几乎素数的上下界。Brun、Selberg 与大筛的发展深刻影响了素数分布研究。",
    "formula": "S(A,z)=\\#\\{a\\in A:\\gcd(a,\\prod_{p<z}p)=1\\}",
    "wikiTitle": "Sieve theory",
    "sources": [
      "https://en.wikipedia.org/wiki/Sieve_theory"
    ],
    "aliases": [
      "Sieve theory"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "A 是有限整数集，乘积遍历小于 z 的素数。",
    "qid": "Q2517976",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-additive",
    "kind": "theory",
    "name": "加性组合",
    "nameEn": "Additive combinatorics",
    "year": 1975,
    "branch": "number",
    "summary": "加性组合研究集合中和集、算术级数与加法结构。Szemerédi 定理、Gowers 范数与 Green–Tao 定理把组合方法、遍历论和数论联结起来。",
    "formula": "\\limsup_{N\\to\\infty}\\frac{|A\\cap[1,N]|}{N}>0\\ \\Longrightarrow\\ A\\text{ 含任意长等差数列}",
    "wikiTitle": "Additive combinatorics",
    "sources": [
      "https://en.wikipedia.org/wiki/Additive_combinatorics"
    ],
    "aliases": [
      "Additive combinatorics"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "A 是自然数子集；等差数列的公差取正整数。这是 Szemerédi 定理的正上密度表述。",
    "qid": "Q56313053",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-arithmetic-dynamics",
    "kind": "theory",
    "name": "算术动力系统",
    "nameEn": "Arithmetic dynamics",
    "year": 1993,
    "branch": "number",
    "summary": "算术动力系统研究多项式或有理映射迭代轨道的算术性质。规范高度、预周期点与约化把动力学问题引向丢番图几何和局部数论。",
    "formula": "\\widehat h_f(P)=\\lim_{n\\to\\infty}d^{-n}h(f^n(P))",
    "wikiTitle": "Arithmetic dynamics",
    "sources": [
      "https://en.wikipedia.org/wiki/Arithmetic_dynamics"
    ],
    "aliases": [
      "Arithmetic dynamics"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "f 是数域上射影直线的有理自映射，次数 d≥2，h 为对数 Weil 高度。",
    "qid": "Q4791123",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-perfectoid",
    "kind": "theory",
    "name": "完美胚空间",
    "nameEn": "Perfectoid spaces",
    "year": 2012,
    "branch": "number",
    "summary": "Scholze 的完美胚空间利用倾斜对应在混合特征与特征 p 之间转移几何问题。该工具推动了 p 进 Hodge 理论与 Shimura 簇的研究。",
    "formula": "K^\\flat=\\varprojlim_{x\\mapsto x^p}K",
    "wikiTitle": "Perfectoid space",
    "sources": [
      "https://en.wikipedia.org/wiki/Perfectoid_space"
    ],
    "aliases": [
      "Perfectoid spaces"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "K 是完美胚域；这个逆极限等式成立于乘法幺半群层面，倾斜域的加法另行定义。",
    "qid": "Q17075276",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-weil",
    "kind": "theory",
    "name": "Weil 猜想",
    "nameEn": "Weil conjectures",
    "year": 1949,
    "branch": "number",
    "summary": "Weil 预言有限域代数簇 ζ 函数的有理性、函数方程与黎曼假设。Dwork、Grothendieck 和 Deligne 等人的工作最终完成证明。",
    "formula": "Z(X,t)=\\exp\\!\\left(\\sum_{n\\ge1}\\#X(\\mathbb F_{q^n})\\frac{t^n}{n}\\right)",
    "wikiTitle": "Weil conjectures",
    "sources": [
      "https://en.wikipedia.org/wiki/Weil_conjectures"
    ],
    "aliases": [
      "Weil conjectures",
      "韦伊猜想",
      "韦依猜想"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "X 是有限域 F_q 上的有限型概形；式中先将 ζ 函数视为形式幂级数。",
    "qid": "Q1479613",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-local-global",
    "kind": "theory",
    "name": "局部—整体原理",
    "nameEn": "Local–global principle",
    "year": 1921,
    "branch": "number",
    "summary": "局部—整体原理比较方程在数域及其所有完备化中的解。Hasse–Minkowski 定理适用于二次型，而一般方程可能存在可测量的障碍。",
    "formula": "q\\text{ 在 }K\\text{ 上各向同性}\\iff q\\text{ 在所有 }K_v\\text{ 上各向同性}",
    "wikiTitle": "Hasse principle",
    "sources": [
      "https://en.wikipedia.org/wiki/Hasse_principle"
    ],
    "aliases": [
      "Local–global principle"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "K 是数域，q 是非退化二次型，v 遍历 K 的所有处；各向同性要求存在非零零点。",
    "qid": "Q2115578",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-geometry-numbers",
    "kind": "theory",
    "name": "数的几何",
    "nameEn": "Geometry of numbers",
    "year": 1896,
    "branch": "number",
    "summary": "Minkowski 用凸体与格点的方法研究数域、二次型和丢番图逼近。对称凸体的体积达到阈值时必含非零格点。",
    "formula": "\\operatorname{vol}(C)>2^n\\operatorname{covol}(\\Lambda)\\ \\Longrightarrow\\ (C\\cap\\Lambda)\\setminus\\{0\\}\\ne\\varnothing",
    "wikiTitle": "Geometry of numbers",
    "sources": [
      "https://en.wikipedia.org/wiki/Geometry_of_numbers"
    ],
    "aliases": [
      "Geometry of numbers"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "Λ 是 Rⁿ 中的满秩格，C 是关于原点对称的凸体；这是 Minkowski 凸体定理。",
    "qid": "Q1466519",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-galois",
    "kind": "theory",
    "name": "伽罗瓦理论",
    "nameEn": "Galois theory",
    "year": 1832,
    "branch": "algebra",
    "summary": "域扩张与其自同构群建立反向对应，方程的根式可解性由群的可解性决定。此观点使多项式问题转化为代数结构问题。",
    "formula": "\\{K\\subseteq F\\subseteq L\\}\\longleftrightarrow\\{H\\le\\operatorname{Gal}(L/K)\\}",
    "wikiTitle": "Galois theory",
    "sources": [
      "https://en.wikipedia.org/wiki/Galois_theory"
    ],
    "aliases": [
      "Galois theory",
      "伽罗华理论",
      "伽罗瓦理论"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "L/K 是有限 Galois 扩张；对应为 F↦Gal(L/F) 与 H↦Lᴴ，且反转包含关系。",
    "qid": "Q92552",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-groups",
    "kind": "theory",
    "name": "群论",
    "nameEn": "Group theory",
    "year": 1870,
    "branch": "algebra",
    "summary": "群抽象了置换、几何变换和方程根的对称性。有限群结构、表示与分类，以及无限群的几何性质构成其多条研究主线。",
    "formula": "|G|=|H|[G:H]\\qquad(H\\le G,\\ |G|<\\infty)",
    "wikiTitle": "Group theory",
    "sources": [
      "https://en.wikipedia.org/wiki/Group_theory"
    ],
    "aliases": [
      "Group theory"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "H 是有限群 G 的子群，[G:H] 是其陪集个数。",
    "qid": "Q874429",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-rings",
    "kind": "theory",
    "name": "环与模",
    "nameEn": "Ring theory",
    "year": 1921,
    "branch": "algebra",
    "summary": "环与模把整数、多项式及线性代数纳入共同语言。Noether 的理想理论强调升链条件，为结构方法与现代交换代数奠定基础。",
    "formula": "I_1\\subseteq I_2\\subseteq\\cdots\\quad\\Longrightarrow\\quad I_N=I_{N+1}=\\cdots",
    "wikiTitle": "Ring theory",
    "sources": [
      "https://en.wikipedia.org/wiki/Ring_theory"
    ],
    "aliases": [
      "Ring theory"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "这里的 R 是 Noether 环，I₁⊆I₂⊆⋯ 是任意理想升链；该稳定性刻画 Noether 性。",
    "qid": "Q1208658",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-invariant",
    "kind": "theory",
    "name": "不变量理论",
    "nameEn": "Invariant theory",
    "year": 1890,
    "branch": "algebra",
    "summary": "不变量理论研究群作用下保持不变的多项式与函数。Hilbert 的有限生成思想、几何不变量理论与现代表示论改变了这一领域。",
    "formula": "k[V]^G=\\{f\\in k[V]:f(gv)=f(v)\\}",
    "wikiTitle": "Invariant theory",
    "sources": [
      "https://en.wikipedia.org/wiki/Invariant_theory"
    ],
    "aliases": [
      "Invariant theory"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "G 线性作用在 V 上，等式要求对所有 g∈G、v∈V 成立。",
    "qid": "Q1855669",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-representation",
    "kind": "theory",
    "name": "表示论",
    "nameEn": "Representation theory",
    "year": 1896,
    "branch": "algebra",
    "summary": "表示把抽象群或代数的元素实现为线性变换。特征标、不可约分解及其几何构造在有限群、Lie 群与数论中发挥核心作用。",
    "formula": "\\rho:G\\longrightarrow\\operatorname{GL}(V)",
    "wikiTitle": "Representation theory",
    "sources": [
      "https://en.wikipedia.org/wiki/Representation_theory"
    ],
    "aliases": [
      "Representation theory"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "ρ 是群同态，V 是给定域上的向量空间。",
    "qid": "Q13220368",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-lie",
    "kind": "theory",
    "name": "Lie 群与 Lie 代数",
    "nameEn": "Lie theory",
    "year": 1873,
    "branch": "algebra",
    "summary": "连续对称性可在单位元附近线性化为 Lie 代数。根系、半单结构与表示把几何变换、微分方程和量子理论联系起来。",
    "formula": "[X,Y]=XY-YX",
    "wikiTitle": "Lie theory",
    "sources": [
      "https://en.wikipedia.org/wiki/Lie_theory"
    ],
    "aliases": [
      "Lie theory",
      "李群与李代数",
      "李群",
      "李代数",
      "李理论"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "此式适用于矩阵 Lie 代数；一般 Lie 代数的括号抽象满足反对称性与 Jacobi 恒等式。",
    "qid": "Q357300",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-commutative",
    "kind": "theory",
    "name": "交换代数",
    "nameEn": "Commutative algebra",
    "year": 1921,
    "branch": "algebra",
    "summary": "交换代数研究交换环、理想与模的局部和整体结构。局部化、维数、整性及同调方法构成代数几何与代数数论的基础语言。",
    "formula": "R_{\\mathfrak p}=(R\\setminus\\mathfrak p)^{-1}R",
    "wikiTitle": "Commutative algebra",
    "sources": [
      "https://en.wikipedia.org/wiki/Commutative_algebra"
    ],
    "aliases": [
      "Commutative algebra"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "p 是交换环 R 的素理想；局部化将 R 中不属于 p 的元素全部变为可逆。",
    "qid": "Q727659",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-noncommutative",
    "kind": "theory",
    "name": "非交换代数",
    "nameEn": "Noncommutative algebra",
    "year": 1908,
    "branch": "algebra",
    "summary": "非交换代数研究乘法不必交换的环、除环与代数。Wedderburn–Artin 结构定理、Brauer 群和表示理论揭示它们与算术及几何的联系。",
    "formula": "A\\cong\\prod_i M_{n_i}(D_i)\\quad(A\\text{ 半单 Artin 环})",
    "wikiTitle": "Noncommutative ring",
    "sources": [
      "https://en.wikipedia.org/wiki/Noncommutative_ring"
    ],
    "aliases": [
      "Noncommutative algebra"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "A 是含单位元的半单 Artin 环，各 D_i 为除环，乘积只有有限项。",
    "qid": "Q7049224",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-homological",
    "kind": "theory",
    "name": "同调代数",
    "nameEn": "Homological algebra",
    "year": 1956,
    "branch": "algebra",
    "summary": "同调代数以链复形和导出函子研究代数构造的非正合性。Ext、Tor、谱序列与导出范畴在拓扑、几何和表示论之间提供统一工具。",
    "formula": "H_n(C_\\bullet)=\\ker d_n/\\operatorname{im}d_{n+1}",
    "wikiTitle": "Homological algebra",
    "sources": [
      "https://en.wikipedia.org/wiki/Homological_algebra"
    ],
    "aliases": [
      "Homological algebra"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "相邻微分满足 d_n d_{n+1}=0，因此分母是分子的子群或子模。",
    "qid": "Q579978",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-category",
    "kind": "theory",
    "name": "范畴论",
    "nameEn": "Category theory",
    "year": 1945,
    "branch": "algebra",
    "summary": "范畴论把对象及其态射作为基本单位，函子和自然变换比较不同数学结构。Eilenberg 与 Mac Lane 的语言后来发展到伴随和高阶范畴。",
    "formula": "\\operatorname{Hom}_{\\mathcal D}(F X,Y)\\cong\\operatorname{Hom}_{\\mathcal C}(X,GY)",
    "wikiTitle": "Category theory",
    "sources": [
      "https://en.wikipedia.org/wiki/Category_theory"
    ],
    "aliases": [
      "Category theory"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "F:C→D 是 G:D→C 的左伴随；此同构对 X 与 Y 都自然。",
    "qid": "Q217413",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-higher-category",
    "kind": "theory",
    "name": "高阶范畴与导出几何",
    "nameEn": "Higher category theory",
    "year": 1967,
    "branch": "algebra",
    "summary": "高阶范畴保留态射之间的态射及其更高相容关系。它为同伦论、导出代数几何与拓扑量子场论提供能记录同伦信息的语言。",
    "formula": "\\operatorname{Map}_{\\mathcal C}(X,Y)\\in\\mathcal S",
    "wikiTitle": "Higher category theory",
    "sources": [
      "https://en.wikipedia.org/wiki/Higher_category_theory"
    ],
    "aliases": [
      "Higher category theory"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "在无穷范畴中，映射对象是空间（同伦类型）；S 表示空间的无穷范畴。",
    "qid": "Q5758318",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-k-theory",
    "kind": "theory",
    "name": "K 理论",
    "nameEn": "K-theory",
    "year": 1957,
    "branch": "algebra",
    "summary": "K 理论以向量丛、投射模及其稳定同构类构造不变量。它既服务于指标定理，也通过高阶代数 K 群连接算术、动机与同伦论。",
    "formula": "K_0(R)=\\operatorname{Gr}\\{\\text{有限生成投射 }R\\text{ 模}\\}",
    "wikiTitle": "K-theory",
    "sources": [
      "https://en.wikipedia.org/wiki/K-theory"
    ],
    "aliases": [
      "K-theory",
      "K理论",
      "代数K理论",
      "拓扑K理论"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "Gr 表示对有限生成投射模的同构类按直和构成的交换幺半群作群完备化。",
    "qid": "Q15615154",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-hopf",
    "kind": "theory",
    "name": "Hopf 代数与量子群",
    "nameEn": "Hopf algebra",
    "year": 1941,
    "branch": "algebra",
    "summary": "Hopf 代数兼有相容的乘法和余乘法，用以表达对称性的组合。量子群是这一框架中的重要变形，连接表示论、结不变量与可积系统。",
    "formula": "(\\Delta\\otimes1)\\Delta=(1\\otimes\\Delta)\\Delta",
    "wikiTitle": "Hopf algebra",
    "sources": [
      "https://en.wikipedia.org/wiki/Hopf_algebra"
    ],
    "aliases": [
      "Hopf algebra",
      "霍普夫代数与量子群",
      "霍普夫代数",
      "量子群"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "这是余乘法 Δ 的余结合律；Hopf 代数还具有单位、余单位、对极及相容条件。",
    "qid": "Q1627597",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-vertex",
    "kind": "theory",
    "name": "顶点算子代数",
    "nameEn": "Vertex operator algebra",
    "year": 1986,
    "branch": "algebra",
    "summary": "顶点算子代数把二维共形场论中的算子乘积编码为代数结构。它们在月光猜想、有限单群与模形式之间建立了出人意料的联系。",
    "formula": "Y(a,z)=\\sum_{n\\in\\mathbb Z}a_{(n)}z^{-n-1}",
    "wikiTitle": "Vertex operator algebra",
    "sources": [
      "https://en.wikipedia.org/wiki/Vertex_operator_algebra"
    ],
    "aliases": [
      "Vertex operator algebra"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "Y 是态—场对应，a_(n) 是作用于顶点代数上的模算子。",
    "qid": "Q28509",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-geometric-rep",
    "kind": "theory",
    "name": "几何表示论",
    "nameEn": "Geometric representation theory",
    "year": 1981,
    "branch": "algebra",
    "summary": "几何表示论以代数簇、层、D 模及几何对应构造和理解表示。旗簇与几何 Satake 对应是联系表示论、拓扑和 Langlands 纲领的重要桥梁。",
    "formula": "\\operatorname{Perv}_{G(\\mathcal O)}(\\operatorname{Gr}_G)\\simeq\\operatorname{Rep}(G^\\vee)",
    "wikiTitle": "Satake isomorphism",
    "sources": [
      "https://en.wikipedia.org/wiki/Satake_isomorphism",
      "https://math.uchicago.edu/~may/REU2022/REUPapers/Fang%2CXingzhu.pdf"
    ],
    "aliases": [
      "Geometric representation theory",
      "几何佐武对应",
      "几何佐武等价"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "示例为复连通约化群 G 的几何 Satake 对应：球面反常层的卷积张量范畴等价于 Langlands 对偶群的表示范畴。",
    "qid": null,
    "relatedQid": "Q7425868",
    "wikiLinkScope": "representative-example",
    "wikiLinkLabel": "Wikipedia：Satake 对应",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-braids",
    "kind": "theory",
    "name": "辫群",
    "nameEn": "Braid group",
    "year": 1925,
    "branch": "algebra",
    "summary": "辫群记录多条绳在空间中的交织，Artin 的生成元与关系给出其代数表示。它与纽结理论、配置空间、表示论及量子不变量密切相关。",
    "formula": "\\sigma_i\\sigma_{i+1}\\sigma_i=\\sigma_{i+1}\\sigma_i\\sigma_{i+1}",
    "wikiTitle": "Braid group",
    "sources": [
      "https://en.wikipedia.org/wiki/Braid_group"
    ],
    "aliases": [
      "Braid group"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "这是相邻生成元的 Artin 关系；相距至少二的生成元彼此交换。",
    "qid": "Q220409",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-fourier",
    "kind": "theory",
    "name": "Fourier 分析",
    "nameEn": "Fourier analysis",
    "year": 1822,
    "branch": "analysis",
    "summary": "Fourier 分析把函数分解为频率成分，用以研究热传导、微分方程与信号。正交展开、Fourier 变换及其收敛问题发展为现代调和分析。",
    "formula": "\\widehat f(\\xi)=\\int_{\\mathbb R}f(x)e^{-2\\pi i x\\xi}\\,dx",
    "wikiTitle": "Fourier analysis",
    "sources": [
      "https://en.wikipedia.org/wiki/Fourier_analysis"
    ],
    "aliases": [
      "Fourier analysis",
      "傅里叶分析",
      "傅立叶分析",
      "傅里叶变换",
      "傅里叶级数"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "此式采用 2π 归一化；例如 f∈L¹(R) 时积分有定义。",
    "qid": "Q1365258",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-complex",
    "kind": "theory",
    "name": "复分析",
    "nameEn": "Complex analysis",
    "year": 1825,
    "branch": "analysis",
    "summary": "复可微性蕴含强烈的刚性：全纯函数具有幂级数展开，其内部取值由边界积分决定。Cauchy 理论、解析延拓与共形映射构成核心。",
    "formula": "f(z)=\\frac1{2\\pi i}\\int_\\gamma\\frac{f(\\zeta)}{\\zeta-z}\\,d\\zeta",
    "wikiTitle": "Complex analysis",
    "sources": [
      "https://en.wikipedia.org/wiki/Complex_analysis"
    ],
    "aliases": [
      "Complex analysis"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "γ 是正向简单闭曲线，f 在其内部及边界邻域全纯，z 位于曲线内部。",
    "qid": "Q193756",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-residue",
    "kind": "theory",
    "name": "留数定理",
    "nameEn": "Residue theorem",
    "year": 1831,
    "branch": "analysis",
    "summary": "闭曲线上的亚纯函数积分等于内部极点留数之和乘以 2πi。留数将局部 Laurent 展开的系数与全局积分连接起来。",
    "formula": "\\oint_\\gamma f(z)\\,dz=2\\pi i\\sum_a\\operatorname{Ind}(\\gamma,a)\\operatorname{Res}_a f",
    "wikiTitle": "Residue theorem",
    "sources": [
      "https://en.wikipedia.org/wiki/Residue_theorem"
    ],
    "aliases": [
      "Residue theorem"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "f 在相关区域亚纯、曲线上没有极点；曲线须满足留数定理的区域内零调性条件，Ind 为绕数。",
    "qid": "Q830513",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-riemann-integral",
    "kind": "theory",
    "name": "Riemann 积分",
    "nameEn": "Riemann integral",
    "year": 1854,
    "branch": "analysis",
    "summary": "Riemann 积分通过细分区间后的加权和定义面积。上、下和的一致极限提供严密判据，并奠定初等分析与早期 Fourier 理论的基础。",
    "formula": "\\int_a^b f(x)\\,dx=\\lim_{\\|P\\|\\to0}\\sum_i f(\\xi_i)\\Delta x_i",
    "wikiTitle": "Riemann integral",
    "sources": [
      "https://en.wikipedia.org/wiki/Riemann_integral"
    ],
    "aliases": [
      "Riemann integral",
      "黎曼积分",
      "黎曼积分理论"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "f 是闭区间上的 Riemann 可积函数，ξ_i 取自相应分割小区间。",
    "qid": "Q697181",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-measure",
    "kind": "theory",
    "name": "测度论与 Lebesgue 积分",
    "nameEn": "Measure theory",
    "year": 1902,
    "branch": "analysis",
    "summary": "Lebesgue 的方法以可测集合与简单函数逼近建立积分，使极限交换与收敛定理成为可系统处理的问题。测度论也是现代概率论的基础。",
    "formula": "f_n\\to f,\\ |f_n|\\le g\\in L^1\\ \\Longrightarrow\\ \\int f_n\\to\\int f",
    "wikiTitle": "Lebesgue integral",
    "sources": [
      "https://en.wikipedia.org/wiki/Lebesgue_integral"
    ],
    "aliases": [
      "Measure theory",
      "测度论与勒贝格积分",
      "勒贝格积分",
      "勒贝格测度"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "f_n 可测并几乎处处收敛；可积的控制函数 g 与 n 无关。这是控制收敛定理。",
    "qid": "Q853831",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-functional",
    "kind": "theory",
    "name": "泛函分析",
    "nameEn": "Functional analysis",
    "year": 1932,
    "branch": "analysis",
    "summary": "泛函分析研究赋范空间及其线性算子，把无穷维问题纳入几何与代数框架。Hahn–Banach 定理、开映射定理和一致有界原理是基本工具。",
    "formula": "\\|T\\|=\\sup_{\\|x\\|\\le1}\\|Tx\\|",
    "wikiTitle": "Functional analysis",
    "sources": [
      "https://en.wikipedia.org/wiki/Functional_analysis"
    ],
    "aliases": [
      "Functional analysis"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "T 是赋范空间之间的有界线性算子；上确界取定义域的闭单位球。",
    "qid": "Q190549",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-hilbert",
    "kind": "theory",
    "name": "Hilbert 空间与谱理论",
    "nameEn": "Spectral theory",
    "year": 1906,
    "branch": "analysis",
    "summary": "内积空间的完备化容纳 Fourier 展开与量子态。谱理论用投影值测度分解自伴算子，将矩阵对角化推广到无穷维。",
    "formula": "T=\\int_{\\sigma(T)}\\lambda\\,dE(\\lambda)",
    "wikiTitle": "Spectral theory",
    "sources": [
      "https://en.wikipedia.org/wiki/Spectral_theory"
    ],
    "aliases": [
      "Spectral theory",
      "希尔伯特空间与谱理论",
      "希尔伯特空间",
      "谱理论"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "例如 T 为 Hilbert 空间上的有界自伴算子，E 是其投影值谱测度。",
    "qid": "Q2409122",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-distributions",
    "kind": "theory",
    "name": "广义函数",
    "nameEn": "Distribution theory",
    "year": 1950,
    "branch": "analysis",
    "summary": "广义函数以作用于测试函数的连续线性泛函推广普通函数。分布导数让跳跃、不连续和点质量能够进入微分方程的统一框架。",
    "formula": "\\langle D T,\\varphi\\rangle=-\\langle T,\\varphi'\\rangle",
    "wikiTitle": "Distribution (mathematical analysis)",
    "sources": [
      "https://en.wikipedia.org/wiki/Distribution_(mathematical_analysis)"
    ],
    "aliases": [
      "Distribution theory"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "φ 是紧支撑光滑测试函数，式中 D 是一维分布导数。",
    "qid": "Q865811",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-sobolev",
    "kind": "theory",
    "name": "Sobolev 空间",
    "nameEn": "Sobolev space",
    "year": 1935,
    "branch": "analysis",
    "summary": "Sobolev 空间以弱导数的可积性衡量函数正则性，是偏微分方程弱解与变分方法的自然环境。嵌入定理将导数控制转化为函数本身的性质。",
    "formula": "W^{k,p}(\\Omega)=\\{u:D^\\alpha u\\in L^p,\\ |\\alpha|\\le k\\}",
    "wikiTitle": "Sobolev space",
    "sources": [
      "https://en.wikipedia.org/wiki/Sobolev_space"
    ],
    "aliases": [
      "Sobolev space",
      "索伯列夫空间",
      "索博列夫空间"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "Ω 是欧氏空间中的开集，D^α 按分布意义理解，且包含 α=0 的条件。",
    "qid": "Q1501536",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-pde",
    "kind": "theory",
    "name": "偏微分方程",
    "nameEn": "Partial differential equations",
    "year": 1757,
    "branch": "analysis",
    "summary": "偏微分方程描述波动、扩散、流体及几何演化。特征线、能量估计、弱解与正则性理论揭示局部方程如何决定整体行为。",
    "formula": "\\partial_t u-\\Delta u=0",
    "wikiTitle": "Partial differential equation",
    "sources": [
      "https://en.wikipedia.org/wiki/Partial_differential_equation"
    ],
    "aliases": [
      "Partial differential equations"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "这是热方程的基本形式，u 随时间和空间变化；具体问题还需初始或边界条件。",
    "qid": "Q271977",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-navier-stokes",
    "kind": "theory",
    "name": "Navier–Stokes 方程",
    "nameEn": "Navier–Stokes equations",
    "year": 1845,
    "branch": "analysis",
    "summary": "不可压缩黏性流体满足动量守恒及散度为零的约束。弱解的存在、唯一性和三维光滑解的长期行为是现代分析的重要问题。",
    "formula": "\\partial_tu+(u\\cdot\\nabla)u=-\\nabla p+\\nu\\Delta u,\\quad\\nabla\\cdot u=0",
    "wikiTitle": "Navier–Stokes equations",
    "sources": [
      "https://en.wikipedia.org/wiki/Navier%E2%80%93Stokes_equations"
    ],
    "aliases": [
      "Navier–Stokes equations",
      "纳维斯托克斯方程",
      "纳维尔斯托克斯方程"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "此式表示无外力、密度归一化的不可压缩流体；ν>0 是运动黏度。",
    "qid": "Q201321",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-harmonic",
    "kind": "theory",
    "name": "调和分析",
    "nameEn": "Harmonic analysis",
    "year": 1927,
    "branch": "analysis",
    "summary": "调和分析研究频率分解、奇异积分与群上的分析。Hardy 空间、Calderón–Zygmund 理论和限制性估计与偏微分方程及数论紧密相关。",
    "formula": "Hf(x)=\\frac1\\pi\\operatorname{p.v.}\\int_{\\mathbb R}\\frac{f(y)}{x-y}\\,dy",
    "wikiTitle": "Harmonic analysis",
    "sources": [
      "https://en.wikipedia.org/wiki/Harmonic_analysis"
    ],
    "aliases": [
      "Harmonic analysis"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "这是 Hilbert 变换；p.v. 表示 Cauchy 主值，例如可先对 Schwartz 函数定义。",
    "qid": "Q876215",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-operator",
    "kind": "theory",
    "name": "算子代数",
    "nameEn": "Operator algebra",
    "year": 1936,
    "branch": "analysis",
    "summary": "算子代数研究 Hilbert 空间上在适当拓扑中封闭的算子集合。C* 代数、von Neumann 代数与因子分类连接量子理论、群与非交换几何。",
    "formula": "\\|a^*a\\|=\\|a\\|^2",
    "wikiTitle": "Operator algebra",
    "sources": [
      "https://en.wikipedia.org/wiki/Operator_algebra"
    ],
    "aliases": [
      "Operator algebra"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "这是 C* 代数的范数恒等式，星号表示其对合运算。",
    "qid": "Q1892554",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-variational",
    "kind": "theory",
    "name": "变分法",
    "nameEn": "Calculus of variations",
    "year": 1755,
    "branch": "analysis",
    "summary": "变分法通过泛函的驻值刻画最短路径、平衡态与最优形状。Euler–Lagrange 方程将极值问题转化为微分方程。",
    "formula": "\\frac{d}{dt}\\frac{\\partial L}{\\partial\\dot q}-\\frac{\\partial L}{\\partial q}=0",
    "wikiTitle": "Calculus of variations",
    "sources": [
      "https://en.wikipedia.org/wiki/Calculus_of_variations"
    ],
    "aliases": [
      "Calculus of variations"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "光滑路径是固定端点下作用量积分的驻值，L 为 Lagrange 函数。",
    "qid": "Q216861",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-potential",
    "kind": "theory",
    "name": "势理论",
    "nameEn": "Potential theory",
    "year": 1828,
    "branch": "analysis",
    "summary": "势理论研究调和函数、边值问题与 Green 函数，起源于引力和静电学。它在复分析、概率过程与偏微分方程中形成共同语言。",
    "formula": "\\Delta u=0",
    "wikiTitle": "Potential theory",
    "sources": [
      "https://en.wikipedia.org/wiki/Potential_theory"
    ],
    "aliases": [
      "Potential theory"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "u 是二阶可微的调和函数；Δ 为 Laplace 算子。",
    "qid": "Q1154848",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-several-complex",
    "kind": "theory",
    "name": "多复变函数论",
    "nameEn": "Several complex variables",
    "year": 1906,
    "branch": "analysis",
    "summary": "多个复变量的全纯函数具有与单复变迥异的延拓性质。Hartogs 现象、拟凸性、Stein 空间及层上同调构成这一领域的核心。",
    "formula": "\\overline\\partial f=0",
    "wikiTitle": "Function of several complex variables",
    "sources": [
      "https://en.wikipedia.org/wiki/Function_of_several_complex_variables"
    ],
    "aliases": [
      "Several complex variables"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "对定义在 Cⁿ 的开集上的光滑函数，这些 Cauchy–Riemann 方程刻画全纯性。",
    "qid": "Q2052951",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-wavelets",
    "kind": "theory",
    "name": "小波分析",
    "nameEn": "Wavelet",
    "year": 1988,
    "branch": "analysis",
    "summary": "小波通过平移和尺度变化分解信号，兼顾空间与频率的局部性。正交紧支撑小波推动了图像压缩、数值计算及多尺度分析。",
    "formula": "\\psi_{j,k}(x)=2^{j/2}\\psi(2^j x-k)",
    "wikiTitle": "Wavelet",
    "sources": [
      "https://en.wikipedia.org/wiki/Wavelet"
    ],
    "aliases": [
      "Wavelet"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "j、k 为整数；该归一化保持 L² 范数，是否构成基还依赖母小波 ψ 的选择。",
    "qid": "Q831390",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-optimal-transport",
    "kind": "theory",
    "name": "最优输运",
    "nameEn": "Optimal transport",
    "year": 1942,
    "branch": "analysis",
    "summary": "最优输运寻找把一个质量分布移动到另一个分布的最低成本方案。Kantorovich 松弛和 Wasserstein 距离将它连接到概率、几何与偏微分方程。",
    "formula": "W_p(\\mu,\\nu)^p=\\inf_{\\pi\\in\\Pi(\\mu,\\nu)}\\int d(x,y)^p\\,d\\pi",
    "wikiTitle": "Transportation theory (mathematics)",
    "sources": [
      "https://en.wikipedia.org/wiki/Transportation_theory_(mathematics)"
    ],
    "aliases": [
      "Optimal transport"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "p≥1，μ、ν 是有有限 p 阶矩的概率测度，Π(μ,ν) 是具有给定边缘分布的耦合集。",
    "qid": "Q1929885",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-riemannian",
    "kind": "theory",
    "name": "Riemann 几何",
    "nameEn": "Riemannian geometry",
    "year": 1854,
    "branch": "geometry",
    "summary": "Riemann 几何在流形上以正定内积定义长度、角度与曲率。局部曲率、测地线和整体拓扑之间的关系形成现代微分几何的主线。",
    "formula": "ds^2=\\sum_{i,j}g_{ij}\\,dx^i dx^j",
    "wikiTitle": "Riemannian geometry",
    "sources": [
      "https://en.wikipedia.org/wiki/Riemannian_geometry"
    ],
    "aliases": [
      "Riemannian geometry",
      "黎曼几何",
      "黎曼度量",
      "黎曼流形"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "g_ij 是局部坐标中的正定度量矩阵。",
    "qid": "Q761383",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-non-euclidean",
    "kind": "theory",
    "name": "非欧几何",
    "nameEn": "Non-Euclidean geometry",
    "year": 1829,
    "branch": "geometry",
    "summary": "Lobachevsky 与 Bolyai 独立发展了不满足平行公设的几何。Poincaré 圆盘把双曲平面置于单位圆内，边界代表无限远。",
    "formula": "ds^2=\\frac{4(dx^2+dy^2)}{(1-x^2-y^2)^2}",
    "wikiTitle": "Non-Euclidean geometry",
    "sources": [
      "https://en.wikipedia.org/wiki/Non-Euclidean_geometry"
    ],
    "aliases": [
      "Non-Euclidean geometry"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "x²+y²<1；这是常曲率 −1 的 Poincaré 圆盘度量。",
    "qid": "Q233858",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-algebraic-geometry",
    "kind": "theory",
    "name": "代数几何",
    "nameEn": "Algebraic geometry",
    "year": 1860,
    "branch": "geometry",
    "summary": "代数几何研究多项式方程的解空间及其映射。曲线、曲面、簇与概形逐渐把几何直觉、交换代数和数论组织为统一理论。",
    "formula": "V(I)=\\{x:f(x)=0\\text{ 对所有 }f\\in I\\}",
    "wikiTitle": "Algebraic geometry",
    "sources": [
      "https://en.wikipedia.org/wiki/Algebraic_geometry"
    ],
    "aliases": [
      "Algebraic geometry"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "I 是多项式环中的理想，x 取仿射空间中的点。",
    "qid": "Q180969",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-schemes",
    "kind": "theory",
    "name": "概形理论",
    "nameEn": "Scheme theory",
    "year": 1960,
    "branch": "geometry",
    "summary": "概形通过把交换环的素谱粘合为带层空间来拓展代数簇。Grothendieck 的相对观点使算术底空间、奇点与无穷小结构纳入几何。",
    "formula": "\\operatorname{Spec}R=\\{\\mathfrak p\\subset R:\\mathfrak p\\text{ 为素理想}\\}",
    "wikiTitle": "Scheme (mathematics)",
    "sources": [
      "https://en.wikipedia.org/wiki/Scheme_(mathematics)"
    ],
    "aliases": [
      "Scheme theory"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "此式仅描述底层点集；仿射概形还带有 Zariski 拓扑与结构层。",
    "qid": "Q1155772",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-etale",
    "kind": "theory",
    "name": "étale 上同调",
    "nameEn": "Étale cohomology",
    "year": 1963,
    "branch": "geometry",
    "summary": "étale 上同调以平展覆盖替代经典开覆盖，为任意特征代数簇构造 Weil 型上同调。它是 Weil 猜想与算术几何的核心工具。",
    "formula": "\\#X(\\mathbb F_q)=\\sum_i(-1)^i\\operatorname{Tr}(\\operatorname{Frob}_q\\mid H^i_c)",
    "wikiTitle": "Étale cohomology",
    "sources": [
      "https://en.wikipedia.org/wiki/%C3%89tale_cohomology"
    ],
    "aliases": [
      "Étale cohomology",
      "平展上同调",
      "平展上同调理论"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "X/F_q 分离且有限型，ℓ≠char(F_q)；H_c^i 为代数闭包上、Q_ℓ 系数的紧支撑 étale 上同调，Frob_q 是几何 Frobenius。",
    "qid": "Q8078429",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-hodge",
    "kind": "theory",
    "name": "Hodge 理论",
    "nameEn": "Hodge theory",
    "year": 1941,
    "branch": "geometry",
    "summary": "Hodge 理论将紧 Kähler 流形的上同调按全纯与反全纯次数分解。它在代数循环、周期映射与复代数几何之间建立桥梁。",
    "formula": "H^k(X,\\mathbb C)=\\bigoplus_{p+q=k}H^{p,q}(X)",
    "wikiTitle": "Hodge theory",
    "sources": [
      "https://en.wikipedia.org/wiki/Hodge_theory"
    ],
    "aliases": [
      "Hodge theory",
      "霍奇理论",
      "霍奇分解"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "X 是紧 Kähler 流形，H^{p,q} 是由相应双次数调和形式表示的上同调分量。",
    "qid": "Q1317202",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-riemann-roch",
    "kind": "theory",
    "name": "Riemann–Roch 定理",
    "nameEn": "Riemann–Roch theorem",
    "year": 1865,
    "branch": "geometry",
    "summary": "Riemann–Roch 将曲线上除子的全局截面维数与次数、亏格联系起来。Hirzebruch 与 Grothendieck 的推广把它发展为特征类与指标的公式。",
    "formula": "\\ell(D)-\\ell(K-D)=\\deg D+1-g",
    "wikiTitle": "Riemann–Roch theorem",
    "sources": [
      "https://en.wikipedia.org/wiki/Riemann%E2%80%93Roch_theorem"
    ],
    "aliases": [
      "Riemann–Roch theorem",
      "黎曼罗赫定理",
      "黎曼罗克定理"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "X 是光滑射影连通曲线，D 为除子，K 为典范除子，g 为亏格，ℓ(D)=dim H⁰(X,O(D))。",
    "qid": "Q379048",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-intersection",
    "kind": "theory",
    "name": "相交理论",
    "nameEn": "Intersection theory",
    "year": 1900,
    "branch": "geometry",
    "summary": "相交理论以重数计算代数子簇的相交，把几何计数变成环中的乘法。Chow 群、Chern 类及现代交叉公式处理非横截与高维情形。",
    "formula": "\\deg(C\\cdot D)=\\deg C\\,\\deg D\\quad\\text{平面曲线适当相交}",
    "wikiTitle": "Intersection theory",
    "sources": [
      "https://en.wikipedia.org/wiki/Intersection_theory"
    ],
    "aliases": [
      "Intersection theory"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "C、D 是代数闭域上无公共不可约分支的射影平面曲线，相交点按重数计数。",
    "qid": "Q15176852",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-moduli",
    "kind": "theory",
    "name": "模空间",
    "nameEn": "Moduli space",
    "year": 1965,
    "branch": "geometry",
    "summary": "模空间把曲线、向量丛或其他几何对象的同构类组织成空间。稳定性与几何不变量理论使分类问题本身成为可以研究的几何。",
    "formula": "\\dim\\mathcal M_g=3g-3\\qquad(g\\ge2)",
    "wikiTitle": "Moduli space",
    "sources": [
      "https://en.wikipedia.org/wiki/Moduli_space"
    ],
    "aliases": [
      "Moduli space"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "M_g 参数化光滑亏格 g 的复射影曲线，式中维数为复维数。",
    "qid": "Q845677",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-minimal-model",
    "kind": "theory",
    "name": "极小模型纲领",
    "nameEn": "Minimal model program",
    "year": 1982,
    "branch": "geometry",
    "summary": "极小模型纲领通过收缩和翻转简化代数簇的双有理结构。Mori 理论与有限生成结果推进了高维代数簇的分类。",
    "formula": "K_X\\text{ nef}\\quad\\text{或}\\quad X\\to Y\\text{ 为 Mori 纤维空间}",
    "wikiTitle": "Minimal model program",
    "sources": [
      "https://en.wikipedia.org/wiki/Minimal_model_program"
    ],
    "aliases": [
      "Minimal model program"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "这是纲领预期终点的形式，X 指经双有理变换后的模型；存在与终止结论依赖维数及奇点条件。",
    "qid": "Q6865325",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-symplectic",
    "kind": "theory",
    "name": "辛几何",
    "nameEn": "Symplectic geometry",
    "year": 1946,
    "branch": "geometry",
    "summary": "辛流形带有闭且非退化的二形式，是 Hamilton 力学的几何环境。伪全纯曲线、Floer 理论与辛刚性揭示其全局结构。",
    "formula": "d\\omega=0,\\qquad\\omega^n\\ne0",
    "wikiTitle": "Symplectic geometry",
    "sources": [
      "https://en.wikipedia.org/wiki/Symplectic_geometry"
    ],
    "aliases": [
      "Symplectic geometry"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "流形实维数为 2n，ω 是光滑二形式；第二条件要求顶次外幂处处不为零。",
    "qid": "Q2190991",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-mirror",
    "kind": "theory",
    "name": "镜像对称",
    "nameEn": "Mirror symmetry",
    "year": 1991,
    "branch": "geometry",
    "summary": "镜像对称预言一对 Calabi–Yau 空间的复几何与辛几何彼此对应。它将曲线计数、Hodge 理论、导出范畴和弦理论紧密联系起来。",
    "formula": "h^{p,q}(X)=h^{n-p,q}(Y)",
    "wikiTitle": "Mirror symmetry (string theory)",
    "sources": [
      "https://en.wikipedia.org/wiki/Mirror_symmetry_(string_theory)"
    ],
    "aliases": [
      "Mirror symmetry"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "这是适当的 n 维 Calabi–Yau 镜像对的 Hodge 数预测，具体镜像对应需要另行构造。",
    "qid": "Q5914418",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-ricci",
    "kind": "theory",
    "name": "Ricci 流",
    "nameEn": "Ricci flow",
    "year": 1982,
    "branch": "geometry",
    "summary": "Hamilton 引入 Ricci 流以曲率演化度量。Perelman 的熵、非塌缩及手术分析使其成为证明三维几何化和庞加莱猜想的工具。",
    "formula": "\\frac{\\partial g}{\\partial t}=-2\\operatorname{Ric}(g)",
    "wikiTitle": "Ricci flow",
    "sources": [
      "https://en.wikipedia.org/wiki/Ricci_flow"
    ],
    "aliases": [
      "Ricci flow",
      "里奇流",
      "里奇流方程"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "g=g(t) 是随时间演化的 Riemann 度量，右侧为其 Ricci 曲率张量。",
    "qid": "Q1361396",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-calabi-yau",
    "kind": "theory",
    "name": "Calabi 猜想与 Yau 定理",
    "nameEn": "Calabi conjecture",
    "year": 1978,
    "branch": "geometry",
    "summary": "Yau 证明紧 Kähler 流形上可在固定 Kähler 类中指定合适的 Ricci 形式。第一 Chern 类为零时存在 Ricci 平坦度量。",
    "formula": "c_1(X)=0\\ \\Longrightarrow\\ \\operatorname{Ric}(\\omega)=0\\text{ 的 Kähler 度量存在}",
    "wikiTitle": "Calabi conjecture",
    "sources": [
      "https://en.wikipedia.org/wiki/Calabi_conjecture"
    ],
    "aliases": [
      "Calabi conjecture",
      "卡拉比猜想与丘成桐定理",
      "卡拉比猜想",
      "丘成桐定理",
      "卡拉比丘定理"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "X 必须是紧 Kähler 流形，第一 Chern 类在实上同调中为零；每个 Kähler 类中存在唯一 Ricci 平坦代表。",
    "qid": "Q5018293",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-minimal-surfaces",
    "kind": "theory",
    "name": "极小曲面",
    "nameEn": "Minimal surface",
    "year": 1760,
    "branch": "geometry",
    "summary": "极小曲面是面积泛函的临界点，平均曲率为零。Plateau 问题、几何测度论与正则性研究揭示其存在、奇点和整体形状。",
    "formula": "H=0",
    "wikiTitle": "Minimal surface",
    "sources": [
      "https://en.wikipedia.org/wiki/Minimal_surface"
    ],
    "aliases": [
      "Minimal surface"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "H 是平均曲率；零平均曲率刻画面积泛函的临界点，不自动保证全局面积最小。",
    "qid": "Q1545397",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-teichmuller",
    "kind": "theory",
    "name": "Teichmüller 理论",
    "nameEn": "Teichmüller space",
    "year": 1939,
    "branch": "geometry",
    "summary": "Teichmüller 空间参数化带标记的复结构，映射类群作用产生 Riemann 曲面的模空间。拟共形映射与测地流连接分析、几何及动力系统。",
    "formula": "\\dim_{\\mathbb R}\\mathcal T_g=6g-6\\qquad(g\\ge2)",
    "wikiTitle": "Teichmüller space",
    "sources": [
      "https://en.wikipedia.org/wiki/Teichm%C3%BCller_space"
    ],
    "aliases": [
      "Teichmüller space",
      "泰希米勒理论",
      "泰希米勒空间"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "这里考虑闭、定向、亏格 g≥2 的曲面，T_g 记录带标记的复结构。",
    "qid": "Q2400539",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-noncomm-geometry",
    "kind": "theory",
    "name": "非交换几何",
    "nameEn": "Noncommutative geometry",
    "year": 1985,
    "branch": "geometry",
    "summary": "非交换几何以非交换代数替代空间上的函数代数。谱三元组、循环上同调与指标配对把拓扑和微分几何推广到量子型空间。",
    "formula": "(\\mathcal A,\\mathcal H,D)",
    "wikiTitle": "Noncommutative geometry",
    "sources": [
      "https://en.wikipedia.org/wiki/Noncommutative_geometry"
    ],
    "aliases": [
      "Noncommutative geometry"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "谱三元组由代数 A、Hilbert 空间 H 与满足适当谱及交换子条件的自伴算子 D 组成。",
    "qid": "Q2746792",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-tropical",
    "kind": "theory",
    "name": "热带几何",
    "nameEn": "Tropical geometry",
    "year": 2000,
    "branch": "geometry",
    "summary": "热带几何通过赋值与分段线性结构研究代数簇的退化。它把部分复杂代数几何问题转化为多面体组合与图的计数。",
    "formula": "a\\oplus b=\\min(a,b),\\qquad a\\odot b=a+b",
    "wikiTitle": "Tropical geometry",
    "sources": [
      "https://en.wikipedia.org/wiki/Tropical_geometry"
    ],
    "aliases": [
      "Tropical geometry"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "这是 min-plus 约定；通常将正无穷加入作为加法单位元。",
    "qid": "Q2982669",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-algebraic-topology",
    "kind": "theory",
    "name": "代数拓扑",
    "nameEn": "Algebraic topology",
    "year": 1895,
    "branch": "topology",
    "summary": "代数拓扑把空间的孔洞、连续变形和粘合结构转化为群、环与同调不变量。基本群、同调和上同调提供相互补充的描述。",
    "formula": "\\pi_1(X,x_0)=[(S^1,*),(X,x_0)]",
    "wikiTitle": "Algebraic topology",
    "sources": [
      "https://en.wikipedia.org/wiki/Algebraic_topology"
    ],
    "aliases": [
      "Algebraic topology"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "方括号表示保持基点的同伦类；拼接圆周上的环路定义群运算。",
    "qid": "Q212803",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-homotopy",
    "kind": "theory",
    "name": "同伦论",
    "nameEn": "Homotopy theory",
    "year": 1935,
    "branch": "topology",
    "summary": "同伦论研究映射的连续变形以及在此意义下的空间等价。纤维化、谱序列和稳定同伦把几何问题连接到深刻的代数结构。",
    "formula": "\\pi_n(X)=[S^n,X]_*",
    "wikiTitle": "Homotopy theory",
    "sources": [
      "https://en.wikipedia.org/wiki/Homotopy_theory"
    ],
    "aliases": [
      "Homotopy theory"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "n≥1；右侧取保持基点的映射同伦类。",
    "qid": "Q9357062",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-cohomology",
    "kind": "theory",
    "name": "上同调与特征类",
    "nameEn": "Cohomology",
    "year": 1935,
    "branch": "topology",
    "summary": "上同调在同调的对偶结构上引入杯积，特征类进一步衡量向量丛的扭曲。它们提供可计算的拓扑障碍并进入几何中的积分公式。",
    "formula": "\\smile:H^p(X;R)\\times H^q(X;R)\\to H^{p+q}(X;R)",
    "wikiTitle": "Cohomology",
    "sources": [
      "https://en.wikipedia.org/wiki/Cohomology"
    ],
    "aliases": [
      "Cohomology"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "R 为系数环，杯积将次数 p 与 q 的上同调类相乘为次数 p+q 的类。",
    "qid": "Q1198376",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-index",
    "kind": "theory",
    "name": "Atiyah–Singer 指标定理",
    "nameEn": "Atiyah–Singer index theorem",
    "year": 1963,
    "branch": "topology",
    "summary": "椭圆微分算子的解析指标等于由符号类决定的拓扑指标。该定理把解空间的维数差与流形特征类联系起来，统一多种经典公式。",
    "formula": "\\operatorname{ind}D=\\dim\\ker D-\\dim\\operatorname{coker}D=\\operatorname{ind}_{\\rm top}[\\sigma(D)]",
    "wikiTitle": "Atiyah–Singer index theorem",
    "sources": [
      "https://en.wikipedia.org/wiki/Atiyah%E2%80%93Singer_index_theorem"
    ],
    "aliases": [
      "Atiyah–Singer index theorem",
      "阿蒂亚辛格指标定理",
      "阿提亚辛格指标定理",
      "阿蒂亚辛格定理"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "D 是闭光滑流形上向量丛之间的椭圆算子；σ(D) 是其符号类。",
    "qid": "Q755991",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-poincare",
    "kind": "theory",
    "name": "庞加莱猜想",
    "nameEn": "Poincaré conjecture",
    "year": 2003,
    "branch": "topology",
    "summary": "闭且单连通的三维流形同胚于三维球面。Perelman 运用 Ricci 流完成证明；更高维版本先前已由 Smale、Freedman 等分别处理。",
    "formula": "\\pi_1(M^3)=0\\quad\\Longrightarrow\\quad M^3\\cong S^3\\quad(M^3\\text{ 闭})",
    "wikiTitle": "Poincaré conjecture",
    "sources": [
      "https://en.wikipedia.org/wiki/Poincar%C3%A9_conjecture"
    ],
    "aliases": [
      "Poincaré conjecture"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "M³ 是连通、紧致且无边界的拓扑三维流形；结论是同胚于三维球面。",
    "qid": "Q203586",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-geometrization",
    "kind": "theory",
    "name": "三维几何化",
    "nameEn": "Geometrization conjecture",
    "year": 1982,
    "branch": "topology",
    "summary": "Thurston 预言三维流形经过规范切割后可赋予八种几何之一。Perelman 的 Ricci 流工作完成证明，使三维拓扑获得几何结构。",
    "formula": "\\begin{gathered} S^3,\\ \\mathbb R^3,\\ \\mathbb H^3,\\ S^2\\!\\times\\!\\mathbb R,\\\\ \\mathbb H^2\\!\\times\\!\\mathbb R,\\ \\widetilde{\\mathrm{SL}_2(\\mathbb R)},\\ \\mathrm{Nil},\\ \\mathrm{Sol} \\end{gathered}",
    "wikiTitle": "Geometrization conjecture",
    "sources": [
      "https://en.wikipedia.org/wiki/Geometrization_conjecture"
    ],
    "aliases": [
      "Geometrization conjecture"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "这里列出 Thurston 的八种三维模型几何；SL₂ 的波浪号表示普遍覆盖群。",
    "qid": "Q1503309",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-morse",
    "kind": "theory",
    "name": "Morse 理论",
    "nameEn": "Morse theory",
    "year": 1934,
    "branch": "topology",
    "summary": "Morse 理论通过光滑函数的非退化临界点研究流形的拓扑。每越过一个临界值，子水平集按临界点指标添上一个胞腔。",
    "formula": "\\chi(M)=\\sum_p(-1)^{\\operatorname{ind}(p)}",
    "wikiTitle": "Morse theory",
    "sources": [
      "https://en.wikipedia.org/wiki/Morse_theory"
    ],
    "aliases": [
      "Morse theory",
      "莫尔斯理论",
      "摩尔斯理论"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "M 是闭流形，求和遍历一个 Morse 函数的全部临界点；ind(p) 是负 Hessian 方向的数目。",
    "qid": "Q2296951",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-differential-topology",
    "kind": "theory",
    "name": "微分拓扑",
    "nameEn": "Differential topology",
    "year": 1956,
    "branch": "topology",
    "summary": "微分拓扑研究光滑流形、嵌入和微分同胚。横截性、配边、手术及奇异球面揭示光滑结构与纯拓扑结构之间的差异。",
    "formula": "T_xM+T_xN=T_xX\\quad\\text{横截相交}",
    "wikiTitle": "Differential topology",
    "sources": [
      "https://en.wikipedia.org/wiki/Differential_topology"
    ],
    "aliases": [
      "Differential topology"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "M、N 是 X 的光滑子流形，此条件在每个交点 x∈M∩N 处成立。",
    "qid": "Q1224402",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-knots",
    "kind": "theory",
    "name": "纽结理论与 Jones 多项式",
    "nameEn": "Knot theory",
    "year": 1984,
    "branch": "topology",
    "summary": "纽结理论研究圆周在三维空间中的嵌入。Jones 多项式及量子不变量将结的可区分性连接到算子代数、表示论和统计物理。",
    "formula": "t^{-1}V_{L_+}-tV_{L_-}=(t^{1/2}-t^{-1/2})V_{L_0}",
    "wikiTitle": "Knot theory",
    "sources": [
      "https://en.wikipedia.org/wiki/Knot_theory"
    ],
    "aliases": [
      "Knot theory",
      "纽结理论与琼斯多项式",
      "琼斯多项式",
      "结理论"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "这是有向链环 Jones 多项式的一种 skein 约定，另以无结的多项式为 1 进行归一化。",
    "qid": "Q849798",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-gauge",
    "kind": "theory",
    "name": "规范理论与四维流形",
    "nameEn": "Gauge theory (mathematics)",
    "year": 1983,
    "branch": "topology",
    "summary": "规范理论把联络的曲率方程用于研究四维流形。Donaldson 与 Seiberg–Witten 不变量显示四维光滑结构具有格外丰富的性质。",
    "formula": "F_A^+=0",
    "wikiTitle": "Gauge theory (mathematics)",
    "sources": [
      "https://en.wikipedia.org/wiki/Gauge_theory_(mathematics)"
    ],
    "aliases": [
      "Gauge theory (mathematics)"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "在定向 Riemann 四维流形上，F_A^+ 是联络曲率的自对偶部分；该式为反自对偶方程。",
    "qid": "Q97356881",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-floer",
    "kind": "theory",
    "name": "Floer 同调",
    "nameEn": "Floer homology",
    "year": 1988,
    "branch": "topology",
    "summary": "Floer 同调把 Morse 理论推广到无穷维几何环境，以轨道或交点为生成元计数方程的流线。它在辛拓扑、三维流形和纽结理论中产生强不变量。",
    "formula": "HF=\\ker\\partial/\\operatorname{im}\\partial",
    "wikiTitle": "Floer homology",
    "sources": [
      "https://en.wikipedia.org/wiki/Floer_homology"
    ],
    "aliases": [
      "Floer homology",
      "弗洛尔同调",
      "弗洛尔同调理论"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "链复形的构造依赖具体的辛几何或规范理论问题；首先须证明微分满足 ∂²=0。",
    "qid": "Q652525",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-geometric-groups",
    "kind": "theory",
    "name": "几何群论",
    "nameEn": "Geometric group theory",
    "year": 1987,
    "branch": "topology",
    "summary": "几何群论通过群作用、Cayley 图和大尺度几何研究无限群。双曲性、拟等距与边界将代数性质转化为几何问题。",
    "formula": "d(g,h)=|g^{-1}h|_S",
    "wikiTitle": "Geometric group theory",
    "sources": [
      "https://en.wikipedia.org/wiki/Geometric_group_theory"
    ],
    "aliases": [
      "Geometric group theory"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "S 是群的有限对称生成集，|·|_S 表示最短词长。",
    "qid": "Q2662474",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-sheaves",
    "kind": "theory",
    "name": "层论",
    "nameEn": "Sheaf (mathematics)",
    "year": 1946,
    "branch": "topology",
    "summary": "层把局部数据及其粘合条件组织起来，是分析、拓扑和代数几何的共同语言。层上同调衡量局部可解问题的整体障碍。",
    "formula": "0\\to\\mathcal F(U\\cup V)\\to\\mathcal F(U)\\oplus\\mathcal F(V)\\to\\mathcal F(U\\cap V)",
    "wikiTitle": "Sheaf (mathematics)",
    "sources": [
      "https://en.wikipedia.org/wiki/Sheaf_(mathematics)"
    ],
    "aliases": [
      "Sheaf (mathematics)"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "F 是阿贝尔群层，U、V 是开集；末箭头取两次限制之差，此序列在前两项正合。",
    "qid": "Q595298",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-point-set",
    "kind": "theory",
    "name": "点集拓扑",
    "nameEn": "General topology",
    "year": 1914,
    "branch": "topology",
    "summary": "点集拓扑从开集、连续性和紧性出发刻画空间。Hausdorff 公理、乘积拓扑与紧性定理为几何和分析提供共同的结构基础。",
    "formula": "f\\text{ 连续}\\iff f^{-1}(U)\\text{ 对每个开集 }U\\text{ 都开}",
    "wikiTitle": "General topology",
    "sources": [
      "https://en.wikipedia.org/wiki/General_topology"
    ],
    "aliases": [
      "General topology"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "U 遍历目标空间的开集，f⁻¹(U) 的开性在定义域的拓扑中判断。",
    "qid": "Q621550",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-fixed-point",
    "kind": "theory",
    "name": "不动点理论",
    "nameEn": "Fixed-point theorem",
    "year": 1911,
    "branch": "topology",
    "summary": "不动点定理在紧性、凸性或同调条件下保证映射存在不变点。Brouwer、Lefschetz 与 Schauder 的结果广泛用于方程存在性和动力系统。",
    "formula": "f:\\overline B^n\\to\\overline B^n\\text{ 连续}\\ \\Longrightarrow\\ \\exists x,\\ f(x)=x",
    "wikiTitle": "Fixed-point theorem",
    "sources": [
      "https://en.wikipedia.org/wiki/Fixed-point_theorem"
    ],
    "aliases": [
      "Fixed-point theorem",
      "布劳威尔不动点定理",
      "布劳维尔不动点定理"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "B̄ⁿ 是欧氏空间中的闭单位球；这是 Brouwer 不动点定理。",
    "qid": "Q1422068",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-probability",
    "kind": "theory",
    "name": "概率公理化",
    "nameEn": "Probability theory",
    "year": 1933,
    "branch": "probability",
    "summary": "Kolmogorov 用概率空间和可数可加测度建立现代概率论。随机变量、独立性和条件期望由此获得统一的测度论定义。",
    "formula": "\\mathbb P\\!\\left(\\bigcup_n A_n\\right)=\\sum_n\\mathbb P(A_n)\\quad(A_n\\text{ 两两不交})",
    "wikiTitle": "Probability theory",
    "sources": [
      "https://en.wikipedia.org/wiki/Probability_theory"
    ],
    "aliases": [
      "Probability theory"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "A_n 是概率空间中两两不交的可测事件；这是可数可加性公理。",
    "qid": "Q5862903",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-limit-theorems",
    "kind": "theory",
    "name": "概率极限定理",
    "nameEn": "Central limit theorem",
    "year": 1812,
    "branch": "probability",
    "summary": "大数定律描述平均值的稳定，中心极限定理描述适当归一化后的高斯涨落。不同版本将独立假设推广至弱相关或鞅等情形。",
    "formula": "\\frac{S_n-n\\mu}{\\sigma\\sqrt n}\\xrightarrow{d}N(0,1)",
    "wikiTitle": "Central limit theorem",
    "sources": [
      "https://en.wikipedia.org/wiki/Central_limit_theorem"
    ],
    "aliases": [
      "Central limit theorem"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "X_i 独立同分布，均值 μ，方差 0<σ²<∞，S_n=X₁+⋯+X_n。",
    "qid": "Q190391",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-stochastic",
    "kind": "theory",
    "name": "随机过程",
    "nameEn": "Stochastic process",
    "year": 1906,
    "branch": "probability",
    "summary": "随机过程以时间或空间参数索引随机变量，刻画带有随机演化的系统。Markov 过程、平稳过程与样本路径方法建立了丰富的理论。",
    "formula": "\\mathbb P(X_{t+s}\\in A\\mid\\mathcal F_t)=P_s(X_t,A)",
    "wikiTitle": "Stochastic process",
    "sources": [
      "https://en.wikipedia.org/wiki/Stochastic_process"
    ],
    "aliases": [
      "Stochastic process"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "这是时间齐次 Markov 过程的条件分布公式，P_s 是其转移半群。",
    "qid": "Q176737",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-brownian",
    "kind": "theory",
    "name": "Brown 运动",
    "nameEn": "Brownian motion",
    "year": 1923,
    "branch": "probability",
    "summary": "Wiener 为 Brown 运动建立严格概率模型，其连续路径具有独立高斯增量。它把扩散方程、调和函数及随机分析联系起来。",
    "formula": "B_t-B_s\\sim N(0,t-s)\\qquad(t>s)",
    "wikiTitle": "Wiener process",
    "sources": [
      "https://en.wikipedia.org/wiki/Wiener_process"
    ],
    "aliases": [
      "Brownian motion",
      "布朗运动",
      "布朗运动理论"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "这里的 B 是一维标准 Brown 运动；此外还要求连续路径和独立增量，且 B₀=0。",
    "qid": "Q1056809",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-ito",
    "kind": "theory",
    "name": "Itô 随机分析",
    "nameEn": "Itô calculus",
    "year": 1944,
    "branch": "probability",
    "summary": "Itô 积分允许对 Brown 运动等半鞅积分。其链式法则包含二次变差修正项，是随机微分方程及扩散过程的核心工具。",
    "formula": "df(B_t)=f'(B_t)\\,dB_t+\\tfrac12f''(B_t)\\,dt",
    "wikiTitle": "Itô calculus",
    "sources": [
      "https://en.wikipedia.org/wiki/It%C3%B4_calculus"
    ],
    "aliases": [
      "Itô calculus",
      "伊藤随机分析",
      "伊藤积分",
      "伊藤公式"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "B 是一维标准 Brown 运动，f∈C²；二阶项来自二次变差 d⟨B⟩_t=dt。",
    "qid": "Q947053",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-martingale",
    "kind": "theory",
    "name": "鞅论",
    "nameEn": "Martingale theory",
    "year": 1953,
    "branch": "probability",
    "summary": "鞅刻画在已有信息下未来条件期望等于当前值的过程。Doob 的收敛、不等式与停止时理论成为概率分析的基础。",
    "formula": "\\mathbb E[M_t\\mid\\mathcal F_s]=M_s\\qquad(s\\le t)",
    "wikiTitle": "Martingale (probability theory)",
    "sources": [
      "https://en.wikipedia.org/wiki/Martingale_(probability_theory)"
    ],
    "aliases": [
      "Martingale theory"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "M 适应滤过 F_t，且每个 M_t 可积；等式按几乎处处意义成立。",
    "qid": "Q534112",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-ergodic",
    "kind": "theory",
    "name": "遍历论",
    "nameEn": "Ergodic theory",
    "year": 1931,
    "branch": "probability",
    "summary": "遍历论研究保测变换的长期统计规律。遍历定理在适当条件下把沿轨道的时间平均与空间积分联系起来，并在数论中产生重要应用。",
    "formula": "\\frac1N\\sum_{n=0}^{N-1}f(T^n x)\\longrightarrow\\int f\\,d\\mu\\quad\\text{遍历情形，几乎处处}",
    "wikiTitle": "Ergodic theory",
    "sources": [
      "https://en.wikipedia.org/wiki/Ergodic_theory"
    ],
    "aliases": [
      "Ergodic theory"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "T 是概率空间上的遍历保测变换，f∈L¹(μ)；这是 Birkhoff 逐点遍历定理。",
    "qid": "Q5498822",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-entropy",
    "kind": "theory",
    "name": "动力系统熵",
    "nameEn": "Kolmogorov–Sinai entropy",
    "year": 1958,
    "branch": "probability",
    "summary": "测度熵量化观察轨道时产生信息的渐近速率。Kolmogorov 与 Sinai 的不变量区分不同保测系统，并与统计物理和混沌联系起来。",
    "formula": "h_\\mu(T)=\\sup_{\\mathcal P}\\lim_{n\\to\\infty}\\frac1nH_\\mu\\!\\left(\\bigvee_{j=0}^{n-1}T^{-j}\\mathcal P\\right)",
    "wikiTitle": "Measure-preserving dynamical system",
    "sources": [
      "https://en.wikipedia.org/wiki/Measure-preserving_dynamical_system#Measure-theoretic_entropy",
      "https://www.wikidata.org/wiki/Q20180528"
    ],
    "aliases": [
      "Kolmogorov–Sinai entropy",
      "柯尔莫哥洛夫西奈熵",
      "科尔莫戈罗夫西奈熵",
      "测度熵",
      "测度论熵"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "上确界取有限可测分割，∨ 表示分割的共同细化，H_μ 为分割的 Shannon 熵。",
    "qid": "Q20180528",
    "wikiVerifiedOn": "2026-12-08",
    "wikiFragment": "Measure-theoretic_entropy",
    "wikiLinkScope": "section",
    "wikiLinkLabel": "Wikipedia：测度熵"
  },
  {
    "id": "theory-dynamics",
    "kind": "theory",
    "name": "动力系统",
    "nameEn": "Dynamical systems",
    "year": 1890,
    "branch": "probability",
    "summary": "动力系统研究确定规则的迭代或流。稳定性、周期轨道、双曲结构与混沌描述长期行为，并把微分方程、几何和统计规律联结起来。",
    "formula": "x_{n+1}=f(x_n),\\qquad\\dot x=V(x)",
    "wikiTitle": "Dynamical system",
    "sources": [
      "https://en.wikipedia.org/wiki/Dynamical_system"
    ],
    "aliases": [
      "Dynamical systems"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "第一式描述离散迭代，第二式描述由向量场生成的连续时间演化。",
    "qid": "Q638328",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-kam",
    "kind": "theory",
    "name": "KAM 理论",
    "nameEn": "Kolmogorov–Arnold–Moser theorem",
    "year": 1954,
    "branch": "probability",
    "summary": "KAM 理论证明满足丢番图条件的许多准周期轨道在小扰动下仍然存在。它解释 Hamilton 系统中稳定运动与混沌如何共存。",
    "formula": "|k\\cdot\\omega|\\ge\\gamma|k|^{-\\tau}\\qquad(k\\in\\mathbb Z^n\\setminus\\{0\\})",
    "wikiTitle": "Kolmogorov–Arnold–Moser theorem",
    "sources": [
      "https://en.wikipedia.org/wiki/Kolmogorov%E2%80%93Arnold%E2%80%93Moser_theorem"
    ],
    "aliases": [
      "Kolmogorov–Arnold–Moser theorem",
      "柯尔莫哥洛夫阿诺尔德莫泽定理",
      "科尔莫戈罗夫阿诺尔德莫泽定理",
      "科尔莫戈罗夫阿诺尔德莫泽理论"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "这是频率向量的丢番图条件；KAM 结论还要求相应非退化性、正则性及足够小的扰动。",
    "qid": "Q587081",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-complex-dynamics",
    "kind": "theory",
    "name": "复动力系统",
    "nameEn": "Complex dynamics",
    "year": 1918,
    "branch": "probability",
    "summary": "复动力系统研究全纯或有理映射的迭代。Fatou 集与 Julia 集区分稳定和敏感行为，参数空间则显示 Mandelbrot 集等分形结构。",
    "formula": "f_c(z)=z^2+c",
    "wikiTitle": "Complex dynamics",
    "sources": [
      "https://en.wikipedia.org/wiki/Complex_dynamics"
    ],
    "aliases": [
      "Complex dynamics"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "这是二次多项式族；填充 Julia 集由迭代轨道有界的点组成。",
    "qid": "Q264224",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-random-matrices",
    "kind": "theory",
    "name": "随机矩阵",
    "nameEn": "Random matrix",
    "year": 1955,
    "branch": "probability",
    "summary": "随机矩阵研究矩阵谱与特征向量的统计规律。Wigner 半圆律、普适性和特征值排斥连接量子混沌、数论与高维统计。",
    "formula": "\\rho(x)=\\begin{cases}\\dfrac{\\sqrt{4-x^2}}{2\\pi},&|x|\\le2,\\\\0,&|x|>2.\\end{cases}",
    "wikiTitle": "Random matrix",
    "sources": [
      "https://en.wikipedia.org/wiki/Random_matrix"
    ],
    "aliases": [
      "Random matrix"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "这是方差归一化后 Wigner 矩阵的极限半圆密度；矩阵分布需满足相应独立性与矩条件。",
    "qid": "Q176604",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-percolation",
    "kind": "theory",
    "name": "渗流与临界现象",
    "nameEn": "Percolation theory",
    "year": 1957,
    "branch": "probability",
    "summary": "渗流研究随机介质中连通簇的形成及临界阈值。二维共形不变性、SLE 与临界指数为统计物理提供了严格数学模型。",
    "formula": "\\theta(p)=\\mathbb P_p(0\\leftrightarrow\\infty)",
    "wikiTitle": "Percolation theory",
    "sources": [
      "https://en.wikipedia.org/wiki/Percolation_theory"
    ],
    "aliases": [
      "Percolation theory"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "在给定无限图的 Bernoulli 渗流模型中，θ(p) 是原点属于无穷开放簇的概率。",
    "qid": "Q900918",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-spde",
    "kind": "theory",
    "name": "随机偏微分方程",
    "nameEn": "Stochastic partial differential equation",
    "year": 1986,
    "branch": "probability",
    "summary": "随机偏微分方程用噪声驱动场的演化。奇异方程中的乘积和重整化问题促成正则结构等新工具，并应用于 KPZ 与统计场论。",
    "formula": "\\partial_t h=\\partial_x^2h+(\\partial_x h)^2+\\xi",
    "wikiTitle": "Stochastic partial differential equation",
    "sources": [
      "https://en.wikipedia.org/wiki/Stochastic_partial_differential_equation"
    ],
    "aliases": [
      "Stochastic partial differential equation"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "这是 KPZ 方程的形式写法；白噪声驱动时平方梯度需要重整化，不能按经典乘积直接解释。",
    "qid": "Q16979017",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-large-deviations",
    "kind": "theory",
    "name": "大偏差理论",
    "nameEn": "Large deviations theory",
    "year": 1966,
    "branch": "probability",
    "summary": "大偏差理论刻画远离典型行为的罕见事件概率，通常以指数速率衰减。速率函数与变分原理连接概率、统计物理和信息论。",
    "formula": "\\mathbb P(X_n\\in A)=\\exp\\!\\left[-n\\left(\\inf_{x\\in A}I(x)+o(1)\\right)\\right]",
    "wikiTitle": "Large deviations theory",
    "sources": [
      "https://en.wikipedia.org/wiki/Large_deviations_theory"
    ],
    "aliases": [
      "Large deviations theory"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "假设 (X_n) 满足速度 n、速率函数 I 的大偏差原理；此等式适用于 I 在集合内部与闭包上的下确界相同且有限的集合 A。",
    "qid": "Q3403615",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-set-theory",
    "kind": "theory",
    "name": "集合论",
    "nameEn": "Set theory",
    "year": 1874,
    "branch": "logic",
    "summary": "Cantor 引入基数与序数，揭示无穷集合具有不同规模。公理化集合论为现代数学提供基础，同时引出连续统假设与独立性问题。",
    "formula": "|\\mathbb N|<|\\mathbb R|=2^{\\aleph_0}",
    "wikiTitle": "Set theory",
    "sources": [
      "https://en.wikipedia.org/wiki/Set_theory"
    ],
    "aliases": [
      "Set theory"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "第一不等式是 Cantor 的不可数性结论；第二等式表示实数集的基数等于自然数幂集的基数。",
    "qid": "Q12482",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-incompleteness",
    "kind": "theory",
    "name": "Gödel 不完备性定理",
    "nameEn": "Gödel's incompleteness theorems",
    "year": 1931,
    "branch": "logic",
    "summary": "足够表达初等算术的一致、可有效公理化系统不可能证明所有算术真命题。在标准条件下，它也不能在自身内部证明自己的相容性。",
    "formula": "T\\nvdash\\operatorname{Con}(T)",
    "wikiTitle": "Gödel's incompleteness theorems",
    "sources": [
      "https://en.wikipedia.org/wiki/G%C3%B6del%27s_incompleteness_theorems"
    ],
    "aliases": [
      "Gödel's incompleteness theorems",
      "哥德尔不完备性定理",
      "哥德尔第一不完备性定理",
      "哥德尔第二不完备性定理"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "T 为一致、可有效公理化并包含足够算术的理论；Con(T) 使用标准的可证明性编码。",
    "qid": "Q200787",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-computability",
    "kind": "theory",
    "name": "可计算性理论",
    "nameEn": "Computability theory",
    "year": 1936,
    "branch": "logic",
    "summary": "可计算性理论以 Turing 机、递归函数和 λ 演算刻画有效计算。停机问题的不可判定性表明算法能力存在严格的数学界限。",
    "formula": "K=\\{\\langle M,x\\rangle:M(x)\\text{ 停机}\\}\\quad\\text{不可判定}",
    "wikiTitle": "Computability theory",
    "sources": [
      "https://en.wikipedia.org/wiki/Computability_theory"
    ],
    "aliases": [
      "Computability theory"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "M 是 Turing 机，x 是输入，尖括号表示有效编码。",
    "qid": "Q818930",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-model-theory",
    "kind": "theory",
    "name": "模型论",
    "nameEn": "Model theory",
    "year": 1915,
    "branch": "logic",
    "summary": "模型论研究形式语言、公理系统与其数学模型之间的关系。紧致性、消去量词、稳定性与 o 极小性在代数及数论中具有深刻应用。",
    "formula": "T\\text{ 有模型}\\iff T\\text{ 的每个有限子集有模型}",
    "wikiTitle": "Model theory",
    "sources": [
      "https://en.wikipedia.org/wiki/Model_theory"
    ],
    "aliases": [
      "Model theory"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "T 是一阶逻辑句子的集合；这是紧致性定理，不一般适用于完全语义的二阶逻辑。",
    "qid": "Q467606",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-proof-theory",
    "kind": "theory",
    "name": "证明论",
    "nameEn": "Proof theory",
    "year": 1935,
    "branch": "logic",
    "summary": "证明论把形式证明本身作为数学对象，研究规范化、消去和一致性强度。Gentzen 的序列演算与切消定理是其主要工具。",
    "formula": "\\frac{\\Gamma\\vdash A\\qquad\\Delta,A\\vdash B}{\\Gamma,\\Delta\\vdash B}",
    "wikiTitle": "Proof theory",
    "sources": [
      "https://en.wikipedia.org/wiki/Proof_theory"
    ],
    "aliases": [
      "Proof theory"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "此处展示切规则；切消定理断言适当的序列演算中可以消去对该规则的使用。",
    "qid": "Q852732",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-forcing",
    "kind": "theory",
    "name": "力迫法",
    "nameEn": "Forcing (mathematics)",
    "year": 1963,
    "branch": "logic",
    "summary": "Cohen 的力迫法构造集合论模型的扩张，证明连续统假设等命题相对于通常公理的独立性。条件与泛性成为现代集合论的基本语言。",
    "formula": "M\\subseteq M[G]",
    "wikiTitle": "Forcing (mathematics)",
    "sources": [
      "https://en.wikipedia.org/wiki/Forcing_(mathematics)"
    ],
    "aliases": [
      "Forcing (mathematics)"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "典型设置取集合论的可数传递模型 M，以及相对于 M 泛的滤子 G；M[G] 是相应泛扩张。",
    "qid": "Q1003136",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-type-theory",
    "kind": "theory",
    "name": "类型论",
    "nameEn": "Type theory",
    "year": 1908,
    "branch": "logic",
    "summary": "类型论为表达式赋予类型以组织形式推理，并避免部分自指悖论。依赖类型与同伦类型论进一步连接构造性证明、程序与空间。",
    "formula": "\\Gamma\\vdash a:A",
    "wikiTitle": "Type theory",
    "sources": [
      "https://en.wikipedia.org/wiki/Type_theory"
    ],
    "aliases": [
      "Type theory"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "Γ 是上下文，判断式表示在 Γ 的假设下项 a 具有类型 A。",
    "qid": "Q1056428",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-descriptive",
    "kind": "theory",
    "name": "描述集合论",
    "nameEn": "Descriptive set theory",
    "year": 1917,
    "branch": "logic",
    "summary": "描述集合论研究 Polish 空间中可定义集合的复杂度。Borel 层级、解析集和决定性把点集结构、逻辑与测度问题联系起来。",
    "formula": "\\mathbf\\Sigma^0_1\\subseteq\\mathbf\\Sigma^0_2\\subseteq\\cdots",
    "wikiTitle": "Descriptive set theory",
    "sources": [
      "https://en.wikipedia.org/wiki/Descriptive_set_theory"
    ],
    "aliases": [
      "Descriptive set theory"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "在 Polish 空间中，Σ⁰₁ 为开集，Σ⁰₂ 为 Fσ 集；这里展示 Borel 层级的有限层。",
    "qid": "Q225869",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-boolean",
    "kind": "theory",
    "name": "布尔代数",
    "nameEn": "Boolean algebra",
    "year": 1847,
    "branch": "logic",
    "summary": "布尔代数以代数运算表达命题逻辑与集合运算。它既为逻辑、数字电路奠基，也通过 Stone 对偶与拓扑空间建立联系。",
    "formula": "a\\wedge(b\\vee c)=(a\\wedge b)\\vee(a\\wedge c)",
    "wikiTitle": "Boolean algebra",
    "sources": [
      "https://en.wikipedia.org/wiki/Boolean_algebra"
    ],
    "aliases": [
      "Boolean algebra"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "∧ 与 ∨ 分别表示布尔代数中的交与并；这是分配律。",
    "qid": "Q173183",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-intuitionism",
    "kind": "theory",
    "name": "直觉主义与构造数学",
    "nameEn": "Intuitionism",
    "year": 1907,
    "branch": "logic",
    "summary": "直觉主义要求数学存在性具有构造内容，不普遍接受排中律。Heyting 形式化其逻辑，构造性分析和类型论继续发展了这一观点。",
    "formula": "\\neg\\neg P\\to P\\quad\\text{在直觉主义逻辑中并非普遍成立}",
    "wikiTitle": "Intuitionism",
    "sources": [
      "https://en.wikipedia.org/wiki/Intuitionism"
    ],
    "aliases": [
      "Intuitionism"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "双重否定消去在经典逻辑中成立，但不是直觉主义逻辑的一般推理规则。",
    "qid": "Q10879018",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-numerical",
    "kind": "theory",
    "name": "数值分析",
    "nameEn": "Numerical analysis",
    "year": 1947,
    "branch": "applied",
    "summary": "数值分析研究数学问题的近似算法及误差、稳定性与收敛性。它把线性代数、微分方程和计算机算法连接到科学计算。",
    "formula": "\\kappa(A)=\\|A\\|\\,\\|A^{-1}\\|",
    "wikiTitle": "Numerical analysis",
    "sources": [
      "https://en.wikipedia.org/wiki/Numerical_analysis"
    ],
    "aliases": [
      "Numerical analysis"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "A 是可逆矩阵，采用相容的矩阵范数；κ(A) 衡量相对扰动可能造成的放大。",
    "qid": "Q11216",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-optimization",
    "kind": "theory",
    "name": "数学优化",
    "nameEn": "Mathematical optimization",
    "year": 1947,
    "branch": "applied",
    "summary": "优化研究约束条件下目标函数的极值。线性规划、凸分析、对偶性及最优控制提供可分析、可计算的方法，应用于科学与工程。",
    "formula": "\\min_x f(x)\\quad\\text{s.t. }g_i(x)\\le0",
    "wikiTitle": "Mathematical optimization",
    "sources": [
      "https://en.wikipedia.org/wiki/Mathematical_optimization"
    ],
    "aliases": [
      "Mathematical optimization"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "f 是目标函数，g_i≤0 定义可行域；存在性、最优性条件和算法取决于问题结构。",
    "qid": "Q141495",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-game",
    "kind": "theory",
    "name": "博弈论",
    "nameEn": "Game theory",
    "year": 1944,
    "branch": "applied",
    "summary": "博弈论以策略、收益与均衡研究多个决策者的互动。极小极大定理和 Nash 均衡为竞争、合作及经济模型提供数学基础。",
    "formula": "u_i(s_i^*,s_{-i}^*)\\ge u_i(s_i,s_{-i}^*)",
    "wikiTitle": "Game theory",
    "sources": [
      "https://en.wikipedia.org/wiki/Game_theory"
    ],
    "aliases": [
      "Game theory"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "对每位参与者 i 及每种允许的单方偏离 s_i 均成立；s* 为 Nash 均衡。",
    "qid": "Q44455",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-information",
    "kind": "theory",
    "name": "信息论",
    "nameEn": "Information theory",
    "year": 1948,
    "branch": "applied",
    "summary": "Shannon 以熵量化信息和不确定性，建立数据压缩与噪声信道传输的极限。编码、概率和通信由此获得共同的理论基础。",
    "formula": "H(X)=-\\sum_xp(x)\\log_2p(x)",
    "wikiTitle": "Information theory",
    "sources": [
      "https://en.wikipedia.org/wiki/Information_theory"
    ],
    "aliases": [
      "Information theory"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "X 为离散随机变量，采用 0 log₂0=0 的约定，熵以 bit 为单位。",
    "qid": "Q131222",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-control",
    "kind": "theory",
    "name": "控制理论",
    "nameEn": "Control theory",
    "year": 1960,
    "branch": "applied",
    "summary": "控制理论研究如何通过输入改变动态系统的状态。可控性、反馈、最优控制及 Kalman 滤波把动力学、优化与估计结合起来。",
    "formula": "\\dot x=Ax+Bu",
    "wikiTitle": "Control theory",
    "sources": [
      "https://en.wikipedia.org/wiki/Control_theory"
    ],
    "aliases": [
      "Control theory"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "这是有限维线性时间不变系统，x 为状态，u 为控制输入。",
    "qid": "Q6501221",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-graph",
    "kind": "theory",
    "name": "图论",
    "nameEn": "Graph theory",
    "year": 1736,
    "branch": "applied",
    "summary": "图论以顶点和边抽象连接关系，起源于 Euler 的七桥问题。匹配、着色、网络结构和谱方法广泛连接组合数学与计算机科学。",
    "formula": "\\sum_{v\\in V}\\deg(v)=2|E|",
    "wikiTitle": "Graph theory",
    "sources": [
      "https://en.wikipedia.org/wiki/Graph_theory"
    ],
    "aliases": [
      "Graph theory"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "G 为有限无向图，环在度数中计两次；这是握手引理。",
    "qid": "Q131476",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-combinatorics",
    "kind": "theory",
    "name": "组合数学",
    "nameEn": "Combinatorics",
    "year": 1930,
    "branch": "applied",
    "summary": "组合数学研究离散结构的计数、构造与极值。生成函数、设计、拟阵及代数组合把有限问题与代数、概率和几何联系起来。",
    "formula": "\\sum_{k=0}^n\\binom nk=2^n",
    "wikiTitle": "Combinatorics",
    "sources": [
      "https://en.wikipedia.org/wiki/Combinatorics"
    ],
    "aliases": [
      "Combinatorics"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "n 是非负整数；左侧按子集大小分类计数一个 n 元集合的全部子集。",
    "qid": "Q76592",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-ramsey",
    "kind": "theory",
    "name": "Ramsey 理论",
    "nameEn": "Ramsey theory",
    "year": 1930,
    "branch": "applied",
    "summary": "Ramsey 理论研究足够大的系统中不可避免的有序子结构。有限染色中的单色配置与极值组合、逻辑和数论发生广泛联系。",
    "formula": "\\forall r,s\\ge2\\ \\exists N:\\quad K_N\\longrightarrow(K_r,K_s)",
    "wikiTitle": "Ramsey theory",
    "sources": [
      "https://en.wikipedia.org/wiki/Ramsey_theory"
    ],
    "aliases": [
      "Ramsey theory",
      "拉姆齐理论",
      "拉姆齐定理"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "箭头表示 K_N 的每种红蓝边染色都含一个红色 K_r 或一个蓝色 K_s。",
    "qid": "Q1336170",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-probabilistic-method",
    "kind": "theory",
    "name": "概率方法",
    "nameEn": "Probabilistic method",
    "year": 1947,
    "branch": "applied",
    "summary": "概率方法通过证明随机对象以正概率满足性质，建立确定对象的存在性。局部引理、集中不等式与随机图已成为组合数学的核心工具。",
    "formula": "\\mathbb P(X\\text{ 具有性质 }\\mathcal P)>0\\ \\Longrightarrow\\ \\exists X\\in\\mathcal P",
    "wikiTitle": "Probabilistic method",
    "sources": [
      "https://en.wikipedia.org/wiki/Probabilistic_method"
    ],
    "aliases": [
      "Probabilistic method"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "在适当概率空间中具有正概率的事件非空，因此至少存在一个满足性质的对象。",
    "qid": "Q3333679",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-complexity",
    "kind": "theory",
    "name": "计算复杂性",
    "nameEn": "Computational complexity theory",
    "year": 1971,
    "branch": "applied",
    "summary": "复杂性理论按时间、空间及其他计算资源分类问题。NP 完全性、随机化与交互证明刻画高效算法的能力与可能障碍。",
    "formula": "\\mathrm P\\subseteq\\mathrm{NP}",
    "wikiTitle": "Computational complexity theory",
    "sources": [
      "https://en.wikipedia.org/wiki/Computational_complexity_theory"
    ],
    "aliases": [
      "Computational complexity theory"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "P 与 NP 是确定性多项式时间可判定问题类及多项式时间可验证问题类。",
    "qid": "Q205084",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-statistics",
    "kind": "theory",
    "name": "数理统计",
    "nameEn": "Mathematical statistics",
    "year": 1922,
    "branch": "applied",
    "summary": "数理统计用概率模型从数据推断未知量。估计、充分性、假设检验及决策论在抽样不确定性下提供可量化的方法。",
    "formula": "\\widehat\\theta_{\\rm MLE}=\\arg\\max_\\theta\\prod_i p_\\theta(x_i)",
    "wikiTitle": "Mathematical statistics",
    "sources": [
      "https://en.wikipedia.org/wiki/Mathematical_statistics"
    ],
    "aliases": [
      "Mathematical statistics"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "观测在给定参数 θ 下独立，p_θ 为概率质量函数或密度；极大值可能不唯一或不取到。",
    "qid": "Q745328",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-mechanics",
    "kind": "theory",
    "name": "分析力学",
    "nameEn": "Analytical mechanics",
    "year": 1788,
    "branch": "applied",
    "summary": "分析力学以广义坐标、作用量与 Hamilton 方程描述运动。它从经典物理中发展出辛几何、变分法和可积系统等数学结构。",
    "formula": "\\dot q_i=\\frac{\\partial H}{\\partial p_i},\\qquad\\dot p_i=-\\frac{\\partial H}{\\partial q_i}",
    "wikiTitle": "Analytical mechanics",
    "sources": [
      "https://en.wikipedia.org/wiki/Analytical_mechanics"
    ],
    "aliases": [
      "Analytical mechanics"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "q_i、p_i 是正则坐标和共轭动量，H 是 Hamilton 函数。",
    "qid": "Q21653530",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-integrable",
    "kind": "theory",
    "name": "可积系统",
    "nameEn": "Integrable system",
    "year": 1838,
    "branch": "applied",
    "summary": "可积系统具有足够多的守恒量或可精确求解的结构。孤子、Lax 对与代数几何方法将微分方程、几何和表示论联系起来。",
    "formula": "\\dot L=[P,L]",
    "wikiTitle": "Integrable system",
    "sources": [
      "https://en.wikipedia.org/wiki/Integrable_system"
    ],
    "aliases": [
      "Integrable system"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "这是 Lax 方程；在适当条件下演化保持 L 的谱，是许多可积系统的一种表述。",
    "qid": "Q1957758",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-fractals",
    "kind": "theory",
    "name": "分形几何",
    "nameEn": "Fractal geometry",
    "year": 1975,
    "branch": "applied",
    "summary": "分形几何研究跨尺度重复和非整数维结构。Hausdorff 维数与自相似性刻画经典光滑几何难以描述的集合与随机路径。",
    "formula": "\\dim_H C=\\frac{\\log2}{\\log3}\\quad(C\\text{ 为三分 Cantor 集})",
    "wikiTitle": "Fractal",
    "sources": [
      "https://en.wikipedia.org/wiki/Fractal"
    ],
    "aliases": [
      "Fractal geometry"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "C 从单位区间反复删除每段的开中间三分之一得到。",
    "qid": "Q81392",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-finite-elements",
    "kind": "theory",
    "name": "有限元方法",
    "nameEn": "Finite element method",
    "year": 1956,
    "branch": "applied",
    "summary": "有限元将连续变分问题投影到局部分片多项式空间。网格、误差估计与自适应方法使复杂区域上的偏微分方程能够可靠计算。",
    "formula": "a(u_h,v_h)=\\ell(v_h)\\qquad(v_h\\in V_h)",
    "wikiTitle": "Finite element method",
    "sources": [
      "https://en.wikipedia.org/wiki/Finite_element_method"
    ],
    "aliases": [
      "Finite element method"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "V_h 是有限维试验空间，a 与 ℓ 来自连续问题的弱形式；这是符合型 Galerkin 离散。",
    "qid": "Q220184",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-exterior-algebra",
    "kind": "theory",
    "name": "外代数与微分形式",
    "nameEn": "Exterior algebra",
    "year": 1844,
    "branch": "algebra",
    "summary": "Grassmann 的外代数以反对称乘积处理面积、体积与多线性结构。流形上的微分形式及外微分把向量分析中的积分定理统一起来。",
    "formula": "v\\wedge v=0,\\quad v\\wedge w=-w\\wedge v,\\quad d^2=0",
    "wikiTitle": "Exterior algebra",
    "sources": [
      "https://en.wikipedia.org/wiki/Exterior_algebra"
    ],
    "aliases": [
      "Exterior algebra"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "前两式属于外代数；最后一式为流形上微分形式的外微分恒等式。",
    "qid": "Q1196652",
    "wikiVerifiedOn": "2026-12-08"
  },
  {
    "id": "theory-hilbert-tenth",
    "kind": "theory",
    "name": "Hilbert 第十问题",
    "nameEn": "Hilbert's tenth problem",
    "year": 1970,
    "branch": "logic",
    "summary": "Hilbert 第十问题要求判定整数系数多项式是否有整数解的统一算法。Davis、Putnam、Robinson 与 Matiyasevich 的工作证明这样的算法不存在。",
    "formula": "\\{\\text{丢番图可定义集合}\\}=\\{\\text{递归可枚举集合}\\}",
    "wikiTitle": "Hilbert's tenth problem",
    "sources": [
      "https://en.wikipedia.org/wiki/Hilbert%27s_tenth_problem"
    ],
    "aliases": [
      "Hilbert's tenth problem",
      "希尔伯特第十问题",
      "希尔伯特第十个问题"
    ],
    "yearLabel": "代表性里程碑",
    "formulaNote": "这里的集合是 N^k 的子集；丢番图可定义指可用整系数多项式方程及存在量词表示。",
    "qid": "Q986147",
    "wikiVerifiedOn": "2026-12-08"
  }
];
