import { people } from './people.js';
import { theories } from './theories.js';

const peopleById = new Map(people.map(p => [p.id, p]));
const theoriesById = new Map(theories.map(t => [t.id, t]));

// Every attribution is explicit. Broad-area associations use a correspondingly modest role.
const workRows = [
  ['euler','complex:欧拉公式','zeta:Euler 乘积','graph:七桥问题','variational:奠基','mechanics:奠基'],
  ['dalembert','pde:弦振动方程','mechanics:达朗贝尔原理'],
  ['lagrange','variational:Euler–Lagrange 方程','mechanics:分析力学','groups:置换思想先驱'],
  ['laplace','probability:分析概率论','limit-theorems:中心极限定理的早期工作','potential:Laplace 方程'],
  ['legendre','quadratic-reciprocity:Legendre 符号与互反律研究','prime-number:素数计数猜想','complex:椭圆积分'],
  ['gauss','quadratic-reciprocity:首个完整证明','algebraic-number:二次型与分圆','geometry-numbers:格与二次型先驱','riemannian:曲面内蕴曲率'],
  ['poisson','probability:Poisson 分布','potential:Poisson 方程','mechanics:Poisson 括号'],
  ['fourier','fourier:奠基','pde:热传导方程'],
  ['bolzano','set-theory:无穷集合的早期研究','riemann-integral:实分析严密化'],
  ['cauchy','complex:奠基','residue:建立留数理论','groups:置换与有限群'],
  ['lobachevsky','non-euclidean:双曲几何的奠基者'],
  ['babbage','numerical:差分机与数学表','computability:可编程计算的先驱'],
  ['germain','fermat:特定素数指数的进展','pde:弹性曲面理论'],
  ['abel','galois:根式不可解性先驱','complex:椭圆函数','elliptic-curves:椭圆积分'],
  ['jacobi','complex:椭圆函数','mechanics:Hamilton–Jacobi 方法','variational:Jacobi 条件'],
  ['dirichlet','dirichlet-primes:证明','fourier:收敛条件','algebraic-number:单位定理'],
  ['hamilton','noncommutative:四元数','mechanics:Hamilton 力学'],
  ['grassmann','exterior-algebra:创立外代数'],
  ['liouville','transcendence:首次构造超越数','complex:Liouville 定理','mechanics:相空间体积守恒'],
  ['galois','galois:创立','groups:根式可解性与群'],
  ['kummer','algebraic-number:理想数','fermat:正则素数情形'],
  ['weierstrass','complex:解析函数理论','variational:极值理论','riemann-integral:分析严密化'],
  ['boole','boolean:创立'],
  ['sylvester','invariant:经典不变量理论','combinatorics:分拆与组合研究'],
  ['cayley','groups:抽象群论先驱','invariant:经典不变量理论','algebraic-geometry:代数曲线与曲面'],
  ['hermite','transcendence:e 的超越性','algebraic-number:二次型','modular-forms:椭圆模函数'],
  ['kronecker','algebraic-number:数域与复乘','galois:代数方程理论'],
  ['riemann','riemannian:创立','riemann-integral:定义','zeta:复解析研究','riemann-roch:Riemann 不等式','complex:黎曼曲面'],
  ['dedekind','algebraic-number:理想理论','rings:抽象结构先驱','galois:域论'],
  ['clebsch','algebraic-geometry:曲线与曲面','invariant:不变量研究'],
  ['lie','lie:创立','pde:连续变换群'],
  ['cantor','set-theory:创立','point-set:点集研究'],
  ['klein','groups:几何中的群作用','non-euclidean:射影模型','modular-forms:模函数'],
  ['poincare','algebraic-topology:创立基本群与同调方法','poincare:提出猜想','dynamics:定性动力学','modular-forms:自守函数'],
  ['hilbert','invariant:有限生成定理','hilbert:积分方程与谱方法','algebraic-number:数论报告','proof-theory:Hilbert 纲领','hilbert-tenth:提出问题'],
  ['minkowski','geometry-numbers:创立','algebraic-number:格方法'],
  ['frobenius','representation:群特征标理论','groups:有限群研究'],
  ['hurwitz','complex:复分析定理','algebraic-geometry:曲线与分歧','algebraic-number:数论研究'],
  ['hadamard','prime-number:独立证明','pde:适定性','riemannian:负曲率几何'],
  ['de-la-vallee-poussin','prime-number:独立证明','fourier:求和与近似'],
  ['peano','proof-theory:算术公理','point-set:空间填充曲线'],
  ['frege','proof-theory:形式逻辑奠基','type-theory:逻辑基础先驱'],
  ['lebesgue','measure:创立积分','fourier:积分与 Fourier 理论'],
  ['borel','measure:Borel 集与测度','probability:零一律与可数概率','descriptive:Borel 集'],
  ['hausdorff','point-set:拓扑空间公理','fractals:Hausdorff 维数','descriptive:集合层级'],
  ['zermelo','set-theory:公理化与良序定理'],
  ['noether','rings:Noether 环与理想理论','commutative:奠基','invariant:结构方法','variational:对称性与守恒律'],
  ['artin','class-field:Artin 互反律','galois:现代叙述','braids:辫群表示','noncommutative:Artin–Wedderburn 理论'],
  ['hecke','modular-forms:Hecke 算子与 L 函数','algebraic-number:数域的解析方法'],
  ['hardy','circle-method:共同创立','zeta:零点研究','modular-forms:Ramanujan 相关工作'],
  ['littlewood','circle-method:共同创立','fourier:收敛与不等式','zeta:解析数论'],
  ['ramanujan','modular-forms:模方程与 mock theta 函数','circle-method:分拆渐近式','combinatorics:整数分拆'],
  ['weyl','representation:紧群与 Lie 群表示','riemannian:几何与物理','harmonic:等分布方法'],
  ['cartan','lie:Lie 代数结构与分类','exterior-algebra:外微分系统','riemannian:活动标架'],
  ['henri-cartan','several-complex:Stein 空间与层上同调','sheaves:Cartan 定理','homological:共同系统化'],
  ['brouwer','fixed-point:证明 Brouwer 不动点定理','intuitionism:创立','point-set:维数与不变域'],
  ['banach','functional:Banach 空间与基础定理','measure:测度理论'],
  ['steinhaus','functional:一致有界原理的共同奠基','probability:概率与随机级数'],
  ['sierpinski','set-theory:集合论研究','point-set:拓扑研究','fractals:Sierpiński 集合'],
  ['kuratowski','point-set:闭包公理','graph:平面图判据','set-theory:集合论'],
  ['von-neumann','operator:von Neumann 代数','ergodic:平均遍历定理','game:极小极大定理','hilbert:算子与量子理论'],
  ['godel','incompleteness:证明','model-theory:完备性定理','set-theory:可构造宇宙'],
  ['turing','computability:Turing 机与不可判定性','complexity:计算模型先驱'],
  ['church','computability:λ 演算与不可判定性','type-theory:简单类型论'],
  ['tarski','model-theory:真与模型','boolean:代数逻辑'],
  ['kolmogorov','probability:概率公理化','entropy:测度熵','kam:奠基','limit-theorems:大数定律'],
  ['markov','stochastic:Markov 链','limit-theorems:相关变量的极限定理'],
  ['chebyshev','limit-theorems:矩与概率界','prime-number:素数计数界','numerical:逼近多项式'],
  ['lyapunov','dynamics:稳定性理论','limit-theorems:Lyapunov 条件'],
  ['wiener','brownian:Wiener 测度','harmonic:Tauberian 理论','control:控制论先驱'],
  ['levy','stochastic:Lévy 过程','limit-theorems:稳定分布','brownian:路径性质'],
  ['doob','martingale:系统建立鞅论','stochastic:随机过程基础'],
  ['ito','ito:创立随机积分','stochastic:扩散过程'],
  ['feller','probability:概率基础','stochastic:Markov 半群'],
  ['frechet','functional:度量空间与函数空间','probability:随机变量与极值'],
  ['riesz-f','functional:对偶与表示定理','hilbert:算子理论'],
  ['riesz-m','harmonic:插值与奇异积分','fourier:Fourier 级数'],
  ['schwarz','complex:Schwarz 引理与映射','minimal-surfaces:曲面构造'],
  ['schwartz','distributions:系统创立分布论','functional:拓扑向量空间'],
  ['sobolev','sobolev:创立','pde:弱解方法','distributions:广义函数先驱'],
  ['leray','navier-stokes:全局弱解','homological:谱序列先驱','pde:弱解方法'],
  ['schauder','fixed-point:Schauder 不动点定理','pde:椭圆方程估计'],
  ['lax','pde:双曲守恒律','integrable:Lax 对','numerical:稳定性与收敛'],
  ['courant','pde:变分与边值问题','finite-elements:早期变分离散方法'],
  ['fritz-john','pde:偏微分方程','optimization:Fritz John 条件'],
  ['federer','minimal-surfaces:几何测度论','measure:整流集合与流'],
  ['de-giorgi','pde:椭圆正则性','minimal-surfaces:极小曲面与周长','variational:Γ 收敛'],
  ['nash','game:Nash 均衡','riemannian:等距嵌入','pde:椭圆与抛物正则性'],
  ['nirenberg','pde:非线性椭圆方程','riemannian:嵌入与曲率问题'],
  ['hormander','pde:线性偏微分算子','distributions:波前集','several-complex:L² 方法'],
  ['calderon','harmonic:奇异积分','pde:边界与逆问题'],
  ['zygmund','harmonic:奇异积分理论','fourier:三角级数'],
  ['stein','harmonic:调和分析与奇异积分','several-complex:多复变中的分析'],
  ['carleson','fourier:几乎处处收敛','complex-dynamics:动力系统','harmonic:Carleson 测度'],
  ['fefferman','harmonic:奇异积分与函数空间','pde:分析方法','several-complex:复几何分析'],
  ['bourgain','harmonic:调和分析','ergodic:逐点遍历理论','pde:非线性方程','additive:组合方法'],
  ['tao','additive:Green–Tao 定理','harmonic:调和分析','pde:非线性方程','random-matrices:普适性研究'],
  ['caffarelli','pde:自由边界与正则性','optimal-transport:Monge–Ampère 正则性'],
  ['villani','optimal-transport:最优输运理论','pde:动力学方程'],
  ['figalli','optimal-transport:最优输运与正则性','pde:自由边界'],
  ['vazquez','pde:非线性扩散','sobolev:扩散方程的函数分析方法'],
  ['evans','pde:非线性方程','variational:变分与弱解'],
  ['lions-pierre','pde:非线性偏微分方程','variational:集中紧性','game:平均场博弈'],
  ['lions-jacques','control:分布参数系统的控制','numerical:偏微分方程数值方法','pde:变分方法'],
  ['ladyzhenskaya','navier-stokes:流体方程分析','pde:抛物方程'],
  ['kovalevskaya','pde:Cauchy–Kovalevskaya 定理','integrable:刚体可积情形'],
  ['julia','complex-dynamics:全纯迭代先驱'],
  ['fatou','complex-dynamics:全纯迭代先驱','measure:Fatou 引理'],
  ['birkhoff','ergodic:逐点遍历定理','dynamics:轨道与系统'],
  ['eberhard-hopf','ergodic:遍历定理与测地流','dynamics:Hopf 分岔'],
  ['sinai','entropy:Kolmogorov–Sinai 熵','dynamics:双曲系统','probability:统计物理的概率方法'],
  ['arnold','kam:KAM 理论','symplectic:Hamilton 几何','dynamics:稳定与奇点'],
  ['moser','kam:KAM 理论','dynamics:Hamilton 动力学','pde:非线性分析'],
  ['smale','differential-topology:h 配边与高维庞加莱猜想','dynamics:双曲动力系统'],
  ['sullivan','homotopy:有理同伦论','complex-dynamics:无游荡域定理','differential-topology:流形拓扑'],
  ['thurston','geometrization:提出几何化纲领','teichmuller:低维几何','differential-topology:叶状结构'],
  ['milnor','differential-topology:奇异球面','morse:Morse 理论','complex-dynamics:复动力系统'],
  ['bott','homotopy:Bott 周期性','morse:非退化临界流形','k-theory:拓扑 K 理论'],
  ['atiyah','index:共同证明','k-theory:拓扑 K 理论','gauge:规范理论与拓扑'],
  ['singer','index:共同证明','gauge:规范理论'],
  ['hirzebruch','riemann-roch:Hirzebruch–Riemann–Roch 定理','cohomology:特征类','k-theory:拓扑 K 理论'],
  ['chern','cohomology:Chern 类','riemannian:整体微分几何','exterior-algebra:移动标架与微分形式'],
  ['weil','weil:提出猜想','algebraic-number:adèle 方法','algebraic-geometry:代数几何基础'],
  ['grothendieck','schemes:系统建立概形理论','etale:建立理论框架','riemann-roch:Grothendieck 推广','homological:导出函子与范畴方法','k-theory:创立 K₀'],
  ['serre','sheaves:代数相干层','homotopy:同伦群研究','algebraic-number:Galois 表示','modular-forms:模性猜想'],
  ['deligne','weil:完成黎曼假设部分','hodge:混合 Hodge 理论','etale:权与上同调'],
  ['mumford','moduli:几何不变量理论与模空间','algebraic-geometry:曲面与阿贝尔簇','invariant:几何不变量理论'],
  ['zariski','algebraic-geometry:代数方法与奇点','commutative:几何中的交换代数'],
  ['lefschetz','algebraic-topology:Lefschetz 不动点定理','algebraic-geometry:代数簇拓扑','fixed-point:Lefschetz 公式'],
  ['hodge','hodge:创立','algebraic-geometry:代数循环'],
  ['kodaira','algebraic-geometry:曲面分类','hodge:Kähler 几何与消没定理'],
  ['hironaka','algebraic-geometry:特征零奇点消解','schemes:奇点与双有理几何'],
  ['hartshorne','algebraic-geometry:代数几何','schemes:概形与上同调'],
  ['griffiths','hodge:周期与变分','algebraic-geometry:复代数几何'],
  ['manin','algebraic-geometry:代数簇与动机','algebraic-number:算术几何','local-global:Brauer–Manin 障碍'],
  ['faltings','algebraic-geometry:Mordell 猜想','algebraic-number:算术几何','p-adic:p 进 Hodge 理论'],
  ['wiles','modularity:半稳定模性','fermat:证明','iwasawa:岩泽理论研究'],
  ['taylor','modularity:共同证明与推广','langlands:自守性提升','fermat:Taylor–Wiles 方法'],
  ['ribet','fermat:ε 猜想与费马大定理的归约','modular-forms:模表示与降层'],
  ['langlands','langlands:提出纲领','modular-forms:自守表示与 L 函数'],
  ['lang','algebraic-number:数论与算术几何','algebraic-geometry:阿贝尔簇'],
  ['tate','class-field:Tate 论题','elliptic-curves:算术与 Tate 曲线','p-adic:p 进理论','iwasawa:共同奠基'],
  ['shimura','modular-forms:模形式与复乘','modularity:早期模性构想','algebraic-number:Shimura 簇'],
  ['taniyama','modularity:模性构想的先驱','algebraic-number:阿贝尔簇与数论'],
  ['hasse','local-global:局部—整体理论','class-field:局部与整体类域论','elliptic-curves:有限域点数界'],
  ['chevalley','class-field:idèle 语言','lie:代数群','algebraic-geometry:代数几何'],
  ['takagi','class-field:存在定理'],
  ['krull','commutative:维数与赋值','rings:理想理论'],
  ['nakayama','rings:Nakayama 引理','noncommutative:非交换环论'],
  ['nagata','commutative:局部环与反例','algebraic-geometry:代数簇'],
  ['matsumura','commutative:交换环与维数理论'],
  ['kaplansky','rings:环与模','operator:算子代数'],
  ['jacobson','noncommutative:环与代数结构','lie:Lie 代数'],
  ['brauer','representation:模表示论','noncommutative:Brauer 群','groups:有限群'],
  ['burnside','groups:有限群理论','representation:群表示'],
  ['schur','representation:Schur 引理与表示','combinatorics:Schur 函数'],
  ['hall','groups:可解群与 Hall 子群'],
  ['john-conway','groups:有限单群与格','knots:结不变量','game:组合博弈'],
  ['thompson','groups:有限单群分类','representation:有限群结构'],
  ['feit','groups:Feit–Thompson 奇数阶定理','representation:有限群表示'],
  ['gorenstein','groups:有限单群分类'],
  ['borcherds','vertex:顶点代数与月光猜想','modular-forms:自守乘积','lie:广义 Kac–Moody 代数'],
  ['lusztig','geometric-rep:几何表示论','representation:特征标与典范基','hopf:量子群'],
  ['kazhdan','representation:表示论','geometric-rep:Kazhdan–Lusztig 理论','geometric-groups:性质 T'],
  ['bernstein','representation:表示论','geometric-rep:D 模方法','pde:Bernstein–Sato 多项式'],
  ['gelfand','functional:赋范代数','representation:无限维表示','integrable:可积系统'],
  ['harish-chandra','representation:半单 Lie 群表示','harmonic:Lie 群上的调和分析'],
  ['mackey','representation:群表示与诱导','ergodic:遍历与群作用'],
  ['howe','representation:对偶对与 theta 对应','modular-forms:theta 提升'],
  ['borel-armand','lie:代数群','algebraic-topology:Lie 群拓扑','algebraic-number:算术群'],
  ['sergei-novikov','differential-topology:流形与拓扑不变量','integrable:可积系统','algebraic-topology:同伦方法'],
  ['pontryagin','algebraic-topology:特征类与同伦','control:极大值原理'],
  ['pavel-alexandrov','point-set:紧性与拓扑','algebraic-topology:同调理论'],
  ['alexander','algebraic-topology:Alexander 对偶','knots:Alexander 多项式'],
  ['hurewicz','homotopy:Hurewicz 定理','point-set:维数理论'],
  ['whitney','differential-topology:嵌入与微分结构','cohomology:Stiefel–Whitney 类'],
  ['hopf','algebraic-topology:Hopf 不变量与纤维化','hopf:Hopf 代数的拓扑源头'],
  ['whitehead','homotopy:CW 复形与同伦等价'],
  ['steenrod','cohomology:Steenrod 运算','algebraic-topology:纤维丛'],
  ['eilenberg','category:共同创立','homological:同调代数','algebraic-topology:公理化同调'],
  ['mac-lane','category:共同创立','homological:同调代数'],
  ['quillen','k-theory:高阶代数 K 理论','homotopy:模型范畴'],
  ['adams','homotopy:稳定同伦与谱序列','k-theory:Adams 运算'],
  ['wall','differential-topology:手术理论','algebraic-topology:流形分类'],
  ['thom','differential-topology:配边理论','cohomology:Thom 同构','dynamics:奇点与灾变理论'],
  ['haefliger','differential-topology:叶状结构与嵌入'],
  ['freedman','poincare:四维拓扑情形','differential-topology:四维流形拓扑'],
  ['donaldson','gauge:四维流形不变量','symplectic:辛几何','algebraic-geometry:Kähler 度量'],
  ['taubes','gauge:规范理论','symplectic:Seiberg–Witten 与伪全纯曲线'],
  ['uhlenbeck','gauge:联络的紧性与正则性','variational:几何变分问题'],
  ['schoen','riemannian:标量曲率','minimal-surfaces:极小曲面','pde:几何分析'],
  ['yau','calabi-yau:证明 Calabi 猜想','riemannian:几何分析','minimal-surfaces:极小曲面'],
  ['richard-hamilton','ricci:创立','riemannian:几何演化方程'],
  ['perelman','ricci:熵与非塌缩','poincare:三维情形的证明','geometrization:完成证明'],
  ['gromov','geometric-groups:双曲群','symplectic:伪全纯曲线','riemannian:整体与度量几何'],
  ['cheeger','riemannian:比较几何与塌缩','hilbert:几何谱理论'],
  ['berger','riemannian:整体几何与 holonomy'],
  ['alexandrov','riemannian:度量曲率与凸曲面'],
  ['peter-sarnak','modular-forms:自守形式','zeta:谱与数论','dynamics:算术量子混沌'],
  ['selberg','sieve:Selberg 筛','prime-number:初等证明','modular-forms:迹公式'],
  ['erdos','probabilistic-method:系统发展','prime-number:初等证明','graph:极值图论','additive:加性数论'],
  ['siegel','algebraic-number:解析数论','diophantine:逼近与整点','modular-forms:Siegel 模形式'],
  ['vinogradov','circle-method:三素数定理','zeta:指数和方法'],
  ['linnik','prime-number:算术级数的最小素数','sieve:大筛先驱','ergodic:遍历方法与数论'],
  ['bombieri','sieve:大筛与 Bombieri–Vinogradov 定理','diophantine:丢番图几何'],
  ['roth','diophantine:Roth 定理','additive:三项等差数列'],
  ['schmidt','diophantine:子空间定理','geometry-numbers:数的几何'],
  ['baker','transcendence:对数线性形式','diophantine:有效逼近'],
  ['schneider','transcendence:Gelfond–Schneider 定理'],
  ['mahler','transcendence:Mahler 方法','p-adic:p 进分析','geometry-numbers:凸体方法'],
  ['davenport','geometry-numbers:格与二次型','circle-method:加法数论'],
  ['mordell','elliptic-curves:有理点有限生成','diophantine:丢番图方程'],
  ['vaughan','circle-method:圆法','sieve:解析数论方法'],
  ['montgomery','zeta:零点对相关','sieve:大筛','random-matrices:ζ 零点的谱联系'],
  ['soundararajan','zeta:L 函数与矩','modular-forms:解析数论'],
  ['maynard','sieve:多维筛与小间距','prime-number:素数间距'],
  ['zhang','sieve:素数分布估计','prime-number:有界素数间距'],
  ['ben-green','additive:Green–Tao 定理','prime-number:素数中的加法结构'],
  ['gowers','additive:Gowers 范数与 Szemerédi 定理','functional:Banach 空间','combinatorics:组合方法'],
  ['szemeredi','additive:Szemerédi 定理','graph:图的正则性引理'],
  ['lovasz','graph:图论与极值组合','optimization:组合优化','combinatorics:代数组合'],
  ['tutte','graph:图的结构与匹配','combinatorics:拟阵理论'],
  ['ramsey','ramsey:Ramsey 定理','proof-theory:数学基础'],
  ['polya','combinatorics:Pólya 计数','complex:复函数','probability:随机游走'],
  ['szego','fourier:正交多项式与渐近','complex:分析方法'],
  ['rota','combinatorics:关联代数与 Möbius 反演'],
  ['stanley','combinatorics:枚举与代数组合','commutative:组合交换代数'],
  ['schrijver','optimization:组合优化','graph:图论与多面体'],
  ['alon','probabilistic-method:概率组合','graph:极值图论','combinatorics:多项式方法'],
  ['matousek','combinatorics:离散几何','optimization:计算几何'],
  ['margulis','ergodic:齐性动力学','lie:格点与刚性','algebraic-number:Oppenheim 猜想'],
  ['furstenberg','ergodic:遍历论的数论应用','additive:多重回归','probability:随机矩阵乘积'],
  ['ratner','ergodic:幺幂流与测度分类','dynamics:齐性动力学'],
  ['lindenstrauss','ergodic:测度刚性','algebraic-number:算术量子唯一遍历'],
  ['mirzakhani','teichmuller:曲面模空间与动力学','moduli:Weil–Petersson 体积','ergodic:模空间中的轨道闭包'],
  ['avila','dynamics:一维动力学','ergodic:遍历方法'],
  ['mcmullen','complex-dynamics:复动力系统','teichmuller:模空间与曲面'],
  ['yoccoz','dynamics:圆周动力学与小除数','complex-dynamics:复多项式迭代'],
  ['reshetikhin','hopf:量子群','knots:Reshetikhin–Turaev 不变量','integrable:量子可积系统'],
  ['kontsevich','mirror:同调镜像对称','moduli:曲线模空间','algebraic-geometry:变形量子化'],
  ['witten','knots:量子场论与结不变量','gauge:Seiberg–Witten 理论','mirror:数学物理中的镜像对称'],
  ['connes','noncomm-geometry:创立非交换几何','operator:算子代数'],
  ['jones','knots:Jones 多项式','operator:子因子理论'],
  ['drinfeld','langlands:函数域 GL₂ 对应','hopf:量子群','algebraic-geometry:Drinfeld 模'],
  ['lafforgue','langlands:函数域 GLₙ 对应'],
  ['ngo','langlands:基本引理','algebraic-geometry:Hitchin 纤维化'],
  ['scholze','perfectoid:创立','p-adic:p 进 Hodge 理论','langlands:算术几何方法'],
  ['bhargava','algebraic-number:高次合成律与数域计数','elliptic-curves:Selmer 群与秩'],
  ['venkatesh','algebraic-number:解析与算术几何','langlands:自守形式','ergodic:数论中的动力学方法'],
  ['viazovska','modular-forms:模形式构造','geometry-numbers:八维球堆积'],
  ['huh','combinatorics:拟阵与对数凹性','hodge:组合 Hodge 理论'],
  ['birkar','minimal-model:双有理几何与有界性'],
  ['vojta','diophantine:丢番图逼近','algebraic-geometry:算术几何猜想'],
  ['mori','minimal-model:Mori 理论与翻转','algebraic-geometry:高维双有理几何'],
  ['kollar','minimal-model:双有理几何','algebraic-geometry:有理曲线与奇点'],
  ['voisin','hodge:Hodge 理论与代数循环','algebraic-geometry:复代数几何'],
  ['simpson','hodge:非阿贝尔 Hodge 理论','moduli:Higgs 丛模空间'],
  ['beilinson','geometric-rep:几何表示论','algebraic-geometry:动机与导出范畴','k-theory:高阶调节子'],
  ['bloch','algebraic-geometry:代数循环','k-theory:高阶 Chow 群'],
  ['suslin','k-theory:代数 K 理论','algebraic-geometry:动机上同调'],
  ['voevodsky','homotopy:同伦代数几何','algebraic-geometry:动机上同调','type-theory:单价基础'],
  ['rost','algebraic-number:二次型与 Galois 上同调','algebraic-geometry:代数循环'],
  ['lurie','higher-category:高阶范畴与高阶 topos','algebraic-geometry:导出代数几何'],
  ['lawvere','category:范畴逻辑','type-theory:逻辑的范畴基础'],
  ['cohen','forcing:创立','set-theory:连续统假设的独立性'],
  ['robinson','model-theory:非标准分析'],
  ['julia-robinson','hilbert-tenth:不可判定性的关键工作','computability:可判定性研究'],
  ['martin-davis','hilbert-tenth:DPRM 定理','computability:可计算性'],
  ['matiyasevich','hilbert-tenth:完成否定解答','computability:丢番图表示'],
  ['kleene','computability:递归函数论','proof-theory:元数学'],
  ['post','computability:递归可枚举集','proof-theory:形式系统'],
  ['gentzen','proof-theory:序列演算与切消','incompleteness:算术一致性证明'],
  ['skolem','model-theory:Löwenheim–Skolem 定理','set-theory:模型与公理'],
  ['fraenkel','set-theory:ZF 公理与置换模型'],
  ['shelah','model-theory:分类理论','set-theory:PCF 理论'],
  ['hrushovski','model-theory:稳定性与几何方法','algebraic-geometry:模型论的算术应用'],
  ['woodin','set-theory:大基数与决定性','descriptive:投射集合'],
  ['solovay','forcing:力迫模型','set-theory:可测性与选择公理'],
  ['keisler','model-theory:模型论与非标准分析'],
  ['martinlof','type-theory:依赖类型论','probability:算法随机性'],
  ['smirnov','percolation:共形不变性','complex:离散复分析'],
  ['werner','percolation:SLE 与平面随机曲线','brownian:二维 Brown 路径'],
  ['hairer','spde:正则结构','stochastic:随机分析'],
  ['duminil-copin','percolation:相变与临界现象'],
  ['kesten','percolation:临界阈值','stochastic:随机游走'],
  ['schramm','percolation:Schramm–Loewner 演化','complex:随机共形几何'],
  ['lawler','brownian:Brown 路径与 SLE','stochastic:随机游走'],
  ['stroock','stochastic:扩散与鞅问题','ito:随机分析'],
  ['varadhan','large-deviations:大偏差理论','stochastic:扩散过程'],
  ['okounkov','representation:渐近表示论','probability:随机分拆','algebraic-geometry:枚举几何'],
  ['vershik','representation:渐近表示论','ergodic:遍历论'],
  ['kac','probability:概率方法','hilbert:谱与几何','brownian:Feynman–Kac 公式'],
  ['ulam','probability:Monte Carlo 方法','set-theory:测度与大基数','numerical:计算方法'],
  ['shannon','information:创立','boolean:开关电路'],
  ['lovelace','computability:早期算法与计算构想'],
  ['cartwright','complex:整函数','dynamics:非线性振荡'],
  ['maschke','representation:Maschke 定理'],
  ['lindemann','transcendence:π 的超越性'],
  ['weber','algebraic-number:数论与复乘','class-field:早期类域思想'],
  ['ostrowski','p-adic:绝对值分类','numerical:数值与逼近'],
];

// Curated conceptual associations, not invented historical teacher–student links.
const theoryPairs = [
  ['quadratic-reciprocity','class-field'],['class-field','langlands'],['class-field','algebraic-number'],['class-field','local-global'],['class-field','p-adic'],
  ['langlands','modular-forms'],['langlands','representation'],['langlands','geometric-rep'],['langlands','etale'],['langlands','perfectoid'],
  ['zeta','prime-number'],['zeta','dirichlet-primes'],['zeta','modular-forms'],['zeta','random-matrices'],['prime-number','sieve'],['prime-number','circle-method'],
  ['elliptic-curves','modularity'],['elliptic-curves','algebraic-geometry'],['elliptic-curves','iwasawa'],['elliptic-curves','diophantine'],['modularity','fermat'],['modularity','modular-forms'],
  ['algebraic-number','galois'],['algebraic-number','commutative'],['algebraic-number','geometry-numbers'],['iwasawa','p-adic'],['perfectoid','p-adic'],['perfectoid','schemes'],
  ['weil','etale'],['weil','zeta'],['diophantine','transcendence'],['diophantine','local-global'],['arithmetic-dynamics','elliptic-curves'],['arithmetic-dynamics','dynamics'],
  ['additive','ergodic'],['additive','sieve'],['additive','circle-method'],['additive','ramsey'],['geometry-numbers','optimization'],
  ['galois','groups'],['groups','representation'],['groups','lie'],['groups','geometric-groups'],['rings','commutative'],['rings','noncommutative'],
  ['invariant','groups'],['invariant','algebraic-geometry'],['invariant','moduli'],['representation','geometric-rep'],['representation','harmonic'],['representation','hopf'],
  ['lie','riemannian'],['lie','exterior-algebra'],['homological','commutative'],['homological','category'],['homological','cohomology'],['category','higher-category'],
  ['higher-category','homotopy'],['higher-category','type-theory'],['k-theory','index'],['k-theory','homotopy'],['hopf','integrable'],['vertex','modular-forms'],['vertex','representation'],
  ['braids','knots'],['braids','groups'],['fourier','harmonic'],['fourier','pde'],['fourier','hilbert'],['complex','residue'],['complex','riemann-integral'],['complex','several-complex'],
  ['complex','non-euclidean'],['measure','riemann-integral'],['measure','probability'],['measure','functional'],['functional','hilbert'],['functional','operator'],['functional','sobolev'],
  ['distributions','sobolev'],['distributions','fourier'],['pde','sobolev'],['pde','navier-stokes'],['pde','variational'],['pde','potential'],['pde','spde'],['pde','finite-elements'],
  ['operator','noncomm-geometry'],['variational','minimal-surfaces'],['potential','brownian'],['several-complex','sheaves'],['several-complex','hodge'],['wavelets','fourier'],['wavelets','numerical'],
  ['optimal-transport','probability'],['optimal-transport','riemannian'],['optimal-transport','optimization'],['riemannian','ricci'],['riemannian','non-euclidean'],['riemannian','minimal-surfaces'],
  ['algebraic-geometry','schemes'],['schemes','commutative'],['schemes','etale'],['schemes','sheaves'],['hodge','algebraic-geometry'],['hodge','cohomology'],['riemann-roch','index'],['riemann-roch','intersection'],
  ['intersection','algebraic-geometry'],['moduli','algebraic-geometry'],['moduli','teichmuller'],['minimal-model','algebraic-geometry'],['symplectic','mechanics'],['symplectic','floer'],['mirror','symplectic'],
  ['mirror','calabi-yau'],['mirror','higher-category'],['ricci','geometrization'],['ricci','poincare'],['calabi-yau','hodge'],['calabi-yau','pde'],['teichmuller','dynamics'],['tropical','combinatorics'],['tropical','algebraic-geometry'],
  ['algebraic-topology','homotopy'],['algebraic-topology','cohomology'],['algebraic-topology','point-set'],['cohomology','exterior-algebra'],['poincare','geometrization'],['morse','differential-topology'],['morse','floer'],
  ['knots','gauge'],['gauge','differential-topology'],['gauge','pde'],['geometric-groups','non-euclidean'],['sheaves','homological'],['point-set','set-theory'],['fixed-point','algebraic-topology'],['fixed-point','functional'],['fixed-point','game'],
  ['probability','limit-theorems'],['probability','stochastic'],['stochastic','brownian'],['brownian','ito'],['ito','martingale'],['ergodic','dynamics'],['ergodic','entropy'],['dynamics','kam'],['dynamics','complex-dynamics'],
  ['kam','mechanics'],['complex-dynamics','complex'],['complex-dynamics','fractals'],['random-matrices','representation'],['percolation','graph'],['percolation','complex'],['spde','ito'],['large-deviations','probability'],['large-deviations','statistics'],
  ['set-theory','forcing'],['set-theory','descriptive'],['set-theory','incompleteness'],['incompleteness','proof-theory'],['computability','hilbert-tenth'],['computability','complexity'],['model-theory','proof-theory'],['model-theory','algebraic-geometry'],
  ['type-theory','proof-theory'],['type-theory','intuitionism'],['boolean','set-theory'],['boolean','information'],['numerical','optimization'],['numerical','finite-elements'],['optimization','control'],['optimization','game'],
  ['information','probability'],['graph','combinatorics'],['combinatorics','ramsey'],['combinatorics','probabilistic-method'],['probabilistic-method','probability'],['complexity','combinatorics'],['statistics','probability'],['mechanics','integrable'],['fractals','measure'],
];

// Exact P800 entity matches independently confirmed through the live SPARQL endpoint.
const workEvidence = new Map([
  [
    "galois/theory-galois",
    {
      "verification": "wikidata",
      "property": "P800",
      "statementId": "http://www.wikidata.org/entity/statement/Q7091-7d55f727-42aa-d05f-3404-e7dc4a0e1712",
      "checkedAt": "2026-12-08",
      "wikidataSource": "https://www.wikidata.org/wiki/Q7091#P800",
      "referenceUrls": [
        "https://www.wikidata.org/wiki/Q7091#P800"
      ],
      "verificationScope": "entity-association"
    }
  ],
  [
    "boole/theory-boolean",
    {
      "verification": "wikidata",
      "property": "P800",
      "statementId": "http://www.wikidata.org/entity/statement/Q134661-837e21cf-4f05-449e-d09c-2f6e5c8b0769",
      "checkedAt": "2026-12-08",
      "wikidataSource": "https://www.wikidata.org/wiki/Q134661#P800",
      "referenceUrls": [
        "https://www.wikidata.org/wiki/Q134661#P800"
      ],
      "verificationScope": "entity-association"
    }
  ],
  [
    "riemann/theory-riemannian",
    {
      "verification": "wikidata",
      "property": "P800",
      "statementId": "http://www.wikidata.org/entity/statement/Q42299-78D69835-5C74-4280-8387-B03515A4E33E",
      "checkedAt": "2026-12-08",
      "wikidataSource": "https://www.wikidata.org/wiki/Q42299#P800",
      "referenceUrls": [
        "https://www.wikidata.org/wiki/Q42299#P800"
      ],
      "verificationScope": "entity-association"
    }
  ],
  [
    "riemann/theory-riemann-integral",
    {
      "verification": "wikidata",
      "property": "P800",
      "statementId": "http://www.wikidata.org/entity/statement/Q42299-47752137-420f-22ae-04c9-c6cb1848810a",
      "checkedAt": "2026-12-08",
      "wikidataSource": "https://www.wikidata.org/wiki/Q42299#P800",
      "referenceUrls": [
        "https://www.wikidata.org/wiki/Q42299#P800"
      ],
      "verificationScope": "entity-association"
    }
  ],
  [
    "riemann/theory-zeta",
    {
      "verification": "wikidata",
      "property": "P800",
      "statementId": "http://www.wikidata.org/entity/statement/Q42299-c476ed3d-4c9f-e2a6-f8db-9d1c88b9884f",
      "checkedAt": "2026-12-08",
      "wikidataSource": "https://www.wikidata.org/wiki/Q42299#P800",
      "referenceUrls": [
        "https://www.wikidata.org/wiki/Q42299#P800"
      ],
      "verificationScope": "entity-association"
    }
  ],
  [
    "lie/theory-lie",
    {
      "verification": "wikidata",
      "property": "P800",
      "statementId": "http://www.wikidata.org/entity/statement/Q30769-8ca67667-4247-f4dc-53b5-c165c22e40cd",
      "checkedAt": "2026-12-08",
      "wikidataSource": "https://www.wikidata.org/wiki/Q30769#P800",
      "referenceUrls": [
        "https://www.wikidata.org/wiki/Q30769#P800"
      ],
      "verificationScope": "entity-association"
    }
  ],
  [
    "poincare/theory-poincare",
    {
      "verification": "wikidata",
      "property": "P800",
      "statementId": "http://www.wikidata.org/entity/statement/Q81082-ba2c9e47-43dc-c1c3-510b-14c50d07b7a9",
      "checkedAt": "2026-12-08",
      "wikidataSource": "https://www.wikidata.org/wiki/Q81082#P800",
      "referenceUrls": [
        "https://www.wikidata.org/wiki/Q81082#P800"
      ],
      "verificationScope": "entity-association"
    }
  ],
  [
    "frobenius/theory-representation",
    {
      "verification": "wikidata",
      "property": "P800",
      "statementId": "http://www.wikidata.org/entity/statement/Q57228-6def3d85-4248-9792-8f05-30fac0b86b48",
      "checkedAt": "2026-12-08",
      "wikidataSource": "https://www.wikidata.org/wiki/Q57228#P800",
      "referenceUrls": [
        "https://www.wikidata.org/wiki/Q57228#P800"
      ],
      "verificationScope": "entity-association"
    }
  ],
  [
    "lebesgue/theory-measure",
    {
      "verification": "wikidata",
      "property": "P800",
      "statementId": "http://www.wikidata.org/entity/statement/Q206005-3206a59b-4b22-45ca-24c6-68594375abb1",
      "checkedAt": "2026-12-08",
      "wikidataSource": "https://www.wikidata.org/wiki/Q206005#P800",
      "referenceUrls": [
        "https://www.wikidata.org/wiki/Q206005#P800"
      ],
      "verificationScope": "entity-association"
    }
  ],
  [
    "hardy/theory-circle-method",
    {
      "verification": "wikidata",
      "property": "P800",
      "statementId": "http://www.wikidata.org/entity/statement/Q184337-2513861d-4662-b101-522e-16969d8e0744",
      "checkedAt": "2026-12-08",
      "wikidataSource": "https://www.wikidata.org/wiki/Q184337#P800",
      "referenceUrls": [
        "https://www.wikidata.org/wiki/Q184337#P800"
      ],
      "verificationScope": "entity-association"
    }
  ],
  [
    "littlewood/theory-circle-method",
    {
      "verification": "wikidata",
      "property": "P800",
      "statementId": "http://www.wikidata.org/entity/statement/Q353426-e910659d-42e5-e877-feeb-a93d2dac51aa",
      "checkedAt": "2026-12-08",
      "wikidataSource": "https://www.wikidata.org/wiki/Q353426#P800",
      "referenceUrls": [
        "https://www.wikidata.org/wiki/Q353426#P800"
      ],
      "verificationScope": "entity-association"
    }
  ],
  [
    "godel/theory-incompleteness",
    {
      "verification": "wikidata",
      "property": "P800",
      "statementId": "http://www.wikidata.org/entity/statement/Q41390-07A5A64F-8F3D-46B9-831F-94C63C5951F4",
      "checkedAt": "2026-12-08",
      "wikidataSource": "https://www.wikidata.org/wiki/Q41390#P800",
      "referenceUrls": [
        "https://www.wikidata.org/wiki/Q41390#P800"
      ],
      "verificationScope": "entity-association"
    }
  ],
  [
    "kolmogorov/theory-kam",
    {
      "verification": "wikidata",
      "property": "P800",
      "statementId": "http://www.wikidata.org/entity/statement/Q153224-4995f7f1-4ace-ffbe-8459-446885c1897e",
      "checkedAt": "2026-12-08",
      "wikidataSource": "https://www.wikidata.org/wiki/Q153224#P800",
      "referenceUrls": [
        "https://www.wikidata.org/wiki/Q153224#P800"
      ],
      "verificationScope": "entity-association"
    }
  ],
  [
    "chebyshev/theory-prime-number",
    {
      "verification": "wikidata",
      "property": "P800",
      "statementId": "http://www.wikidata.org/entity/statement/Q206012-fef1700b-4694-7361-317f-75f4173ff8d9",
      "checkedAt": "2026-12-08",
      "wikidataSource": "https://www.wikidata.org/wiki/Q206012#P800",
      "referenceUrls": [
        "https://www.wikidata.org/wiki/Q206012#P800"
      ],
      "verificationScope": "entity-association"
    }
  ],
  [
    "ito/theory-ito",
    {
      "verification": "wikidata",
      "property": "P800",
      "statementId": "http://www.wikidata.org/entity/statement/Q455616-d0ed3a12-46eb-cdc9-916f-5fe890936cc9",
      "checkedAt": "2026-12-08",
      "wikidataSource": "https://www.wikidata.org/wiki/Q455616#P800",
      "referenceUrls": [
        "https://www.wikidata.org/wiki/Q455616#P800"
      ],
      "verificationScope": "entity-association"
    }
  ],
  [
    "schwartz/theory-distributions",
    {
      "verification": "wikidata",
      "property": "P800",
      "statementId": "http://www.wikidata.org/entity/statement/Q212081-05e6e2e1-4f49-ea79-445f-b276b6dc853e",
      "checkedAt": "2026-12-08",
      "wikidataSource": "https://www.wikidata.org/wiki/Q212081#P800",
      "referenceUrls": [
        "https://www.wikidata.org/wiki/Q212081#P800"
      ],
      "verificationScope": "entity-association"
    }
  ],
  [
    "sobolev/theory-sobolev",
    {
      "verification": "wikidata",
      "property": "P800",
      "statementId": "http://www.wikidata.org/entity/statement/Q323337-f4f17f96-4676-171f-93bc-a67ccdabf389",
      "checkedAt": "2026-12-08",
      "wikidataSource": "https://www.wikidata.org/wiki/Q323337#P800",
      "referenceUrls": [
        "https://www.wikidata.org/wiki/Q323337#P800"
      ],
      "verificationScope": "entity-association"
    }
  ],
  [
    "arnold/theory-kam",
    {
      "verification": "wikidata",
      "property": "P800",
      "statementId": "http://www.wikidata.org/entity/statement/Q157642-f1de9bff-454a-d274-7b5d-065ad06329d6",
      "checkedAt": "2026-12-08",
      "wikidataSource": "https://www.wikidata.org/wiki/Q157642#P800",
      "referenceUrls": [
        "https://www.wikidata.org/wiki/Q157642#P800"
      ],
      "verificationScope": "entity-association"
    }
  ],
  [
    "moser/theory-kam",
    {
      "verification": "wikidata",
      "property": "P800",
      "statementId": "http://www.wikidata.org/entity/statement/Q65209-48ca0d1a-4ccb-d40b-fe9d-98d06469271a",
      "checkedAt": "2026-12-08",
      "wikidataSource": "https://www.wikidata.org/wiki/Q65209#P800",
      "referenceUrls": [
        "https://www.wikidata.org/wiki/Q65209#P800"
      ],
      "verificationScope": "entity-association"
    }
  ],
  [
    "atiyah/theory-index",
    {
      "verification": "wikidata",
      "property": "P800",
      "statementId": "http://www.wikidata.org/entity/statement/Q208356-dc3cc8e5-4533-d7a0-d676-56218c042c88",
      "checkedAt": "2026-12-08",
      "wikidataSource": "https://www.wikidata.org/wiki/Q208356#P800",
      "referenceUrls": [
        "https://www.wikidata.org/wiki/Q208356#P800"
      ],
      "verificationScope": "entity-association"
    }
  ],
  [
    "singer/theory-index",
    {
      "verification": "wikidata",
      "property": "P800",
      "statementId": "http://www.wikidata.org/entity/statement/Q353407-e012ab6a-4c35-5592-dd4a-a7b0c4ce5cc9",
      "checkedAt": "2026-12-08",
      "wikidataSource": "https://www.wikidata.org/wiki/Q353407#P800",
      "referenceUrls": [
        "https://www.wikidata.org/wiki/Q353407#P800"
      ],
      "verificationScope": "entity-association"
    }
  ],
  [
    "weil/theory-weil",
    {
      "verification": "wikidata",
      "property": "P800",
      "statementId": "http://www.wikidata.org/entity/statement/Q323232-d7e95bd9-4c88-27af-c653-afda40fb45a7",
      "checkedAt": "2026-12-08",
      "wikidataSource": "https://www.wikidata.org/wiki/Q323232#P800",
      "referenceUrls": [
        "https://www.wikidata.org/wiki/Q323232#P800"
      ],
      "verificationScope": "entity-association"
    }
  ],
  [
    "hodge/theory-hodge",
    {
      "verification": "wikidata",
      "property": "P800",
      "statementId": "http://www.wikidata.org/entity/statement/Q1356359-b98cbcbf-4707-4124-30c5-6e2e34b49a64",
      "checkedAt": "2026-12-08",
      "wikidataSource": "https://www.wikidata.org/wiki/Q1356359#P800",
      "referenceUrls": [
        "https://www.wikidata.org/wiki/Q1356359#P800"
      ],
      "verificationScope": "entity-association"
    }
  ],
  [
    "shimura/theory-modularity",
    {
      "verification": "wikidata",
      "property": "P800",
      "statementId": "http://www.wikidata.org/entity/statement/Q353411-55df56ef-4b70-7a71-b352-c9065f63e6cb",
      "checkedAt": "2026-12-08",
      "wikidataSource": "https://www.wikidata.org/wiki/Q353411#P800",
      "referenceUrls": [
        "https://www.wikidata.org/wiki/Q353411#P800"
      ],
      "verificationScope": "entity-association"
    }
  ],
  [
    "taniyama/theory-modularity",
    {
      "verification": "wikidata",
      "property": "P800",
      "statementId": "http://www.wikidata.org/entity/statement/Q351405-7b6f9e7a-4b55-5f7f-89ce-4a7f70160298",
      "checkedAt": "2026-12-08",
      "wikidataSource": "https://www.wikidata.org/wiki/Q351405#P800",
      "referenceUrls": [
        "https://www.wikidata.org/wiki/Q351405#P800"
      ],
      "verificationScope": "entity-association"
    }
  ],
  [
    "hasse/theory-local-global",
    {
      "verification": "wikidata",
      "property": "P800",
      "statementId": "http://www.wikidata.org/entity/statement/Q61768-fd5363e3-4ad4-b694-2979-dfb3a3ac4e11",
      "checkedAt": "2026-12-08",
      "wikidataSource": "https://www.wikidata.org/wiki/Q61768#P800",
      "referenceUrls": [
        "https://www.wikidata.org/wiki/Q61768#P800"
      ],
      "verificationScope": "entity-association"
    }
  ],
  [
    "hopf/theory-hopf",
    {
      "verification": "wikidata",
      "property": "P800",
      "statementId": "http://www.wikidata.org/entity/statement/Q78448-5cfde4a9-428d-3145-ed7c-db217a17acd0",
      "checkedAt": "2026-12-08",
      "wikidataSource": "https://www.wikidata.org/wiki/Q78448#P800",
      "referenceUrls": [
        "https://www.wikidata.org/wiki/Q78448#P800"
      ],
      "verificationScope": "entity-association"
    }
  ],
  [
    "freedman/theory-poincare",
    {
      "verification": "wikidata",
      "property": "P800",
      "statementId": "http://www.wikidata.org/entity/statement/Q333494-8C1AAC7B-3C6F-45C4-BF61-C23671AE0D3A",
      "checkedAt": "2026-12-08",
      "wikidataSource": "https://www.wikidata.org/wiki/Q333494#P800",
      "referenceUrls": [
        "https://www.wikidata.org/wiki/Q333494#P800"
      ],
      "verificationScope": "entity-association"
    }
  ],
  [
    "richard-hamilton/theory-ricci",
    {
      "verification": "wikidata",
      "property": "P800",
      "statementId": "http://www.wikidata.org/entity/statement/Q239904-00ea2948-416b-b2f4-a418-f88be0262249",
      "checkedAt": "2026-12-08",
      "wikidataSource": "https://www.wikidata.org/wiki/Q239904#P800",
      "referenceUrls": [
        "https://www.wikidata.org/wiki/Q239904#P800"
      ],
      "verificationScope": "entity-association"
    }
  ],
  [
    "perelman/theory-poincare",
    {
      "verification": "wikidata",
      "property": "P800",
      "statementId": "http://www.wikidata.org/entity/statement/Q117346-3141efe5-4407-c989-7f4c-0c9234785b39",
      "checkedAt": "2026-12-08",
      "wikidataSource": "https://www.wikidata.org/wiki/Q117346#P800",
      "referenceUrls": [
        "https://www.wikidata.org/wiki/Q117346#P800"
      ],
      "verificationScope": "entity-association"
    }
  ],
  [
    "perelman/theory-geometrization",
    {
      "verification": "wikidata",
      "property": "P800",
      "statementId": "http://www.wikidata.org/entity/statement/Q117346-f5e243d6-406d-c425-5c66-5d3414358e6e",
      "checkedAt": "2026-12-08",
      "wikidataSource": "https://www.wikidata.org/wiki/Q117346#P800",
      "referenceUrls": [
        "https://www.wikidata.org/wiki/Q117346#P800"
      ],
      "verificationScope": "entity-association"
    }
  ],
  [
    "ramsey/theory-ramsey",
    {
      "verification": "wikidata",
      "property": "P800",
      "statementId": "http://www.wikidata.org/entity/statement/Q315387-4cf1f2cf-4ef1-9c6c-ec13-e9b58105338c",
      "checkedAt": "2026-12-08",
      "wikidataSource": "https://www.wikidata.org/wiki/Q315387#P800",
      "referenceUrls": [
        "https://www.wikidata.org/wiki/Q315387#P800"
      ],
      "verificationScope": "entity-association"
    }
  ],
  [
    "scholze/theory-perfectoid",
    {
      "verification": "wikidata",
      "property": "P800",
      "statementId": "http://www.wikidata.org/entity/statement/Q98034-00324b6d-4f83-efbd-6215-c748a4f795c0",
      "checkedAt": "2026-12-08",
      "wikidataSource": "https://www.wikidata.org/wiki/Q98034#P800",
      "referenceUrls": [
        "https://www.wikidata.org/wiki/Q98034#P800"
      ],
      "verificationScope": "entity-association"
    }
  ],
  [
    "cohen/theory-forcing",
    {
      "verification": "wikidata",
      "property": "P800",
      "statementId": "http://www.wikidata.org/entity/statement/Q216809-87fded58-4a9e-2fb7-7df5-69154df1d3bb",
      "checkedAt": "2026-12-08",
      "wikidataSource": "https://www.wikidata.org/wiki/Q216809#P800",
      "referenceUrls": [
        "https://www.wikidata.org/wiki/Q216809#P800"
      ],
      "verificationScope": "entity-association"
    }
  ]
]);

export const contributionRelations = workRows.flatMap(([person, ...works]) => works.map(work => {
  const colon = work.indexOf(':');
  const target = `theory-${work.slice(0, colon)}`;
  if (!peopleById.has(person) || !theoriesById.has(target)) throw new Error(`Unknown attribution: ${person} → ${target}`);
  return { source: person, target, type: 'contribution', role: work.slice(colon + 1), sourceUrl: peopleById.get(person).sources[0], verification: 'curated', ...workEvidence.get(`${person}/${target}`) };
}));

export const conceptualRelations = theoryPairs.map(([a,b]) => ({ source: `theory-${a}`, target: `theory-${b}`, type: 'theory-link', role: '理论联系', sourceUrl: theoriesById.get(`theory-${a}`).sources[0], verification: 'curated' }));

// Wikidata statements retrieved 2026-12-08; historical degree exceptions retain their original property.
export const genealogyRelations = [
  {
    "source": "euler",
    "target": "lagrange",
    "type": "influence",
    "role": "学术影响",
    "sourceUrl": "https://www.wikidata.org/wiki/Q80222#P737",
    "verification": "wikidata",
    "property": "P737",
    "statementId": "Q80222$618052D7-0F6F-4B6D-9B14-BC62C33A014E",
    "wikidataSource": "https://www.wikidata.org/wiki/Q80222#P737",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 1
  },
  {
    "source": "dalembert",
    "target": "laplace",
    "type": "influence",
    "role": "学术指导与支持",
    "sourceUrl": "https://mathshistory.st-andrews.ac.uk/Biographies/Laplace/",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q44481$CFAE2CDA-8AD6-4C0E-BD30-2DE27F03EF76",
    "wikidataSource": "https://www.wikidata.org/wiki/Q44481#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [
      "https://genealogy.ams.org/id.php?id=108295"
    ],
    "referenceCount": 1,
    "interpretationNote": "18 世纪的师承不直接等同于现代博士论文指导。",
    "originalProperty": "P184"
  },
  {
    "source": "euler",
    "target": "laplace",
    "type": "influence",
    "role": "学术影响",
    "sourceUrl": "https://www.wikidata.org/wiki/Q44481#P737",
    "verification": "wikidata",
    "property": "P737",
    "statementId": "Q44481$4CF5EB49-FA4E-4830-8C39-91C8FF5CB9A1",
    "wikidataSource": "https://www.wikidata.org/wiki/Q44481#P737",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 0
  },
  {
    "source": "euler",
    "target": "gauss",
    "type": "influence",
    "role": "学术影响",
    "sourceUrl": "https://www.wikidata.org/wiki/Q6722#P737",
    "verification": "wikidata",
    "property": "P737",
    "statementId": "Q6722$808F2C72-45E3-40B3-B3D9-E42BEFA083DD",
    "wikidataSource": "https://www.wikidata.org/wiki/Q6722#P737",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 0
  },
  {
    "source": "legendre",
    "target": "gauss",
    "type": "influence",
    "role": "学术影响",
    "sourceUrl": "https://www.wikidata.org/wiki/Q6722#P737",
    "verification": "wikidata",
    "property": "P737",
    "statementId": "Q6722$4A6CD3CE-35A3-451B-B487-C18E9499B0C9",
    "wikidataSource": "https://www.wikidata.org/wiki/Q6722#P737",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 0
  },
  {
    "source": "lagrange",
    "target": "poisson",
    "type": "influence",
    "role": "学术指导",
    "sourceUrl": "https://mathshistory.st-andrews.ac.uk/Biographies/Poisson/",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q190772$49F032A0-073B-438F-8981-BB63D19CD440",
    "wikidataSource": "https://www.wikidata.org/wiki/Q190772#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [
      "https://genealogy.ams.org/id.php?id=17865"
    ],
    "referenceCount": 1,
    "interpretationNote": "综合理工学院的教师与研究指导关系，未作为现代博士导师处理。",
    "originalProperty": "P184"
  },
  {
    "source": "laplace",
    "target": "poisson",
    "type": "influence",
    "role": "学术指导",
    "sourceUrl": "https://mathshistory.st-andrews.ac.uk/Biographies/Poisson/",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q190772$25190aeb-4fd2-a732-c923-2d0907345cbc",
    "wikidataSource": "https://www.wikidata.org/wiki/Q190772#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [
      "https://genealogy.ams.org/id.php?id=17865"
    ],
    "referenceCount": 1,
    "interpretationNote": "综合理工学院的教师与研究指导关系，未作为现代博士导师处理。",
    "originalProperty": "P184"
  },
  {
    "source": "lagrange",
    "target": "fourier",
    "type": "influence",
    "role": "学术指导",
    "sourceUrl": "https://mathshistory.st-andrews.ac.uk/Biographies/Fourier/",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q8772$DF8B5F64-B6D9-46CA-BFDF-ABA1352F257F",
    "wikidataSource": "https://www.wikidata.org/wiki/Q8772#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [
      "https://genealogy.ams.org/id.php?id=17981"
    ],
    "referenceCount": 1,
    "interpretationNote": "历史上的教师与学术指导关系，未作为现代博士导师处理。",
    "originalProperty": "P184"
  },
  {
    "source": "bolzano",
    "target": "cauchy",
    "type": "influence",
    "role": "学术影响",
    "sourceUrl": "https://www.wikidata.org/wiki/Q8814#P737",
    "verification": "wikidata",
    "property": "P737",
    "statementId": "Q8814$f2febf66-4134-fc35-fbc4-46fe25e49f31",
    "wikidataSource": "https://www.wikidata.org/wiki/Q8814#P737",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 1
  },
  {
    "source": "lovelace",
    "target": "babbage",
    "type": "influence",
    "role": "学术影响",
    "sourceUrl": "https://www.wikidata.org/wiki/Q46633#P737",
    "verification": "wikidata",
    "property": "P737",
    "statementId": "Q46633$318df359-46bb-ce93-41ee-b7d5e826c3cf",
    "wikidataSource": "https://www.wikidata.org/wiki/Q46633#P737",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 1
  },
  {
    "source": "gauss",
    "target": "germain",
    "type": "collaborator",
    "role": "通信与数学交流",
    "sourceUrl": "https://mathshistory.st-andrews.ac.uk/Biographies/Germain/",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q7103$6edf46ab-acc9-49e9-bc21-b0fe5b8ad7bb",
    "wikidataSource": "https://www.wikidata.org/wiki/Q7103#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 1,
    "interpretationNote": "Germain 没有博士学位；这里记录通信关系，而非博士导师。",
    "originalProperty": "P184"
  },
  {
    "source": "poisson",
    "target": "dirichlet",
    "type": "influence",
    "role": "学术指导",
    "sourceUrl": "https://mathshistory.st-andrews.ac.uk/Biographies/Dirichlet/",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q29193$93DE949D-7DCB-4710-A4E8-2F019679B23F",
    "wikidataSource": "https://www.wikidata.org/wiki/Q29193#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [
      "https://genealogy.ams.org/id.php?id=17946"
    ],
    "referenceCount": 1,
    "interpretationNote": "Dirichlet 获荣誉博士；巴黎学习期间的指导不作为论文博士导师。",
    "originalProperty": "P184"
  },
  {
    "source": "fourier",
    "target": "dirichlet",
    "type": "influence",
    "role": "学术指导",
    "sourceUrl": "https://mathshistory.st-andrews.ac.uk/Biographies/Dirichlet/",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q29193$21A87A44-3DE5-4932-A51A-5357442FF0AD",
    "wikidataSource": "https://www.wikidata.org/wiki/Q29193#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [
      "https://genealogy.ams.org/id.php?id=17946"
    ],
    "referenceCount": 1,
    "interpretationNote": "Dirichlet 获荣誉博士；巴黎学习期间的指导不作为论文博士导师。",
    "originalProperty": "P184"
  },
  {
    "source": "poisson",
    "target": "liouville",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://genealogy.ams.org/id.php?id=55185",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q214549$8A69E21D-697B-42D3-8A5F-1AE7297E0821",
    "wikidataSource": "https://www.wikidata.org/wiki/Q214549#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [
      "https://genealogy.ams.org/id.php?id=55185"
    ],
    "referenceCount": 1
  },
  {
    "source": "legendre",
    "target": "galois",
    "type": "influence",
    "role": "学术影响",
    "sourceUrl": "https://www.wikidata.org/wiki/Q7091#P737",
    "verification": "wikidata",
    "property": "P737",
    "statementId": "Q7091$13058966-8C81-426D-A442-5EE19F72071B",
    "wikidataSource": "https://www.wikidata.org/wiki/Q7091#P737",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 1
  },
  {
    "source": "dirichlet",
    "target": "kronecker",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://genealogy.ams.org/id.php?id=17982",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q76410$29066df8-4613-1e7b-8a9d-33d4310c927e",
    "wikidataSource": "https://www.wikidata.org/wiki/Q76410#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [
      "https://genealogy.ams.org/id.php?id=17982"
    ],
    "referenceCount": 1
  },
  {
    "source": "gauss",
    "target": "riemann",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://www.wikidata.org/wiki/Q42299#P184",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q42299$dae5b2f7-4ccd-e705-66b8-ab24d72b6d4d",
    "wikidataSource": "https://www.wikidata.org/wiki/Q42299#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [
      "http://www.genealogy.ams.org/id.php?id=18232"
    ],
    "referenceCount": 1
  },
  {
    "source": "dirichlet",
    "target": "riemann",
    "type": "influence",
    "role": "学术影响",
    "sourceUrl": "https://www.wikidata.org/wiki/Q42299#P737",
    "verification": "wikidata",
    "property": "P737",
    "statementId": "Q42299$935DE6E0-FE5C-436C-8DE3-625088C4AA78",
    "wikidataSource": "https://www.wikidata.org/wiki/Q42299#P737",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 1
  },
  {
    "source": "gauss",
    "target": "dedekind",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://www.wikidata.org/wiki/Q76556#P184",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q76556$5b1da324-45b2-7173-80f5-6e887798c6cd",
    "wikidataSource": "https://www.wikidata.org/wiki/Q76556#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 1
  },
  {
    "source": "kummer",
    "target": "cantor",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://www.wikidata.org/wiki/Q76420#P184",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q76420$F65E139B-FC58-4230-AF44-91012A5B47AB",
    "wikidataSource": "https://www.wikidata.org/wiki/Q76420#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 1
  },
  {
    "source": "weierstrass",
    "target": "cantor",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://www.wikidata.org/wiki/Q76420#P184",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q76420$60c76f59-4d30-6344-5c19-a26fe0d04606",
    "wikidataSource": "https://www.wikidata.org/wiki/Q76420#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 1
  },
  {
    "source": "hermite",
    "target": "poincare",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://www.wikidata.org/wiki/Q81082#P184",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q81082$83BE45A9-2B55-409C-A821-2F3059DF0E8B",
    "wikidataSource": "https://www.wikidata.org/wiki/Q81082#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [
      "http://www.genealogy.ams.org/id.php?id=34227"
    ],
    "referenceCount": 1
  },
  {
    "source": "lindemann",
    "target": "hilbert",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://genealogy.ams.org/id.php?id=7298",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q41585$BF4043CC-19FC-438E-8DB6-D21F4302A148",
    "wikidataSource": "https://www.wikidata.org/wiki/Q41585#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [
      "https://genealogy.ams.org/id.php?id=7298"
    ],
    "referenceCount": 1
  },
  {
    "source": "weber",
    "target": "hilbert",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://www.wikidata.org/wiki/Q41585#P184",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q41585$31a0981a-4cc0-9ac1-6694-acf2d27cd8ea",
    "wikidataSource": "https://www.wikidata.org/wiki/Q41585#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 1
  },
  {
    "source": "lindemann",
    "target": "minkowski",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://genealogy.ams.org/id.php?id=29675",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "q57246$218FBC7E-AAD7-43A2-BA29-51E81EA4361E",
    "wikidataSource": "https://www.wikidata.org/wiki/Q57246#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [
      "https://genealogy.ams.org/id.php?id=29675"
    ],
    "referenceCount": 1
  },
  {
    "source": "kummer",
    "target": "frobenius",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://www.wikidata.org/wiki/Q57228#P184",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q57228$65dba818-5088-4f8c-a7f8-d3b1ce998422",
    "wikidataSource": "https://www.wikidata.org/wiki/Q57228#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 1
  },
  {
    "source": "weierstrass",
    "target": "frobenius",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://www.wikidata.org/wiki/Q57228#P184",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q57228$2d32887a-4358-942d-9f3d-a20d841a32f5",
    "wikidataSource": "https://www.wikidata.org/wiki/Q57228#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 1
  },
  {
    "source": "klein",
    "target": "hurwitz",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://www.wikidata.org/wiki/Q58809#P184",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q58809$147d2fb0-4240-eafb-ead7-046e736db8a4",
    "wikidataSource": "https://www.wikidata.org/wiki/Q58809#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 0
  },
  {
    "source": "clebsch",
    "target": "frege",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://genealogy.ams.org/id.php?id=46166",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q60028$35dfdb5b-4763-4032-06fd-71de93c1d8c2",
    "wikidataSource": "https://www.wikidata.org/wiki/Q60028#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [
      "https://genealogy.ams.org/id.php?id=46166"
    ],
    "referenceCount": 1
  },
  {
    "source": "bolzano",
    "target": "frege",
    "type": "influence",
    "role": "学术影响",
    "sourceUrl": "https://www.wikidata.org/wiki/Q60028#P737",
    "verification": "wikidata",
    "property": "P737",
    "statementId": "Q60028$F15DB575-CAEE-47DF-9FD1-BC5ACA62A4AD",
    "wikidataSource": "https://www.wikidata.org/wiki/Q60028#P737",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 1
  },
  {
    "source": "borel",
    "target": "lebesgue",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://genealogy.ams.org/id.php?id=86693",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q206005$A8DD2AC4-BBC2-409B-925A-3CB3EF3CCE1F",
    "wikidataSource": "https://www.wikidata.org/wiki/Q206005#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [
      "https://genealogy.ams.org/id.php?id=86693"
    ],
    "referenceCount": 1
  },
  {
    "source": "schwarz",
    "target": "zermelo",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://www.wikidata.org/wiki/Q57248#P184",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q57248$379416ee-4cca-2946-682a-c580e3862858",
    "wikidataSource": "https://www.wikidata.org/wiki/Q57248#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 1
  },
  {
    "source": "hilbert",
    "target": "hecke",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://genealogy.ams.org/id.php?id=7379",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q687638$A09C9E01-BC79-4F3C-B7E9-59DD1BB97760",
    "wikidataSource": "https://www.wikidata.org/wiki/Q687638#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [
      "https://genealogy.ams.org/id.php?id=7379"
    ],
    "referenceCount": 1
  },
  {
    "source": "hardy",
    "target": "ramanujan",
    "type": "collaborator",
    "role": "学术合作与研究指导",
    "sourceUrl": "https://mathshistory.st-andrews.ac.uk/Biographies/Ramanujan/",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q83163$358D2239-272A-4FC0-B78D-CC6F61FB0C42",
    "wikidataSource": "https://www.wikidata.org/wiki/Q83163#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 1,
    "interpretationNote": "Ramanujan 于 1916 年获研究型 BA；不将这一历史学位等同现代博士。",
    "originalProperty": "P184"
  },
  {
    "source": "littlewood",
    "target": "ramanujan",
    "type": "influence",
    "role": "数学交流与研究指导",
    "sourceUrl": "https://mathshistory.st-andrews.ac.uk/Biographies/Ramanujan/",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q83163$379e0357-4e15-c738-5948-48cad2b2de06",
    "wikidataSource": "https://www.wikidata.org/wiki/Q83163#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 1,
    "interpretationNote": "Ramanujan 于 1916 年获研究型 BA；不将这一历史学位等同现代博士。",
    "originalProperty": "P184"
  },
  {
    "source": "hilbert",
    "target": "weyl",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://genealogy.ams.org/id.php?id=7373",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q71029$5E88B6EE-C464-4F9D-973F-D014229568F0",
    "wikidataSource": "https://www.wikidata.org/wiki/Q71029#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [
      "https://genealogy.ams.org/id.php?id=7373"
    ],
    "referenceCount": 1
  },
  {
    "source": "lie",
    "target": "cartan",
    "type": "influence",
    "role": "Lie 理论的学术影响",
    "sourceUrl": "https://mathshistory.st-andrews.ac.uk/Biographies/Cartan/",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q274639$f1519d28-47be-734e-f434-538086050058",
    "wikidataSource": "https://www.wikidata.org/wiki/Q274639#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 0,
    "interpretationNote": "Cartan 在巴黎撰写论文；Lie 的访问与理论影响不直接当作正式博士导师。",
    "originalProperty": "P184"
  },
  {
    "source": "steinhaus",
    "target": "banach",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://www.wikidata.org/wiki/Q180217#P184",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q180217$D648034A-A835-48D0-9ACA-7387AA5A7A45",
    "wikidataSource": "https://www.wikidata.org/wiki/Q180217#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 1
  },
  {
    "source": "hilbert",
    "target": "steinhaus",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://www.genealogy.math.ndsu.nodak.edu/id.php?id=7383",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q226072$073C6EBD-22F4-43DF-A98A-BBE70A69443D",
    "wikidataSource": "https://www.wikidata.org/wiki/Q226072#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [
      "https://www.genealogy.math.ndsu.nodak.edu/id.php?id=7383"
    ],
    "referenceCount": 2
  },
  {
    "source": "church",
    "target": "turing",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://www.wikidata.org/wiki/Q7251#P184",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "q7251$95CEF7A4-D823-47D9-9EBE-AF1529E8A812",
    "wikidataSource": "https://www.wikidata.org/wiki/Q7251#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 0
  },
  {
    "source": "chebyshev",
    "target": "markov",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://genealogy.ams.org/id.php?id=12543",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q176659$15E8B037-EB36-46EE-BA2F-8AF249511D2A",
    "wikidataSource": "https://www.wikidata.org/wiki/Q176659#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [
      "https://genealogy.ams.org/id.php?id=12543"
    ],
    "referenceCount": 1
  },
  {
    "source": "chebyshev",
    "target": "lyapunov",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://genealogy.ams.org/id.php?id=31015",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q310788$043a8a57-4a73-738f-ad7d-fcf0618b2e99",
    "wikidataSource": "https://www.wikidata.org/wiki/Q310788#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [
      "https://genealogy.ams.org/id.php?id=31015"
    ],
    "referenceCount": 1
  },
  {
    "source": "hadamard",
    "target": "levy",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://genealogy.ams.org/id.php?id=33053",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q441127$866651FC-C69D-4D51-AA54-BE9955F66E45",
    "wikidataSource": "https://www.wikidata.org/wiki/Q441127#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [
      "https://genealogy.ams.org/id.php?id=33053"
    ],
    "referenceCount": 1
  },
  {
    "source": "wiener",
    "target": "ito",
    "type": "influence",
    "role": "学术影响",
    "sourceUrl": "https://www.wikidata.org/wiki/Q455616#P737",
    "verification": "wikidata",
    "property": "P737",
    "statementId": "Q455616$5C461F8D-943C-4BB4-8B49-F93DF742A788",
    "wikidataSource": "https://www.wikidata.org/wiki/Q455616#P737",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 1
  },
  {
    "source": "levy",
    "target": "ito",
    "type": "influence",
    "role": "学术影响",
    "sourceUrl": "https://www.wikidata.org/wiki/Q455616#P737",
    "verification": "wikidata",
    "property": "P737",
    "statementId": "Q455616$946705bb-469f-2985-c414-b95b33f19473",
    "wikidataSource": "https://www.wikidata.org/wiki/Q455616#P737",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 1
  },
  {
    "source": "kolmogorov",
    "target": "ito",
    "type": "influence",
    "role": "学术影响",
    "sourceUrl": "https://www.wikidata.org/wiki/Q455616#P737",
    "verification": "wikidata",
    "property": "P737",
    "statementId": "Q455616$9682fedb-4e1f-ff99-3edb-95541e07f1a1",
    "wikidataSource": "https://www.wikidata.org/wiki/Q455616#P737",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 1
  },
  {
    "source": "courant",
    "target": "feller",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://www.wikidata.org/wiki/Q201426#P184",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q201426$7EA740A9-CC3F-418E-B8DF-E29F9A7F00E1",
    "wikidataSource": "https://www.wikidata.org/wiki/Q201426#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 1
  },
  {
    "source": "hadamard",
    "target": "frechet",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://genealogy.ams.org/id.php?id=17947",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q22662$5F6246DA-CA30-450C-813B-347241F1EEDF",
    "wikidataSource": "https://www.wikidata.org/wiki/Q22662#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [
      "https://genealogy.ams.org/id.php?id=17947"
    ],
    "referenceCount": 1
  },
  {
    "source": "weierstrass",
    "target": "schwarz",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://www.wikidata.org/wiki/Q61223#P184",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q61223$B9EAC403-E0AB-41A8-9A4A-7FA42E0A8B79",
    "wikidataSource": "https://www.wikidata.org/wiki/Q61223#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [
      "http://www.genealogy.ams.org/id.php?id=7487"
    ],
    "referenceCount": 2
  },
  {
    "source": "kummer",
    "target": "schwarz",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://genealogy.ams.org/id.php?id=7487",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q61223$0843203C-3562-4E04-8581-16494F5360E2",
    "wikidataSource": "https://www.wikidata.org/wiki/Q61223#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [
      "https://genealogy.ams.org/id.php?id=7487"
    ],
    "referenceCount": 1
  },
  {
    "source": "steinhaus",
    "target": "schauder",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://www.wikidata.org/wiki/Q653658#P184",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q653658$62f61925-423e-5783-c824-6b2d0e91213d",
    "wikidataSource": "https://www.wikidata.org/wiki/Q653658#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 0
  },
  {
    "source": "hilbert",
    "target": "courant",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://www.wikidata.org/wiki/Q61046#P184",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q61046$064CFC26-0D47-42D2-AF20-BEECDFF443FA",
    "wikidataSource": "https://www.wikidata.org/wiki/Q61046#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 1
  },
  {
    "source": "courant",
    "target": "fritz-john",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://www.wikidata.org/wiki/Q215975#P184",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q215975$4E23F28E-8752-462D-A4F5-5F5D9A0924C2",
    "wikidataSource": "https://www.wikidata.org/wiki/Q215975#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 1
  },
  {
    "source": "riesz-m",
    "target": "hormander",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://www.wikidata.org/wiki/Q333941#P184",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q333941$992B51E3-BB65-4FFC-A19E-A93DC3E826DD",
    "wikidataSource": "https://www.wikidata.org/wiki/Q333941#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 1
  },
  {
    "source": "zygmund",
    "target": "calderon",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://www.wikidata.org/wiki/Q578918#P184",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q578918$BC4E1439-843D-44ED-B0A9-B62090C802AE",
    "wikidataSource": "https://www.wikidata.org/wiki/Q578918#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 1
  },
  {
    "source": "zygmund",
    "target": "stein",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://genealogy.ams.org/id.php?id=6454",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q1329182$A3218C94-ECB3-442F-9355-01D2E6C95EBD",
    "wikidataSource": "https://www.wikidata.org/wiki/Q1329182#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [
      "https://genealogy.ams.org/id.php?id=6454"
    ],
    "referenceCount": 1
  },
  {
    "source": "stein",
    "target": "fefferman",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://genealogy.ams.org/id.php?id=6678",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q284129$1DB15A63-672D-4E0E-A0CB-DB48894532B9",
    "wikidataSource": "https://www.wikidata.org/wiki/Q284129#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [
      "https://genealogy.ams.org/id.php?id=6678"
    ],
    "referenceCount": 1
  },
  {
    "source": "schwartz",
    "target": "bourgain",
    "type": "influence",
    "role": "学术影响",
    "sourceUrl": "https://www.wikidata.org/wiki/Q260802#P737",
    "verification": "wikidata",
    "property": "P737",
    "statementId": "Q260802$569871BA-118F-4FDA-BE38-9027C05E8848",
    "wikidataSource": "https://www.wikidata.org/wiki/Q260802#P737",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 1
  },
  {
    "source": "stein",
    "target": "tao",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://www.math.ucla.edu/~tao/whoami.html",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q295981$98FB9953-621A-4BBA-B18A-2CE9482BAE6D",
    "wikidataSource": "https://www.wikidata.org/wiki/Q295981#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [
      "https://www.math.ucla.edu/~tao/whoami.html"
    ],
    "referenceCount": 1
  },
  {
    "source": "lions-pierre",
    "target": "villani",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://www.wikidata.org/wiki/Q334065#P184",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q334065$43297F5D-899B-41A9-BA80-8431A8CCF973",
    "wikidataSource": "https://www.wikidata.org/wiki/Q334065#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 1
  },
  {
    "source": "villani",
    "target": "figalli",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://www.wikidata.org/wiki/Q2641168#P184",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q2641168$7858B7BA-AB16-4FA7-B954-057B28A2E90A",
    "wikidataSource": "https://www.wikidata.org/wiki/Q2641168#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 1
  },
  {
    "source": "schwartz",
    "target": "lions-jacques",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://genealogy.ams.org/id.php?id=36703",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q982534$C7EB4FB1-AC90-46A9-95E6-9BCF81460EDD",
    "wikidataSource": "https://www.wikidata.org/wiki/Q982534#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [
      "https://genealogy.ams.org/id.php?id=36703"
    ],
    "referenceCount": 1
  },
  {
    "source": "sobolev",
    "target": "ladyzhenskaya",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://genealogy.ams.org/id.php?id=54543",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q450269$96A6CAB5-ABAD-4EDB-9C2C-EA6A5028E2E4",
    "wikidataSource": "https://www.wikidata.org/wiki/Q450269#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [
      "https://genealogy.ams.org/id.php?id=54543"
    ],
    "referenceCount": 1
  },
  {
    "source": "weierstrass",
    "target": "kovalevskaya",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://www.wikidata.org/wiki/Q184535#P184",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q184535$462f45e6-457b-ede6-fd60-eaf025f83014",
    "wikidataSource": "https://www.wikidata.org/wiki/Q184535#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 1
  },
  {
    "source": "poincare",
    "target": "birkhoff",
    "type": "influence",
    "role": "学术影响",
    "sourceUrl": "https://www.wikidata.org/wiki/Q327301#P737",
    "verification": "wikidata",
    "property": "P737",
    "statementId": "Q327301$18c9a9b3-4cd0-a879-4646-093cceb92c4a",
    "wikidataSource": "https://www.wikidata.org/wiki/Q327301#P737",
    "checkedAt": "2026-12-08",
    "referenceUrls": [
      "http://www-history.mcs.st-andrews.ac.uk/Biographies/Birkhoff.html"
    ],
    "referenceCount": 1
  },
  {
    "source": "schur",
    "target": "eberhard-hopf",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://www.wikidata.org/wiki/Q86070#P184",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q86070$0B46D987-2320-42C2-BF9F-B601D0CCE130",
    "wikidataSource": "https://www.wikidata.org/wiki/Q86070#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 1
  },
  {
    "source": "kolmogorov",
    "target": "sinai",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://genealogy.ams.org/id.php?id=10481",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q950897$0E1E89FF-607A-4E1C-82F4-73E7819E8CA8",
    "wikidataSource": "https://www.wikidata.org/wiki/Q950897#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [
      "https://genealogy.ams.org/id.php?id=10481"
    ],
    "referenceCount": 1
  },
  {
    "source": "kolmogorov",
    "target": "arnold",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://genealogy.ams.org/id.php?id=17493",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q157642$B46B7E3F-1A52-48EF-BA23-5195CF192627",
    "wikidataSource": "https://www.wikidata.org/wiki/Q157642#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [
      "https://genealogy.ams.org/id.php?id=17493"
    ],
    "referenceCount": 1
  },
  {
    "source": "siegel",
    "target": "moser",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://genealogy.ams.org/id.php?id=23212",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q65209$f699c08f-4334-423a-ef6f-b8782953f3e1",
    "wikidataSource": "https://www.wikidata.org/wiki/Q65209#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [
      "https://genealogy.ams.org/id.php?id=23212"
    ],
    "referenceCount": 1
  },
  {
    "source": "jacobi",
    "target": "moser",
    "type": "influence",
    "role": "学术影响",
    "sourceUrl": "https://www.wikidata.org/wiki/Q65209#P737",
    "verification": "wikidata",
    "property": "P737",
    "statementId": "Q65209$F7D5DCC5-39BB-46D6-9CC8-A6FDC7A904E4",
    "wikidataSource": "https://www.wikidata.org/wiki/Q65209#P737",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 1
  },
  {
    "source": "bott",
    "target": "smale",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://genealogy.ams.org/id.php?id=5086",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q315394$21592582-4a84-e54c-d233-3fa72e0ea6ae",
    "wikidataSource": "https://www.wikidata.org/wiki/Q315394#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [
      "https://genealogy.ams.org/id.php?id=5086"
    ],
    "referenceCount": 1
  },
  {
    "source": "hodge",
    "target": "atiyah",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://genealogy.ams.org/id.php?id=30949",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q208356$13E613F0-2BEC-4C1A-A7B1-348C642A3733",
    "wikidataSource": "https://www.wikidata.org/wiki/Q208356#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [
      "https://genealogy.ams.org/id.php?id=30949"
    ],
    "referenceCount": 2
  },
  {
    "source": "hopf",
    "target": "hirzebruch",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://genealogy.ams.org/id.php?id=21252",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q61753$39C05139-62F1-4031-99DF-F735B5567CFC",
    "wikidataSource": "https://www.wikidata.org/wiki/Q61753#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [
      "https://genealogy.ams.org/id.php?id=21252"
    ],
    "referenceCount": 1
  },
  {
    "source": "cartan",
    "target": "chern",
    "type": "influence",
    "role": "学术影响",
    "sourceUrl": "https://www.wikidata.org/wiki/Q328131#P737",
    "verification": "wikidata",
    "property": "P737",
    "statementId": "Q328131$63D15AB5-FCA7-453E-9265-AE3ABAB0A3F3",
    "wikidataSource": "https://www.wikidata.org/wiki/Q328131#P737",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 1
  },
  {
    "source": "hadamard",
    "target": "weil",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://genealogy.ams.org/id.php?id=6385",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q323232$a9342a0c-487b-d957-52b7-d06d73972e39",
    "wikidataSource": "https://www.wikidata.org/wiki/Q323232#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [
      "https://genealogy.ams.org/id.php?id=6385"
    ],
    "referenceCount": 1
  },
  {
    "source": "schwartz",
    "target": "grothendieck",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://genealogy.ams.org/id.php?id=31245",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q77141$d0e59b4b-45cc-b09c-b736-d22f75905f6e",
    "wikidataSource": "https://www.wikidata.org/wiki/Q77141#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [
      "https://genealogy.ams.org/id.php?id=31245"
    ],
    "referenceCount": 1
  },
  {
    "source": "henri-cartan",
    "target": "serre",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://www.wikidata.org/wiki/Q212063#P184",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q212063$4B630CEE-1CD2-46EB-8A2D-2FD67693DCC9",
    "wikidataSource": "https://www.wikidata.org/wiki/Q212063#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 1
  },
  {
    "source": "grothendieck",
    "target": "deligne",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://genealogy.ams.org/id.php?id=61289",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q334045$9193811D-2EFD-4A8D-A49D-8CA318953A16",
    "wikidataSource": "https://www.wikidata.org/wiki/Q334045#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [
      "https://genealogy.ams.org/id.php?id=61289"
    ],
    "referenceCount": 1
  },
  {
    "source": "zariski",
    "target": "mumford",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://www.wikidata.org/wiki/Q334021#P184",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q334021$4f9f01fc-4d29-c3bc-3fa7-dc7cf62356e3",
    "wikidataSource": "https://www.wikidata.org/wiki/Q334021#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 1
  },
  {
    "source": "zariski",
    "target": "hironaka",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://www.genealogy.math.ndsu.nodak.edu/id.php?id=18752",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q183373$E93649C9-7F0C-4C48-908A-AD3F930E067F",
    "wikidataSource": "https://www.wikidata.org/wiki/Q183373#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [
      "https://www.genealogy.math.ndsu.nodak.edu/id.php?id=18752"
    ],
    "referenceCount": 1
  },
  {
    "source": "zariski",
    "target": "hartshorne",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://www.wikidata.org/wiki/Q1356332#P184",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q1356332$20799383-6092-4056-8045-1A4CB225AFF0",
    "wikidataSource": "https://www.wikidata.org/wiki/Q1356332#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 1
  },
  {
    "source": "chern",
    "target": "griffiths",
    "type": "influence",
    "role": "学术影响",
    "sourceUrl": "https://www.wikidata.org/wiki/Q1385013#P737",
    "verification": "wikidata",
    "property": "P737",
    "statementId": "Q1385013$6AD128F8-8DA0-476B-9FC5-72DE8015A4CD",
    "wikidataSource": "https://www.wikidata.org/wiki/Q1385013#P737",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 1
  },
  {
    "source": "wiles",
    "target": "taylor",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://www.genealogy.math.ndsu.nodak.edu/id.php?id=47177",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q712170$5c8d616a-468f-a921-59c5-d5cdf6b4a1d0",
    "wikidataSource": "https://www.wikidata.org/wiki/Q712170#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [
      "https://www.genealogy.math.ndsu.nodak.edu/id.php?id=47177"
    ],
    "referenceCount": 1
  },
  {
    "source": "tate",
    "target": "ribet",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://www.wikidata.org/wiki/Q535655#P184",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q535655$1BE5CA9C-92E6-40B8-9928-F3FBE1C05A0D",
    "wikidataSource": "https://www.wikidata.org/wiki/Q535655#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 1
  },
  {
    "source": "artin",
    "target": "lang",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://www.wikidata.org/wiki/Q371948#P184",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q371948$DF2260F4-E1CD-4A04-94A7-79752236A1EC",
    "wikidataSource": "https://www.wikidata.org/wiki/Q371948#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 1
  },
  {
    "source": "artin",
    "target": "tate",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://www.wikidata.org/wiki/Q351822#P184",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q351822$12A9B646-2EC7-4211-802E-032CCAC77894",
    "wikidataSource": "https://www.wikidata.org/wiki/Q351822#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 1
  },
  {
    "source": "hilbert",
    "target": "takagi",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://www.wikidata.org/wiki/Q476959#P184",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q476959$41E4B3A2-FED1-4721-A3A0-A477BEA5441B",
    "wikidataSource": "https://www.wikidata.org/wiki/Q476959#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 1
  },
  {
    "source": "takagi",
    "target": "nakayama",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://www.wikidata.org/wiki/Q324943#P184",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q324943$55f5bbda-458e-b735-751f-e8035b8aa128",
    "wikidataSource": "https://www.wikidata.org/wiki/Q324943#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 0
  },
  {
    "source": "nakayama",
    "target": "nagata",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://www.wikidata.org/wiki/Q1381102#P184",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q1381102$c5a8c0c5-4f4a-47f5-432f-796bbd6d2e54",
    "wikidataSource": "https://www.wikidata.org/wiki/Q1381102#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 0
  },
  {
    "source": "mac-lane",
    "target": "kaplansky",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://genealogy.ams.org/id.php?id=833",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q129368$B01B758A-16CE-4CC9-84DB-FFFC6CF32702",
    "wikidataSource": "https://www.wikidata.org/wiki/Q129368#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [
      "https://genealogy.ams.org/id.php?id=833"
    ],
    "referenceCount": 1
  },
  {
    "source": "schur",
    "target": "brauer",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://www.wikidata.org/wiki/Q65201#P184",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q65201$439932D4-C14A-4432-A91E-5193D1AE8627",
    "wikidataSource": "https://www.wikidata.org/wiki/Q65201#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 1
  },
  {
    "source": "frobenius",
    "target": "schur",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://www.wikidata.org/wiki/Q72599#P184",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q72599$B16EC447-E4CE-4933-ABDC-8F49296DC839",
    "wikidataSource": "https://www.wikidata.org/wiki/Q72599#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 1
  },
  {
    "source": "davenport",
    "target": "john-conway",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://www.wikidata.org/wiki/Q268961#P184",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q268961$B5720A06-B327-4754-A1D7-29041ADE2BAD",
    "wikidataSource": "https://www.wikidata.org/wiki/Q268961#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 1
  },
  {
    "source": "mac-lane",
    "target": "thompson",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://www.wikidata.org/wiki/Q313168#P184",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q313168$8E2BC0FF-DAB9-483D-A496-0C684007F459",
    "wikidataSource": "https://www.wikidata.org/wiki/Q313168#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 1
  },
  {
    "source": "zariski",
    "target": "gorenstein",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://www.wikidata.org/wiki/Q1160901#P184",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q1160901$84281454-5D2F-484B-966E-01C299380911",
    "wikidataSource": "https://www.wikidata.org/wiki/Q1160901#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 1
  },
  {
    "source": "john-conway",
    "target": "borcherds",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://www.wikidata.org/wiki/Q334010#P184",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q334010$A6EE769C-4DB0-4AB1-81DD-A16870B3CA6B",
    "wikidataSource": "https://www.wikidata.org/wiki/Q334010#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 1
  },
  {
    "source": "atiyah",
    "target": "lusztig",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://genealogy.ams.org/id.php?id=1281",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q426855$6F110463-3886-4FA7-B843-B3EBE1139215",
    "wikidataSource": "https://www.wikidata.org/wiki/Q426855#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [
      "https://genealogy.ams.org/id.php?id=1281"
    ],
    "referenceCount": 1
  },
  {
    "source": "gelfand",
    "target": "bernstein",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://www.wikidata.org/wiki/Q370530#P184",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q370530$9e68f591-46f1-dab3-a1cd-66a763648183",
    "wikidataSource": "https://www.wikidata.org/wiki/Q370530#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 0
  },
  {
    "source": "kolmogorov",
    "target": "gelfand",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://www.wikidata.org/wiki/Q315414#P184",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q315414$ED7D2AFB-C84B-4D2D-A35C-11142DA539FD",
    "wikidataSource": "https://www.wikidata.org/wiki/Q315414#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 1
  },
  {
    "source": "leray",
    "target": "borel-armand",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://www.wikidata.org/wiki/Q123474#P184",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q123474$D2C9B63A-45D4-4348-AE07-B67E1CC863F5",
    "wikidataSource": "https://www.wikidata.org/wiki/Q123474#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 1
  },
  {
    "source": "pavel-alexandrov",
    "target": "pontryagin",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://www.wikidata.org/wiki/Q451319#P184",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q451319$2CF895C6-8EB6-44AA-863C-80389C10820B",
    "wikidataSource": "https://www.wikidata.org/wiki/Q451319#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 1
  },
  {
    "source": "birkhoff",
    "target": "whitney",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://www.wikidata.org/wiki/Q742072#P184",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q742072$E33B82D6-4DC0-4FAD-B402-15FC1C0FB198",
    "wikidataSource": "https://www.wikidata.org/wiki/Q742072#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 1
  },
  {
    "source": "lefschetz",
    "target": "steenrod",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://genealogy.ams.org/id.php?id=7811",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q1385051$0ABD7B4C-DF97-494C-ABEB-7EE0AD58C207",
    "wikidataSource": "https://www.wikidata.org/wiki/Q1385051#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [
      "https://genealogy.ams.org/id.php?id=7811"
    ],
    "referenceCount": 1
  },
  {
    "source": "kuratowski",
    "target": "eilenberg",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://www.wikidata.org/wiki/Q535833#P184",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q535833$C0B7065A-1C36-4D84-B22A-49CCAA28D718",
    "wikidataSource": "https://www.wikidata.org/wiki/Q535833#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 2
  },
  {
    "source": "weyl",
    "target": "mac-lane",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://genealogy.ams.org/id.php?id=834",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q441223$ECD080CB-3FFB-404C-A138-68A03C18684A",
    "wikidataSource": "https://www.wikidata.org/wiki/Q441223#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [
      "https://genealogy.ams.org/id.php?id=834"
    ],
    "referenceCount": 1
  },
  {
    "source": "bott",
    "target": "quillen",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://www.wikidata.org/wiki/Q369658#P184",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q369658$87F14DE7-AFD3-426A-8E97-0D546F360E24",
    "wikidataSource": "https://www.wikidata.org/wiki/Q369658#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 1
  },
  {
    "source": "grothendieck",
    "target": "quillen",
    "type": "influence",
    "role": "学术影响",
    "sourceUrl": "https://www.wikidata.org/wiki/Q369658#P737",
    "verification": "wikidata",
    "property": "P737",
    "statementId": "Q369658$50D448D5-47AF-4917-9874-34EA0AC2DE79",
    "wikidataSource": "https://www.wikidata.org/wiki/Q369658#P737",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 1
  },
  {
    "source": "adams",
    "target": "wall",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://www.wikidata.org/wiki/Q527698#P184",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q527698$a71bce9d-4031-f030-530b-c723406a05b0",
    "wikidataSource": "https://www.wikidata.org/wiki/Q527698#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 0
  },
  {
    "source": "henri-cartan",
    "target": "thom",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://www.wikidata.org/wiki/Q164428#P184",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q164428$B40CBFAB-3470-4522-8220-4C662EE47E58",
    "wikidataSource": "https://www.wikidata.org/wiki/Q164428#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 1
  },
  {
    "source": "atiyah",
    "target": "donaldson",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://genealogy.ams.org/id.php?id=36909",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q334039$D0B2C0CC-54C8-4F23-A69A-192EDF4425EF",
    "wikidataSource": "https://www.wikidata.org/wiki/Q334039#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [
      "https://genealogy.ams.org/id.php?id=36909"
    ],
    "referenceCount": 1
  },
  {
    "source": "yau",
    "target": "schoen",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://www.wikidata.org/wiki/Q455610#P184",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q455610$2945a258-5980-4d8a-b848-eb0c6264538e",
    "wikidataSource": "https://www.wikidata.org/wiki/Q455610#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 1
  },
  {
    "source": "chern",
    "target": "yau",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://genealogy.ams.org/id.php?id=18758",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q334760$AF54ACF9-2126-4167-925D-57A168757AFD",
    "wikidataSource": "https://www.wikidata.org/wiki/Q334760#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [
      "https://genealogy.ams.org/id.php?id=18758"
    ],
    "referenceCount": 1
  },
  {
    "source": "alexandrov",
    "target": "perelman",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://www.wikidata.org/wiki/Q117346#P184",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q117346$471DA082-52A4-4A59-B5AE-A0FC3D4B9E09",
    "wikidataSource": "https://www.wikidata.org/wiki/Q117346#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 0
  },
  {
    "source": "cohen",
    "target": "peter-sarnak",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://genealogy.ams.org/id.php?id=8361",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q1384983$1f8a878f-4ee1-df4f-080c-d900bf027d5f",
    "wikidataSource": "https://www.wikidata.org/wiki/Q1384983#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [
      "https://genealogy.ams.org/id.php?id=8361"
    ],
    "referenceCount": 1
  },
  {
    "source": "siegel",
    "target": "peter-sarnak",
    "type": "influence",
    "role": "学术影响",
    "sourceUrl": "https://www.wikidata.org/wiki/Q1384983#P737",
    "verification": "wikidata",
    "property": "P737",
    "statementId": "Q1384983$50514147-2A98-4BE6-ABE0-A1704B76351D",
    "wikidataSource": "https://www.wikidata.org/wiki/Q1384983#P737",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 1
  },
  {
    "source": "ramanujan",
    "target": "selberg",
    "type": "influence",
    "role": "学术影响",
    "sourceUrl": "https://www.wikidata.org/wiki/Q211041#P737",
    "verification": "wikidata",
    "property": "P737",
    "statementId": "Q211041$5FF00169-676D-4051-B3F8-CF7F2B4D9680",
    "wikidataSource": "https://www.wikidata.org/wiki/Q211041#P737",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 1
  },
  {
    "source": "davenport",
    "target": "baker",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://genealogy.ams.org/id.php?id=22765",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q310769$0EBAFB76-E972-4105-9A6A-59B83EE69070",
    "wikidataSource": "https://www.wikidata.org/wiki/Q310769#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [
      "https://genealogy.ams.org/id.php?id=22765"
    ],
    "referenceCount": 1
  },
  {
    "source": "siegel",
    "target": "schneider",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://www.wikidata.org/wiki/Q68512#P184",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q68512$610A01E2-7EBA-4230-A0DF-36258FBD626E",
    "wikidataSource": "https://www.wikidata.org/wiki/Q68512#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 1
  },
  {
    "source": "siegel",
    "target": "mahler",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://genealogy.math.ndsu.nodak.edu/id.php?id=34223",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q327167$2546bd3d-4863-2aca-f7f0-2ea0472b5b82",
    "wikidataSource": "https://www.wikidata.org/wiki/Q327167#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [
      "https://genealogy.math.ndsu.nodak.edu/id.php?id=34223"
    ],
    "referenceCount": 1
  },
  {
    "source": "littlewood",
    "target": "davenport",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://genealogy.ams.org/id.php?id=18241",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q1385023$973C8B50-D3C4-4043-8C51-3FB450DF3661",
    "wikidataSource": "https://www.wikidata.org/wiki/Q1385023#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [
      "https://genealogy.ams.org/id.php?id=18241"
    ],
    "referenceCount": 1
  },
  {
    "source": "davenport",
    "target": "montgomery",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://www.wikidata.org/wiki/Q740818#P184",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q740818$97712A15-F14C-4B09-BB3B-BED1DBE8C39F",
    "wikidataSource": "https://www.wikidata.org/wiki/Q740818#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 1
  },
  {
    "source": "peter-sarnak",
    "target": "soundararajan",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://www.wikidata.org/wiki/Q1356865#P184",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q1356865$A173A728-9DC5-4CF1-8204-4A0FF52108F7",
    "wikidataSource": "https://www.wikidata.org/wiki/Q1356865#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 1
  },
  {
    "source": "gowers",
    "target": "ben-green",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://www.wikidata.org/wiki/Q792628#P184",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q792628$FAED035A-37C5-4312-8778-0443F29380B1",
    "wikidataSource": "https://www.wikidata.org/wiki/Q792628#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 1
  },
  {
    "source": "gelfand",
    "target": "szemeredi",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://www.wikidata.org/wiki/Q439709#P184",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q439709$93758505-4f30-c6d8-8399-836a55db699f",
    "wikidataSource": "https://www.wikidata.org/wiki/Q439709#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 0
  },
  {
    "source": "rota",
    "target": "stanley",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://math.mit.edu/documents/uploads/cv/2015_05_15_CV_rstan.pdf",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q936610$88D035FC-35AF-41F2-9F24-914F637441A3",
    "wikidataSource": "https://www.wikidata.org/wiki/Q936610#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [
      "https://math.mit.edu/documents/uploads/cv/2015_05_15_CV_rstan.pdf"
    ],
    "referenceCount": 2
  },
  {
    "source": "sinai",
    "target": "margulis",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://www.wikidata.org/wiki/Q325705#P184",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q325705$8ECC2E96-FDCB-43FE-AF3E-6023DCD25243",
    "wikidataSource": "https://www.wikidata.org/wiki/Q325705#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 1
  },
  {
    "source": "sinai",
    "target": "ratner",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://www.wikidata.org/wiki/Q450297#P184",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q450297$241BB6A7-FB87-461A-B58B-D1C22595BA26",
    "wikidataSource": "https://www.wikidata.org/wiki/Q450297#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 1
  },
  {
    "source": "mcmullen",
    "target": "mirzakhani",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://www.wikidata.org/wiki/Q1771279#P184",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q1771279$e613df03-43e6-d747-a634-d47fc50f8e59",
    "wikidataSource": "https://www.wikidata.org/wiki/Q1771279#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [
      "http://www.seattletimes.com/nation-world/maryam-mirzakhani-first-woman-to-win-fields-medal-dies/"
    ],
    "referenceCount": 1
  },
  {
    "source": "sullivan",
    "target": "mcmullen",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://genealogy.ams.org/id.php?id=12029",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q333959$3641fc1c-4b6f-e716-f909-2b39a33e0d18",
    "wikidataSource": "https://www.wikidata.org/wiki/Q333959#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [
      "https://genealogy.ams.org/id.php?id=12029"
    ],
    "referenceCount": 1
  },
  {
    "source": "haefliger",
    "target": "jones",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://www.wikidata.org/wiki/Q369638#P184",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q369638$90D206B4-5337-4787-BFB8-84ACB70D5B62",
    "wikidataSource": "https://www.wikidata.org/wiki/Q369638#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 0
  },
  {
    "source": "manin",
    "target": "drinfeld",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://www.wikidata.org/wiki/Q369561#P184",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q369561$4DF2AEAA-D1C6-497F-A912-9307A2CB579C",
    "wikidataSource": "https://www.wikidata.org/wiki/Q369561#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 0
  },
  {
    "source": "wiles",
    "target": "bhargava",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://www.wikidata.org/wiki/Q1398727#P184",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q1398727$DB84B06A-E135-4F5F-8001-22B9D8A2B768",
    "wikidataSource": "https://www.wikidata.org/wiki/Q1398727#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 0
  },
  {
    "source": "peter-sarnak",
    "target": "venkatesh",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://www.wikidata.org/wiki/Q176588#P184",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q176588$A2AE0843-DA1F-4249-97E0-01C06C596D29",
    "wikidataSource": "https://www.wikidata.org/wiki/Q176588#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 1
  },
  {
    "source": "nagata",
    "target": "mori",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://www.wikidata.org/wiki/Q206215#P184",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q206215$225D4667-6A35-4F82-B3C9-B9CBA7DBF414",
    "wikidataSource": "https://www.wikidata.org/wiki/Q206215#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 1
  },
  {
    "source": "manin",
    "target": "beilinson",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://www.wikidata.org/wiki/Q369792#P184",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q369792$4910CCBD-2559-4A1F-8539-F5B26B444E11",
    "wikidataSource": "https://www.wikidata.org/wiki/Q369792#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 1
  },
  {
    "source": "kazhdan",
    "target": "voevodsky",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://mathshistory.st-andrews.ac.uk/Biographies/Voevodsky/",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q369662$C58B8425-97C0-4EBD-A4F1-08E821BA07E7",
    "wikidataSource": "https://www.wikidata.org/wiki/Q369662#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [
      "https://mathshistory.st-andrews.ac.uk/Biographies/Voevodsky/"
    ],
    "referenceCount": 1
  },
  {
    "source": "eilenberg",
    "target": "lawvere",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://www.wikidata.org/wiki/Q290932#P184",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q290932$0F8718C6-8DBA-4B6F-96E0-B9B1BFF70A97",
    "wikidataSource": "https://www.wikidata.org/wiki/Q290932#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 1
  },
  {
    "source": "zygmund",
    "target": "cohen",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://genealogy.ams.org/id.php?id=6479",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q216809$2F033875-EE93-4F3E-AB8F-D41BA8E705F7",
    "wikidataSource": "https://www.wikidata.org/wiki/Q216809#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [
      "https://genealogy.ams.org/id.php?id=6479"
    ],
    "referenceCount": 1
  },
  {
    "source": "cantor",
    "target": "cohen",
    "type": "influence",
    "role": "学术影响",
    "sourceUrl": "https://www.wikidata.org/wiki/Q216809#P737",
    "verification": "wikidata",
    "property": "P737",
    "statementId": "Q216809$E4487AC1-2C0E-4957-B17F-11B5B3407AA0",
    "wikidataSource": "https://www.wikidata.org/wiki/Q216809#P737",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 1
  },
  {
    "source": "tarski",
    "target": "julia-robinson",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://www.wikidata.org/wiki/Q452116#P184",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q452116$69DD8101-21D7-4D93-9B5A-071DE0E5BF5C",
    "wikidataSource": "https://www.wikidata.org/wiki/Q452116#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [
      "http://www.nasonline.org/publications/biographical-memoirs/memoir-pdfs/robinson-julia.pdf"
    ],
    "referenceCount": 1
  },
  {
    "source": "church",
    "target": "martin-davis",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://www.wikidata.org/wiki/Q1239172#P184",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q1239172$A138D0B2-329C-4A98-8169-F66E60F30721",
    "wikidataSource": "https://www.wikidata.org/wiki/Q1239172#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 0
  },
  {
    "source": "church",
    "target": "kleene",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://genealogy.ams.org/id.php?id=8012",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q335148$142DD9FE-6ABD-4229-BC93-522176F405B8",
    "wikidataSource": "https://www.wikidata.org/wiki/Q335148#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [
      "https://genealogy.ams.org/id.php?id=8012"
    ],
    "referenceCount": 1
  },
  {
    "source": "weyl",
    "target": "gentzen",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://www.wikidata.org/wiki/Q60502#P184",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q60502$4a853d4b-4118-cb89-8ff3-666e94287f6e",
    "wikidataSource": "https://www.wikidata.org/wiki/Q60502#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 1
  },
  {
    "source": "solovay",
    "target": "woodin",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://www.wikidata.org/wiki/Q1389897#P184",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q1389897$879D7A63-3631-4710-BCFC-476496024A8E",
    "wikidataSource": "https://www.wikidata.org/wiki/Q1389897#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 1
  },
  {
    "source": "mac-lane",
    "target": "solovay",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://www.wikidata.org/wiki/Q1395607#P184",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q1395607$46ED81A8-C94C-4636-B6BB-AABC86824A02",
    "wikidataSource": "https://www.wikidata.org/wiki/Q1395607#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 1
  },
  {
    "source": "tarski",
    "target": "keisler",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://www.wikidata.org/wiki/Q1284005#P184",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q1284005$E377105C-7D5B-43CD-BABF-992D340F2319",
    "wikidataSource": "https://www.wikidata.org/wiki/Q1284005#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 0
  },
  {
    "source": "kolmogorov",
    "target": "martinlof",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://www.wikidata.org/wiki/Q2067227#P184",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q2067227$3B7FCAA3-2945-4304-A347-40194B9AC0C8",
    "wikidataSource": "https://www.wikidata.org/wiki/Q2067227#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 1
  },
  {
    "source": "smirnov",
    "target": "duminil-copin",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://genealogy.ams.org/id.php?id=168435",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q15461028$05D9703F-88E0-4AA0-BEA1-F96DBD4B5B36",
    "wikidataSource": "https://www.wikidata.org/wiki/Q15461028#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [
      "https://genealogy.ams.org/id.php?id=168435"
    ],
    "referenceCount": 1
  },
  {
    "source": "kac",
    "target": "kesten",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://www.wikidata.org/wiki/Q635373#P184",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q635373$d087695e-5331-411a-9043-c62f126fc018",
    "wikidataSource": "https://www.wikidata.org/wiki/Q635373#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 1
  },
  {
    "source": "thurston",
    "target": "schramm",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://www.wikidata.org/wiki/Q923813#P184",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q923813$4DF7C9A0-E2EA-4587-B331-ADC04A4CADB0",
    "wikidataSource": "https://www.wikidata.org/wiki/Q923813#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 1
  },
  {
    "source": "kac",
    "target": "stroock",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://www.wikidata.org/wiki/Q1162797#P184",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q1162797$F93FABAB-CB71-40A0-A1E3-53892309831F",
    "wikidataSource": "https://www.wikidata.org/wiki/Q1162797#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 1
  },
  {
    "source": "steinhaus",
    "target": "kac",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://www.wikidata.org/wiki/Q736380#P184",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q736380$90B3C134-D7F0-477C-A73A-A11502DC9C93",
    "wikidataSource": "https://www.wikidata.org/wiki/Q736380#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 1
  },
  {
    "source": "kuratowski",
    "target": "ulam",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://www.wikidata.org/wiki/Q234357#P184",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q234357$6E569C0F-1F58-45CC-BDBE-E3E8455315DE",
    "wikidataSource": "https://www.wikidata.org/wiki/Q234357#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 1
  },
  {
    "source": "babbage",
    "target": "lovelace",
    "type": "influence",
    "role": "学术影响",
    "sourceUrl": "https://www.wikidata.org/wiki/Q7259#P737",
    "verification": "wikidata",
    "property": "P737",
    "statementId": "Q7259$e1e1046f-46ea-b940-720a-c385b41f5b18",
    "wikidataSource": "https://www.wikidata.org/wiki/Q7259#P737",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 1
  },
  {
    "source": "hardy",
    "target": "cartwright",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://www.genealogy.math.ndsu.nodak.edu/id.php?id=18533",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q452158$E47C4F8A-90E1-4F56-B891-F08352B1BEC8",
    "wikidataSource": "https://www.wikidata.org/wiki/Q452158#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [
      "https://www.genealogy.math.ndsu.nodak.edu/id.php?id=18533"
    ],
    "referenceCount": 2
  },
  {
    "source": "littlewood",
    "target": "cartwright",
    "type": "influence",
    "role": "学术影响",
    "sourceUrl": "https://www.wikidata.org/wiki/Q452158#P737",
    "verification": "wikidata",
    "property": "P737",
    "statementId": "Q452158$7078afb5-4527-7896-5cc6-5e69858cdd07",
    "wikidataSource": "https://www.wikidata.org/wiki/Q452158#P737",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 0
  },
  {
    "source": "schwarz",
    "target": "maschke",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://www.genealogy.math.ndsu.nodak.edu/id.php?id=7674",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q84754$a806b262-4b67-e4c8-7c65-a402b5bc74e1",
    "wikidataSource": "https://www.wikidata.org/wiki/Q84754#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [
      "https://www.genealogy.math.ndsu.nodak.edu/id.php?id=7674"
    ],
    "referenceCount": 1
  },
  {
    "source": "klein",
    "target": "lindemann",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://genealogy.ams.org/id.php?id=7404",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q77203$b8058092-4c83-cf6d-7f82-d97e149855ea",
    "wikidataSource": "https://www.wikidata.org/wiki/Q77203#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [
      "https://genealogy.ams.org/id.php?id=7404"
    ],
    "referenceCount": 1
  },
  {
    "source": "klein",
    "target": "ostrowski",
    "type": "advisor",
    "role": "博士导师",
    "sourceUrl": "https://www.wikidata.org/wiki/Q64975#P184",
    "verification": "wikidata",
    "property": "P184",
    "statementId": "Q64975$59CAAD97-0CC9-4E70-A167-7F42F778F9B6",
    "wikidataSource": "https://www.wikidata.org/wiki/Q64975#P184",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 1
  },
  {
    "source": "hilbert",
    "target": "ostrowski",
    "type": "influence",
    "role": "学术影响",
    "sourceUrl": "https://www.wikidata.org/wiki/Q64975#P737",
    "verification": "wikidata",
    "property": "P737",
    "statementId": "Q64975$43E6BBC3-3DDA-45CF-A4FD-CD2B7BE30D31",
    "wikidataSource": "https://www.wikidata.org/wiki/Q64975#P737",
    "checkedAt": "2026-12-08",
    "referenceUrls": [],
    "referenceCount": 1
  }
];
export const collaborationRelations = [
  {
    "source": "hardy",
    "target": "littlewood",
    "type": "collaborator",
    "role": "共同研究与论文",
    "sourceUrl": "https://en.wikipedia.org/wiki/John_Edensor_Littlewood",
    "verification": "curated"
  },
  {
    "source": "germain",
    "target": "legendre",
    "type": "collaborator",
    "role": "费马方程研究与通信",
    "sourceUrl": "https://en.wikipedia.org/wiki/Adrien-Marie_Legendre",
    "verification": "curated"
  },
  {
    "source": "wiles",
    "target": "taylor",
    "type": "collaborator",
    "role": "Taylor–Wiles 方法",
    "sourceUrl": "https://en.wikipedia.org/wiki/Richard_Taylor_%28mathematician%29",
    "verification": "curated"
  },
  {
    "source": "atiyah",
    "target": "singer",
    "type": "collaborator",
    "role": "指标定理",
    "sourceUrl": "https://en.wikipedia.org/wiki/Isadore_Singer",
    "verification": "curated"
  },
  {
    "source": "atiyah",
    "target": "bott",
    "type": "collaborator",
    "role": "不动点与规范理论",
    "sourceUrl": "https://en.wikipedia.org/wiki/Raoul_Bott",
    "verification": "curated"
  },
  {
    "source": "atiyah",
    "target": "hirzebruch",
    "type": "collaborator",
    "role": "拓扑 K 理论",
    "sourceUrl": "https://en.wikipedia.org/wiki/Friedrich_Hirzebruch",
    "verification": "curated"
  },
  {
    "source": "eilenberg",
    "target": "mac-lane",
    "type": "collaborator",
    "role": "范畴论与同调代数",
    "sourceUrl": "https://en.wikipedia.org/wiki/Saunders_Mac_Lane",
    "verification": "curated"
  },
  {
    "source": "eilenberg",
    "target": "steenrod",
    "type": "collaborator",
    "role": "代数拓扑的公理化",
    "sourceUrl": "https://en.wikipedia.org/wiki/Norman_Steenrod",
    "verification": "curated"
  },
  {
    "source": "henri-cartan",
    "target": "eilenberg",
    "type": "collaborator",
    "role": "同调代数专著",
    "sourceUrl": "https://en.wikipedia.org/wiki/Samuel_Eilenberg",
    "verification": "curated"
  },
  {
    "source": "calderon",
    "target": "zygmund",
    "type": "collaborator",
    "role": "奇异积分理论",
    "sourceUrl": "https://en.wikipedia.org/wiki/Antoni_Zygmund",
    "verification": "curated"
  },
  {
    "source": "lawler",
    "target": "schramm",
    "type": "collaborator",
    "role": "平面随机曲线",
    "sourceUrl": "https://en.wikipedia.org/wiki/Oded_Schramm",
    "verification": "curated"
  },
  {
    "source": "schramm",
    "target": "werner",
    "type": "collaborator",
    "role": "平面随机曲线",
    "sourceUrl": "https://en.wikipedia.org/wiki/Wendelin_Werner",
    "verification": "curated"
  },
  {
    "source": "lawler",
    "target": "werner",
    "type": "collaborator",
    "role": "Brown 相交指数",
    "sourceUrl": "https://en.wikipedia.org/wiki/Wendelin_Werner",
    "verification": "curated"
  },
  {
    "source": "ben-green",
    "target": "tao",
    "type": "collaborator",
    "role": "素数中的任意长等差数列",
    "sourceUrl": "https://en.wikipedia.org/wiki/Terence_Tao",
    "verification": "curated"
  },
  {
    "source": "erdos",
    "target": "selberg",
    "type": "collaborator",
    "role": "素数定理的初等证明",
    "sourceUrl": "https://en.wikipedia.org/wiki/Atle_Selberg",
    "verification": "curated"
  },
  {
    "source": "feit",
    "target": "thompson",
    "type": "collaborator",
    "role": "奇数阶定理",
    "sourceUrl": "https://en.wikipedia.org/wiki/John_G._Thompson",
    "verification": "curated"
  },
  {
    "source": "kazhdan",
    "target": "lusztig",
    "type": "collaborator",
    "role": "Kazhdan–Lusztig 理论",
    "sourceUrl": "https://en.wikipedia.org/wiki/George_Lusztig",
    "verification": "curated"
  },
  {
    "source": "beilinson",
    "target": "bernstein",
    "type": "collaborator",
    "role": "D 模与表示局部化",
    "sourceUrl": "https://en.wikipedia.org/wiki/Joseph_Bernstein",
    "verification": "curated"
  },
  {
    "source": "beilinson",
    "target": "drinfeld",
    "type": "collaborator",
    "role": "几何 Langlands 研究",
    "sourceUrl": "https://en.wikipedia.org/wiki/Vladimir_Drinfeld",
    "verification": "curated"
  },
  {
    "source": "schoen",
    "target": "yau",
    "type": "collaborator",
    "role": "正质量与几何分析",
    "sourceUrl": "https://en.wikipedia.org/wiki/Shing-Tung_Yau",
    "verification": "curated"
  },
  {
    "source": "borel-armand",
    "target": "serre",
    "type": "collaborator",
    "role": "算术群的紧化",
    "sourceUrl": "https://en.wikipedia.org/wiki/Jean-Pierre_Serre",
    "verification": "curated"
  },
  {
    "source": "tate",
    "target": "serre",
    "type": "collaborator",
    "role": "阿贝尔簇的良好约化",
    "sourceUrl": "https://en.wikipedia.org/wiki/Jean-Pierre_Serre",
    "verification": "curated"
  },
  {
    "source": "grothendieck",
    "target": "serre",
    "type": "collaborator",
    "role": "代数几何通信与研究",
    "sourceUrl": "https://en.wikipedia.org/wiki/Jean-Pierre_Serre",
    "verification": "curated"
  },
  {
    "source": "weil",
    "target": "chevalley",
    "type": "collaborator",
    "role": "Bourbaki 与代数结构",
    "sourceUrl": "https://en.wikipedia.org/wiki/Claude_Chevalley",
    "verification": "curated"
  },
  {
    "source": "cayley",
    "target": "sylvester",
    "type": "collaborator",
    "role": "不变量理论",
    "sourceUrl": "https://en.wikipedia.org/wiki/James_Joseph_Sylvester",
    "verification": "curated"
  },
  {
    "source": "courant",
    "target": "hilbert",
    "type": "collaborator",
    "role": "数学物理方法",
    "sourceUrl": "https://en.wikipedia.org/wiki/David_Hilbert",
    "verification": "curated"
  },
  {
    "source": "martin-davis",
    "target": "julia-robinson",
    "type": "collaborator",
    "role": "Hilbert 第十问题",
    "sourceUrl": "https://en.wikipedia.org/wiki/Julia_Robinson",
    "verification": "curated"
  },
  {
    "source": "julia-robinson",
    "target": "matiyasevich",
    "type": "collaborator",
    "role": "丢番图可定义性",
    "sourceUrl": "https://en.wikipedia.org/wiki/Yuri_Matiyasevich",
    "verification": "curated"
  },
  {
    "source": "roth",
    "target": "davenport",
    "type": "collaborator",
    "role": "丢番图逼近",
    "sourceUrl": "https://en.wikipedia.org/wiki/Harold_Davenport",
    "verification": "curated"
  },
  {
    "source": "cartwright",
    "target": "littlewood",
    "type": "collaborator",
    "role": "非线性振荡",
    "sourceUrl": "https://en.wikipedia.org/wiki/John_Edensor_Littlewood",
    "verification": "curated"
  },
  {
    "source": "babbage",
    "target": "lovelace",
    "type": "collaborator",
    "role": "分析机算法与说明",
    "sourceUrl": "https://en.wikipedia.org/wiki/Ada_Lovelace",
    "verification": "curated"
  },
  {
    "source": "okounkov",
    "target": "reshetikhin",
    "type": "collaborator",
    "role": "随机分拆与 Schur 过程",
    "sourceUrl": "https://en.wikipedia.org/wiki/Nicolai_Reshetikhin",
    "verification": "curated"
  },
  {
    "source": "okounkov",
    "target": "vershik",
    "type": "collaborator",
    "role": "对称群表示方法",
    "sourceUrl": "https://en.wikipedia.org/wiki/Anatoly_Vershik",
    "verification": "curated"
  },
  {
    "source": "varadhan",
    "target": "stroock",
    "type": "collaborator",
    "role": "扩散过程与鞅问题",
    "sourceUrl": "https://en.wikipedia.org/wiki/Daniel_W._Stroock",
    "verification": "curated"
  },
  {
    "source": "cheeger",
    "target": "gromov",
    "type": "collaborator",
    "role": "几何与塌缩",
    "sourceUrl": "https://en.wikipedia.org/wiki/Mikhael_Gromov_%28mathematician%29",
    "verification": "curated"
  },
  {
    "source": "kollar",
    "target": "mori",
    "type": "collaborator",
    "role": "双有理几何",
    "sourceUrl": "https://en.wikipedia.org/wiki/Shigefumi_Mori",
    "verification": "curated"
  },
  {
    "source": "thompson",
    "target": "gorenstein",
    "type": "collaborator",
    "role": "有限单群分类",
    "sourceUrl": "https://en.wikipedia.org/wiki/Daniel_Gorenstein",
    "verification": "curated"
  },
  {
    "source": "duminil-copin",
    "target": "smirnov",
    "type": "collaborator",
    "role": "平面统计物理",
    "sourceUrl": "https://en.wikipedia.org/wiki/Stanislav_Smirnov",
    "verification": "curated"
  }
];

export const relations = [...contributionRelations, ...conceptualRelations, ...genealogyRelations, ...collaborationRelations];
