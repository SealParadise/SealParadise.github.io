---
title: "人工智能导论-复习"
date: "2023-12-28T09:13:23+08:00"
updated: "2023-12-28T09:15:54.066+08:00"
category: "大三上"
tags: ["大三上", "人工智能导论", "期末复习"]
cover: "notebook"
format: "html"
summary: "从图灵测试、知识表示和搜索策略，到机器学习与神经网络，按章节整理人工智能导论的期末复习笔记。"
---

<h2 id="第一章-人工智能导论">第一章 人工智能导论</h2>
<p>图灵（1912-1954，英国数学家）：人工智能之父，机器智能思想，1950 年在其著作 《 计算机与智能 》 中首次提出“机器也能思维”。</p>
<p><strong>图灵测试：通过让机器模仿人来回答某些问题，判断它是否具备智能。</strong></p>

<h3 id="人工智能的定义">人工智能的定义</h3>
<p><strong>人工智能就是研究如何使一个计算机系统具有像人一样的智能特征，使其能模拟、延伸和扩展人类智能。</strong></p>
<p>通俗地讲，人工智能就是研究如何使得计算机会<strong>听、说、读、写、学习、推理</strong>，能够适应环境变化，能够模拟出人脑思维活动。</p>
<p>会听（语音识别、机器翻译等）<br>会看（图像识别、文字识别等）<br>会说（语音合成、人机对话等）<br>会思考（人机对弈 、定理证明等）<br>会学习（机器学习、知识表示等）</p>
<p>会行动（机器人、自动驾驶汽车等）</p>
<p>①<strong>专用人工智能</strong>（有了突破性进展）：让人工智能专门去做一件事，比如下围棋、爬楼梯、组装设备等。</p>
<p>人工智能目前仅适用于特定的、专用的问题。</p>
<p>②<strong>通用人工智能</strong>（尚处于起步阶段）：能实现包含人类水平的任务，涉及机器的持续学习；</p>

<h3 id="人工智能的三大学派"><strong>人工智能的三大学派</strong></h3>
<p>①<strong>符号主义</strong>（Symbolicism）</p>
<p>又称逻辑主义、心理学派或计算机学派</p>
<p>其原理主要为物理符号系统（即符号操作系统）假设和有限合理性原理</p>
<p>②<strong>连接主义</strong>（Connectionism）</p>
<p>又称仿生学派或生理学派</p>
<p>其原理主要为神经网络及神经网络间的连接机制与学习算法</p>
<p>③<strong>行为主义</strong>（Actionism）</p>
<p>又称进化主义或控制论学派</p>
<p>其原理为控制论及感知 动作型控制系统</p>

<h2 id="第二章-知识表示">第二章 知识表示</h2>
<p>什么是知识：</p>
<img src="image-20231227142641018.png" title="image-20231227142641018">

<p>知识表示的过程：非形式化的自然语言描述➡形式化的易于被计算机理解</p>
<p>将人类知识形式化或模型化</p>
<p>知识的特性：①相对正确性 ②不确定性 ③可表示性和可利用性</p>
<p>几种知识表示的方法</p>
<img src="image-20231227143253812.png" title="image-20231227143253812">

<h3 id="知识表示方法的三大流派：">知识表示方法的三大流派：</h3>
<img src="image-20231227143011471.png" title="image-20231227143011471">

<p>①<strong>符号主义</strong></p>
<p>早期的人工智能研究，主要采用符号主义；</p>
<p>符号主义的本质，是用符号体系来描述知识，再对表示得到的符号公式进行计算，从而求解问题。</p>
<p>②<strong>经验主义</strong></p>
<p>在经验主义方法中，知识不再由人工抽象、归纳符号体系来得到，而是通过样本数据的状态、特征来间接体现；</p>
<p>在经验主义中，样本数据的特征表示，就对应了某种知识。智能系统通过“体验”样本特征，来获取知识。</p>
<p>③<strong>连接主义</strong></p>
<p>在连接主义中，知识的表示更加抽象。连接主义的核心就是要模拟人类大脑神经元连接的结构；</p>
<p>在这种情况下，从样本数据中获得的知识，就变为神经网络中的语义向量、网络权重。</p>

<h4 id="谓词逻辑表示法">谓词逻辑表示法</h4>
<p>经典人工智能技术主要以<strong>符号表示，符号处理</strong>为实现智能的主要手段，<strong>推理和搜索</strong>是其中的核心技术</p>
<p><strong>命题</strong>（ proposition）：一个非真（T）即假（F）的陈述句；</p>
<p>一个命题可以在一种情况下为真，在另一种条件下为假。</p>
<p>例如：</p>
<img src="image-20231227143554290.png" title="image-20231227143554290">

<h5 id="命题逻辑（-Propositional-Logic-）：研究命题和命题之间关系的符号逻辑系统。"><strong>命题逻辑</strong>（ Propositional Logic ）：研究命题和命题之间关系的符号逻辑系统。</h5>
<img src="image-20231227143802650.png" title="image-20231227143802650">

<img src="image-20231227143923582.png" title="image-20231227143923582">

<p>蕴含式：p→q 读作p蕴含q，称为p对q的蕴含式，p称为蕴含式的前件，q称为后件，→称为蕴含联结词</p>
<img src="image-20231227144042751.png" title="image-20231227144042751">

<p>需要注意的是：<strong>真的推不出假的</strong>！所以p→q，只有p为T、q为F时才为F，别的均为真</p>
<img src="image-20231227144401663.png" title="image-20231227144401663">

<p>例如：</p>
<img src="image-20231227144450724.png" title="image-20231227144450724">

<p>例1.P ：你努力 Q ：你失败。“如果你不努力，那么你将失败”可表示为 ：（非P→Q）“虽然你努力了，但还是失败了”可表示为：（P且Q）</p>
<p>例2.命题“如果明天不下雨，并且没有其他事情，我就去爬山”。使用 P 代表“明天下雨”， Q 代表“有其他事情”， R 代表“去爬山”。则命题可以符号化为（非P且非Q→R）</p>
<p><strong>逻辑等价</strong></p>
<img src="image-20231227144851880.png" title="image-20231227144851880">

<img src="image-20231227144936338.png" title="image-20231227144936338">

<h5 id="谓词逻辑（Predicate-Logic）"><strong>谓词逻辑</strong>（Predicate Logic）</h5>
<p>命题逻辑虽然能够把客观世界的各种事实表示为逻辑命题，但具有很大局限性，不适合表达比较复杂的问题。</p>
<p>而谓词逻辑允许我们表达那些无法用命题逻辑表达的事情。</p>
<img src="image-20231227145125271.png" title="image-20231227145125271">

<img src="image-20231227145153000.png" title="image-20231227145153000">

<img src="image-20231227145239091.png" title="image-20231227145239091">

<p>连词：</p>
<img src="image-20231227145315052.png" title="image-20231227145315052">

<img src="image-20231227145325266.png" title="image-20231227145325266">

<p>量词：</p>
<img src="image-20231227145409452.png" title="image-20231227145409452">

<img src="image-20231227145417287.png" title="image-20231227145417287">

<img src="image-20231227145509133.png" title="image-20231227145509133">

<p><strong>函数与谓词的区别</strong></p>
<img src="image-20231227145601751.png" title="image-20231227145601751">

<p>推理规则：</p>
<img src="image-20231227145720647.png" title="image-20231227145720647">

<p>例如：</p>
<img src="image-20231227145732566.png" title="image-20231227145732566">

<p>谓词逻辑的表示方法：</p>
<img src="image-20231227145945850.png" title="image-20231227145945850">

<img src="image-20231227145953731.png" title="image-20231227145953731">

<img src="image-20231227150039702.png" title="image-20231227150039702">

<img src="image-20231227150122134.png" title="image-20231227150122134">

<h6 id="谓词逻辑小结">谓词逻辑小结</h6>
<p><strong>优点：自然性、精确性、容易实现</strong></p>
<p><strong>缺点、不足：①不能表示不确定性知识 ②形式过于自由、兼容性差</strong></p>
<p>应用：<img src="image-20231227150332101.png" title="image-20231227150332101"></p>

<h4 id="产生式表示法">产生式表示法</h4>
<img src="image-20231227150554580.png" title="image-20231227150554580">

<img src="image-20231227150529449.png" title="image-20231227150529449">

<img src="image-20231227150625841.png" title="image-20231227150625841">

<p>产生式和谓词逻辑中的蕴含式的区别：</p>
<img src="image-20231227150724873.png" title="image-20231227150724873">

<img src="image-20231227151625843.png" title="image-20231227151625843">

<img src="image-20231227151644783.png" title="image-20231227151644783">

<p>例子：</p>
<img src="image-20231227151732237.png" title="image-20231227151732237">

<img src="image-20231227151739672.png" title="image-20231227151739672">

<img src="image-20231227151754842.png" title="image-20231227151754842">

<h6 id="产生式系统小结">产生式系统小结</h6>
<p>优点：自然性、模块性、有效性、清晰性</p>
<p>缺点：效率不高、不能表达结构性知识</p>
<p>适合领域：<br>①自然性领域知识间关系不密切不存在结构关系；<br>②经验性及不确定性的知识，且相关领域中对这些知识没有严格 、统一的理论；<br>③领域问题的求解 过程可被 表示为一系列相对独立的操作 且每个操作可被表示为一条或多条产生式规则。</p>
<p>对人工智能发展的贡献：</p>
<img src="image-20231227152056254.png" title="image-20231227152056254">

<p><strong>专家系统</strong></p>
<p>（专家系统奠基人 斯坦福大学的费根鲍尔）定义：一种智能的计算机程序，运用知识和推理来解决只有专家才能解决的复杂问题。</p>
<p>即： <strong>专家系统可以模拟某个领域专家的决策能力。</strong> 如医生的诊断能力、数据分析解释能力、预测能力、判断能力等。</p>
<p>专家系统的局限性：</p>
<img src="image-20231227152320026.png" title="image-20231227152320026">

<p>随着时代发展，人工建设专家系统的效率低、成本高，逐渐成为历史，但基于知识的人工智能方法仍然在不断进步。<br>近几年来成为研究热点的知识图谱，某种程度上就可以看作是大规模的知识集合。</p>

<h4 id="框架表示法">框架表示法</h4>
<p>框架表示法：一种结构化的知识表示方法，已在多种系统中得到应用。</p>
<img src="image-20231227152555553.png" title="image-20231227152555553">

<img src="image-20231227152629248.png" title="image-20231227152629248">

<p>例如：</p>
<img src="image-20231227152616662.png" title="image-20231227152616662">

<img src="image-20231227152810190.png" title="image-20231227152810190">

<img src="image-20231227152800624.png" title="image-20231227152800624">

<h6 id="框架表示法特点：">框架表示法特点：</h6>
<img src="image-20231227152739017.png" title="image-20231227152739017">

<h4 id="语义网络表示法">语义网络表示法</h4>
<img src="image-20231227153109985.png" title="image-20231227153109985">

<img src="image-20231227153120118.png" title="image-20231227153120118">

<img src="image-20231227153212318.png" title="image-20231227153212318">

<img src="image-20231227153220638.png" title="image-20231227153220638">


<h6 id="语义网络的特点">语义网络的特点</h6>
<p>优点：结构性、联想性、自索引性、自然性；</p>
<p>缺点：非严格性、复杂性</p>

<h4 id="状态空间表示法">状态空间表示法</h4>
<p>状态空间表示法： 用来表示问题及其搜索过程的一种方法，它是以状态和算符为基础来表示和求解问题的。</p>
<p>主要包括：</p>
<p>①状态</p>
<p>②操作</p>
<p>③状态空间</p>
<img src="image-20231227153751890.png" title="image-20231227153751890">

<img src="image-20231227153840939.png" title="image-20231227153840939">

<img src="image-20231227153908978.png" title="image-20231227153908978">

<img src="image-20231227153935930.png" title="image-20231227153935930">

<img src="image-20231227154002437.png" title="image-20231227154002437">

<img src="image-20231227154029374.png" title="image-20231227154029374">

<img src="image-20231227154112752.png" title="image-20231227154112752">

<img src="image-20231227154152711.png" title="image-20231227154152711">

<p>二阶梵塔难题</p>
<img src="image-20231227154930471.png" title="image-20231227154930471">

<img src="image-20231227154939379.png" title="image-20231227154939379">

<img src="image-20231227154945732.png" title="image-20231227154945732">

<img src="image-20231227155055964.png" title="image-20231227155055964">

<p>猴子与香蕉问题</p>
<img src="image-20231227155109941.png" title="image-20231227155109941">

<img src="image-20231227160756484.png" title="image-20231227160756484">

<img src="image-20231227160851866.png" title="image-20231227160851866">

<img src="image-20231227160945084.png" title="image-20231227160945084">

<p>传教士问题</p>
<img src="image-20231227161017419.png" title="image-20231227161017419">

<img src="image-20231227161113874.png" title="image-20231227161113874">

<img src="image-20231227161627989.png" title="image-20231227161627989">

<img src="image-20231227161654953.png" title="image-20231227161654953">

<img src="image-20231227161732092.png" title="image-20231227161732092">

<img src="image-20231227161754222.png" title="image-20231227161754222">

<img src="image-20231227161817696.png" title="image-20231227161817696">

<p>小结一下：第一步规定好状态，用什么符号来表示什么状况，确定好起始状态和目标状态，第二步确定操作/算符，第三步再根据状态和操作来画状态空间图。</p>

<h2 id="第三章-搜索求解策略——图搜索策略">第三章 搜索求解策略——图搜索策略</h2>

<h3 id="什么是搜索（AI的基本技术之一）？">什么是搜索（AI的基本技术之一）？</h3>
<img src="image-20231227162038737.png" title="image-20231227162038737">

<p>内容： </p>
<p>①早期搜索技术，如图搜索、盲目搜索、启发式搜索<br>②高级搜索技术，如规则演绎系统、产生式系统</p>
<img src="image-20231227162155754.png" title="image-20231227162155754">

<img src="image-20231227162214058.png" title="image-20231227162214058">


<h3 id="图搜索策略分类：">图搜索策略分类：</h3>
<img src="image-20231227162231561.png" title="image-20231227162231561">

<p>图的搜索过程：必须记住从目标返回的路径与站点；</p>
<p>必须记住下一步还可以走哪些点： OPEN 表 （存放待扩展的节点表）<br>必须记住哪些点走过了： CLOSED 表 （存放已扩展的节点）</p>
<img src="image-20231227162450006.png" title="image-20231227162450006">

<img src="image-20231227162838481.png" title="image-20231227162838481">

<img src="image-20231227162934934.png" title="image-20231227162934934">

<img src="image-20231227163053161.png" title="image-20231227163053161">

<img src="image-20231227163134864.png" title="image-20231227163134864">

<p>简单示例1：</p>
<img src="image-20231227163227380.png" title="image-20231227163227380">

<p>一开始，open表中只有S（row1），将S放入close表中（row2），判断S不是目标节点，然后将S的后继节点1、2、3放入open表中（row3），重排open表（row4），将open表中第一个节点2放入close表中（row5），将2的后继节点4、5放入open表中（row6），重排open表（row7），将open表中第一个节点3放入close表中（row8），将3的后继节点放入open表中（row9）。</p>
<p>图搜索分类依据：open表重排的准则不同；</p>
<img src="image-20231227163942593.png" title="image-20231227163942593">

<h3 id="盲目式搜索（Blind-Search）">盲目式搜索（Blind Search）</h3>
<p>概念、定义：对特定问题不具有任何相关信息的条件下， 按照固定的步骤 （依次或者随机）进行搜索，搜索过程中获得的中间信息不用来改进控制策略。一般只适用于 求解比较简单的问题</p>
<p>种类：</p>
<p>①宽度优先（Breadth first search，BFS）</p>
<p>②深度优先（Depth first search，DFS）</p>
<p>③等代价（代价优先，Uniform cost search）</p>
<p>特点：</p>
<p>①搜索过程中不使用与问题有关的经验信息<br>②搜索效率低<br>③不适合大空间的实际问题求解</p>

<h4 id="宽度优先搜索，BFS">宽度优先搜索，BFS</h4>
<p>open表采用先进先出的队列结构。</p>
<img src="image-20231227164321798.png" title="image-20231227164321798">

<img src="image-20231227164343449.png" title="image-20231227164343449">

<p>例如：</p>
<img src="image-20231227164532334.png" title="image-20231227164532334">

<img src="image-20231227164702316.png" title="image-20231227164702316">

<img src="image-20231227164712113.png" title="image-20231227164712113">

<h5 id="BFS的性质：">BFS的性质：</h5>
<img src="image-20231227164737737.png" title="image-20231227164737737">

<h4 id="深度优先搜索，DFS">深度优先搜索，DFS</h4>
<p>open表采用先进后出的堆栈结构。</p>
<img src="image-20231227164830389.png" title="image-20231227164830389">

<img src="image-20231227164953913.png" title="image-20231227164953913">

<p>例如：</p>
<img src="image-20231227165302183.png" title="image-20231227165302183">

<img src="image-20231227165431223.png" title="image-20231227165431223">

<img src="image-20231227181944708.png" title="image-20231227181944708">

<img src="image-20231227181949517.png" title="image-20231227181949517">

<img src="image-20231227182008631.png" title="image-20231227182008631">

<img src="image-20231227182048306.png" title="image-20231227182048306">

<img src="image-20231227182307813.png" title="image-20231227182307813">

<img src="image-20231227182436247.png" title="image-20231227182436247">

<h4 id="盲目式搜索小结：">盲目式搜索小结：</h4>
<img src="image-20231227182912860.png" title="image-20231227182912860">

<h3 id="启发式搜索">启发式搜索</h3>
<p>为什么需要启发式搜索：</p>
<img src="image-20231227183129393.png" title="image-20231227183129393">

<h4 id="启发性信息定义：">启发性信息定义：</h4>
<p>启发性信息是指那种与具体问题求解过程有关的，并可指导搜索过程朝着最有希望方向前进的控制信息。</p>
<img src="image-20231227183310842.png" title="image-20231227183310842">

<h4 id="启发式搜索定义：">启发式搜索定义：</h4>
<p>启发式搜索是利用与问题有关的启发性信息，并以这些启发性信息指导的搜索的问题求解过程。</p>
<img src="image-20231227183440143.png" title="image-20231227183440143">

<p>种类：</p>
<p>①A算法</p>
<p>②A*算法</p>

<h4 id="A算法">A算法</h4>
<img src="image-20231227183554047.png" title="image-20231227183554047">

<p>例如：</p>
<img src="image-20231227184421915.png" title="image-20231227184421915">

<img src="image-20231227184427361.png" title="image-20231227184427361">

<p>注：看位置正确的数字数目即可，用8-位置正确的数字数目再加上相应的深度即可得到f。</p>
<p>A算法和BFS、DFS作比较：</p>
<img src="image-20231227184647959.png" title="image-20231227184647959">

<h5 id="有序搜索（A算法）">有序搜索（A算法）</h5>
<img src="image-20231227184741152.png" title="image-20231227184741152">


<h5 id="A算法小结">A算法小结</h5>
<img src="image-20231227184850831.png" title="image-20231227184850831">

<h4 id="A-算法">A*算法</h4>
<p>估价函数满足一定限制条件的A算法被称为A*算法。</p>
<img src="image-20231227185017829.png" title="image-20231227185017829">

<img src="image-20231227185218100.png" title="image-20231227185218100">

<img src="image-20231227185352501.png" title="image-20231227185352501">

<p>例如：</p>
<p>方案1：</p>
<img src="image-20231227185638497.png" title="image-20231227185638497">

<img src="image-20231227185712202.png" title="image-20231227185712202">

<p>方案2：</p>
<img src="image-20231227185728095.png" title="image-20231227185728095">

<img src="image-20231227185738395.png" title="image-20231227185738395">

<img src="image-20231227185746850.png" title="image-20231227185746850">

<p>等代价搜索、方案1和方案2对比：</p>
<img src="image-20231227185818241.png" title="image-20231227185818241">

<h4 id="启发式搜索小结">启发式搜索小结</h4>
<img src="image-20231227190029360.png" title="image-20231227190029360">

<img src="image-20231227190103096.png" title="image-20231227190103096">

<img src="image-20231227190145409.png" title="image-20231227190145409">

<h2 id="第四章-智能计算及其应用">第四章 智能计算及其应用</h2>

<h3 id="智能计算的定义">智能计算的定义</h3>
<p>受自然界和生物界规律启迪，模仿其原理设计求解问题的算法。</p>
<p>如：遗传 基因 免疫 蚁群 粒子群 蜂群 鱼群 细菌群 退火 模糊 神经网络……</p>
<img src="image-20231227190936311.png" title="image-20231227190936311">

<h3 id="群智能算法产生背景">群智能算法产生背景</h3>
<img src="image-20231227191050601.png" title="image-20231227191050601">

<h3 id="对物种适者生存的解读、进化智能和群体智能的定义">对物种适者生存的解读、进化智能和群体智能的定义</h3>
<img src="image-20231227191127514.png" title="image-20231227191127514">

<img src="image-20231227191222469.png" title="image-20231227191222469">

<h3 id="典型的进化智能算法和群体智能算法">典型的进化智能算法和群体智能算法</h3>
<img src="image-20231227191246797.png" title="image-20231227191246797">

<h3 id="遗传算法">遗传算法</h3>
<p>引言</p>
<img src="image-20231227191335558.png" title="image-20231227191335558">

<p>生物学基础</p>
<img src="image-20231227191413861.png" title="image-20231227191413861">

<p>20 世纪 80 年代以后：遗传算法兴盛发展时期，广泛应用于自动控制、生产计划、图像处理、机器人等领域</p>

<h4 id="遗传算法的概念">遗传算法的概念</h4>
<img src="image-20231227191619902.png" title="image-20231227191619902">

<p>遗传算法（Genetic Algorithm ）：通过生物遗传和进化过程中选择、交叉、变异机理的模仿，完成对问题求解的 自适应搜索过程。</p>
<p>抽象模型</p>
<img src="image-20231227191915207.png" title="image-20231227191915207">

<p>遗传算法和生物进化的对比</p>
<img src="image-20231227192001738.png" title="image-20231227192001738">

<h4 id="遗传算法的基本思想">遗传算法的基本思想</h4>
<img src="image-20231227192104652.png" title="image-20231227192104652">

<img src="image-20231227192110566.png" title="image-20231227192110566">


<h5 id="1-编码">1.编码</h5>
<img src="image-20231227192211266.png" title="image-20231227192211266">

<img src="image-20231227192259893.png" title="image-20231227192259893">

<h5 id="2-群体设定">2.群体设定</h5>
<img src="image-20231227192352745.png" title="image-20231227192352745">

<h5 id="3-适应度函数">3.适应度函数</h5>
<img src="image-20231227192421558.png" title="image-20231227192421558">

<img src="image-20231227192514791.png" title="image-20231227192514791">

<h5 id="4-选择">4.选择</h5>
<img src="image-20231227192551535.png" title="image-20231227192551535">

<img src="image-20231227192830917.png" title="image-20231227192830917">

<img src="image-20231227192915349.png" title="image-20231227192915349">

<img src="image-20231227192929928.png" title="image-20231227192929928">

<img src="image-20231227192941843.png" title="image-20231227192941843">

<h5 id="5-交叉">5.交叉</h5>
<img src="image-20231227193011798.png" title="image-20231227193011798">

<img src="image-20231227193032880.png" title="image-20231227193032880">

<h5 id="6-变异">6.变异</h5>
<img src="image-20231227193106281.png" title="image-20231227193106281">

<img src="image-20231227193139560.png" title="image-20231227193139560">

<h5 id="一般步骤">一般步骤</h5>
<img src="image-20231227193205853.png" title="image-20231227193205853">

<img src="image-20231227193605761.png" title="image-20231227193605761">

<h4 id="遗传算法与搜索技术的比较">遗传算法与搜索技术的比较</h4>
<img src="image-20231227193622732.png" title="image-20231227193622732">

<h3 id="粒子群算法">粒子群算法</h3>

<h4 id="思路">思路</h4>
<img src="image-20231227210156329.png" title="image-20231227210156329">

<img src="image-20231227210236167.png" title="image-20231227210236167">

<img src="image-20231227210243097.png" title="image-20231227210243097">

<img src="image-20231227210255643.png" title="image-20231227210255643">

<h4 id="流程图">流程图</h4>
<img src="image-20231227210316167.png" title="image-20231227210316167">

<h4 id="参数分析">参数分析</h4>
<img src="image-20231227210446510.png" title="image-20231227210446510">

<img src="image-20231227210455614.png" title="image-20231227210455614">

<img src="image-20231227210505024.png" title="image-20231227210505024">

<img src="image-20231227210604540.png" title="image-20231227210604540">

<h4 id="特点">特点</h4>
<img src="image-20231227210631763.png" title="image-20231227210631763">

<img src="image-20231227210713577.png" title="image-20231227210713577">

<h3 id="蚁群算法">蚁群算法</h3>
<img src="image-20231227210925766.png" title="image-20231227210925766">

<h4 id="基本原理">基本原理</h4>
<img src="image-20231227210902153.png" title="image-20231227210902153">

<h4 id="参数选择">参数选择</h4>
<img src="image-20231227211113993.png" title="image-20231227211113993">

<img src="image-20231227211202553.png" title="image-20231227211202553">

<p>解决旅行商问题（Traveling Salesman Problem, TSP）</p>
<img src="image-20231227211305217.png" title="image-20231227211305217">

<img src="image-20231227211334271.png" title="image-20231227211334271">

<img src="image-20231227211340987.png" title="image-20231227211340987">

<h4 id="特点-1">特点</h4>
<img src="image-20231227211418819.png" title="image-20231227211418819">

<h2 id="第五章-机器学习">第五章 机器学习</h2>

<h3 id="案例理解">案例理解</h3>

<h4 id="场景">场景</h4>
<img src="image-20231227212141208.png" title="image-20231227212141208">

<h4 id="数据预处理">数据预处理</h4>
<img src="image-20231227212157373.png" title="image-20231227212157373">

<img src="image-20231227212210628.png" title="image-20231227212210628">

<h4 id="距离度量（距离越近的越相似，两人就越好越般配）">距离度量（距离越近的越相似，两人就越好越般配）</h4>
<img src="image-20231227212240961.png" title="image-20231227212240961">

<img src="image-20231227212351572.png" title="image-20231227212351572">

<p>妈的，有演员！别的人的计算没什么问题，但是美美的计算全部出错，应该为2.5、4.5、2才对，这样下来美美才是最佳人选！吐了啊。</p>

<h3 id="什么是学习？">什么是学习？</h3>
<img src="image-20231227212509926.png" title="image-20231227212509926">

<h3 id="什么是机器学习？">什么是机器学习？</h3>
<p>无公认的统一定义，一般认为： <strong>研究如何使用机器来模拟人类学习活动</strong>。</p>
<img src="image-20231227212622146.png" title="image-20231227212622146">

<h4 id="机器学习研究内容">机器学习研究内容</h4>
<img src="image-20231227212740676.png" title="image-20231227212740676">

<p>例如：</p>
<img src="image-20231227212751465.png" title="image-20231227212751465">


<h4 id="机器学习的基本过程：">机器学习的基本过程：</h4>
<p>计算机从给定的数据中学习规律，即从观测数据（样本）中寻找规律、建立模型，并利用学习到的规律（模型）对未知或无法观测的数据进行预测。</p>

<h4 id="机器学习的分类">机器学习的分类</h4>
<p>①监督学习 (supervised learning）</p>
<p><strong>数据都有明确的标签</strong>，根据机器学习产生的模型可以将新数据分到一个明确的类或得到一个预测值；</p>
<p>一般为回归或分类等任务。</p>
<p>②无监督学习 (unsupervised leaning）</p>
<p><strong>数据没有标签</strong>，机器学习出的模型是从数据中提取出来的模式（提取决定性特征或者聚类等）；</p>
<p>一般为聚类或若干降维任务。</p>
<p>③半监督学习（semi-supervised learning）</p>
<p><strong>部分数据有标签</strong>，机器学习出的模型是从数据中提取出来的模式（提取决定性特征或者聚类等）；</p>
<p>一般是分类或回归等任务。</p>
<p>④强化学习 (reinforcement learning）</p>
<p>外部环境对输入只给出评价信息而非正确答案（标签），学习机通过强化受奖励的动作来改善自身的性能；</p>
<p>常见的应用场景包括动态系统以及机器人控制等。</p>
<img src="image-20231227213341625.png" title="image-20231227213341625">

<img src="image-20231227213410754.png" title="image-20231227213410754">

<h4 id="数据划分">数据划分</h4>
<img src="image-20231227213459152.png" title="image-20231227213459152">

<p>验证集和测试集的区别：</p>
<p>在机器学习中，我们不仅需要作模型与模型之间类的比较，对于某一类模型内部，也要不断进行筛选，<strong>涉及到模型自身的评估以及超参数的调整，我们就需要从训练集中再次划分出验证集。</strong></p>
<img src="image-20231227213922071.png" title="image-20231227213922071">

<img src="image-20231227214005764.png" title="image-20231227214005764">

<h4 id="误差与精度">误差与精度</h4>
<img src="image-20231227214046546.png" title="image-20231227214046546">

<h3 id="监督学习和无监督学习的区别">监督学习和无监督学习的区别</h3>
<img src="image-20231227214157393.png" title="image-20231227214157393">

<img src="image-20231227214843088.png" title="image-20231227214843088">

<img src="image-20231227214923588.png" title="image-20231227214923588">

<img src="image-20231227214930705.png" title="image-20231227214930705">

<h3 id="监督学习（分类）">监督学习（分类）</h3>

<h4 id="K最近邻算法（KNN）">K最近邻算法（KNN）</h4>

<h5 id="定义：">定义：</h5>
<img src="image-20231227215127320.png" title="image-20231227215127320">

<h5 id="举例">举例</h5>
<img src="image-20231227215233927.png" title="image-20231227215233927">

<img src="image-20231227215303551.png" title="image-20231227215303551">

<img src="image-20231227215345058.png" title="image-20231227215345058">

<img src="image-20231227215408732.png" title="image-20231227215408732">

<h6 id="特征属性归一化的必要性">特征属性归一化的必要性</h6>
<img src="image-20231227215713541.png" title="image-20231227215713541">

<img src="image-20231227215749187.png" title="image-20231227215749187">

<h5 id="优缺点">优缺点</h5>
<img src="image-20231227215816458.png" title="image-20231227215816458">

<h4 id="决策树-Decision-Tree">决策树 Decision Tree</h4>

<h5 id="定义">定义</h5>
 <img src="image-20231227220152930.png" title="image-20231227220152930">

<img src="image-20231227223744021.png" title="image-20231227223744021">

<img src="image-20231227223802333.png" title="image-20231227223802333">

<img src="image-20231227223833440.png" title="image-20231227223833440">

<h5 id="ID3算法（Iterative-Dichotomiser-3-迭代二叉树-3-代）">ID3算法（Iterative Dichotomiser 3 迭代二叉树 3 代）</h5>
<img src="image-20231227223943324.png" title="image-20231227223943324">

<h6 id="信息熵（Information-Entropy）">信息熵（Information Entropy）</h6>
<img src="image-20231227230056921.png" title="image-20231227230056921">

<img src="image-20231227230138525.png" title="image-20231227230138525">

<h6 id="信息增益（Information-Gain）">信息增益（Information Gain）</h6>
<img src="image-20231227230322632.png" title="image-20231227230322632">

<h6 id="例如：">例如：</h6>
<img src="image-20231227230436065.png" title="image-20231227230436065">

<img src="image-20231227230451557.png" title="image-20231227230451557">

<img src="image-20231227230612261.png" title="image-20231227230612261">

<img src="image-20231227230717268.png" title="image-20231227230717268">

<p>选择信息增益最大的属性来分裂！</p>
<img src="image-20231227230906654.png" title="image-20231227230906654">

<p>最终生成的决策树：</p>
<img src="image-20231227230920446.png" title="image-20231227230920446">

<h6 id="ID3算法小结">ID3算法小结</h6>
<img src="image-20231227231009188.png" title="image-20231227231009188">

<img src="image-20231227231255211.png" title="image-20231227231255211">

<img src="image-20231227231358030.png" title="image-20231227231358030">

<img src="image-20231227231410531.png" title="image-20231227231410531">

<h3 id="监督学习（线性回归，Linear-Regression）">监督学习（线性回归，Linear Regression）</h3>

<h4 id="回归与分类的区别">回归与分类的区别</h4>
<img src="image-20231227231654826.png" title="image-20231227231654826">

<p>分类：值域是离散空间；</p>
<p>回归：值域是连续空间。</p>

<h4 id="线性回归：参数学习">线性回归：参数学习</h4>
<img src="image-20231227231949245.png" title="image-20231227231949245">

<h3 id="无监督学习">无监督学习</h3>
<img src="image-20231227232023470.png" title="image-20231227232023470">

<img src="image-20231227232040891.png" title="image-20231227232040891">

<img src="image-20231227232101046.png" title="image-20231227232101046">

<img src="image-20231227232116466.png" title="image-20231227232116466">

<h4 id="K均值聚类（K-means）">K均值聚类（K-means）</h4>
<img src="image-20231227232159258.png" title="image-20231227232159258">

<h5 id="K-means算法描述：">K-means算法描述：</h5>
<img src="image-20231227232242830.png" title="image-20231227232242830">

<h5 id="K-means算法步骤">K-means算法步骤</h5>
<img src="image-20231227232338784.png" title="image-20231227232338784">

<h5 id="举例说明">举例说明</h5>
<img src="image-20231227232423125.png" title="image-20231227232423125">

<img src="image-20231227232707506.png" title="image-20231227232707506">

<img src="image-20231227233212565.png" title="image-20231227233212565">

<h5 id="K均值聚类-K-means小结">K均值聚类/K-means小结</h5>
<img src="image-20231227233458732.png" title="image-20231227233458732">

<h5 id="K近邻与K均值的区别">K近邻与K均值的区别</h5>
<img src="image-20231227233704288.png" title="image-20231227233704288">

<p>①K近邻是有监督学习算法，K均值是无监督学习算法；</p>
<p>②略；</p>
<p>③K近邻无聚类中心，K均值有聚类中心；</p>
<p>④K近邻吧？</p>
<table>
<thead>
<tr>
<th>KNN</th>
<th align="left">K-Means</th>
</tr>
</thead>
<tbody><tr>
<td>目的是为了确定一个点的分类</td>
<td align="left">目的是为了将一系列点集分成k类</td>
</tr>
<tr>
<td>KNN是分类算法</td>
<td align="left">K-Means是聚类算法</td>
</tr>
<tr>
<td>监督学习，分类目标事先已知</td>
<td align="left">非监督学习，将相似数据归到一起从而得到分类，没有外部分类</td>
</tr>
<tr>
<td>训练数据集有label，已经是完全正确的数据</td>
<td align="left">训练数据集无label，是杂乱无章的，经过聚类后才变得有点顺序，先无序，后有序</td>
</tr>
<tr>
<td>没有明显的前期训练过程，属于memory-based learning</td>
<td align="left">有明显的前期训练过程</td>
</tr>
<tr>
<td>K的含义：“k”是用来计算的相邻数据数。来了一个样本x，要给它分类，即求出它的y，就从数据集中，在x附近找离它最近的K个数据点，这K个数据点，类别c占的个数最多，就把x的label设为c</td>
<td align="left">K的含义：“k”是类的数目。K是人工固定好的数字，假设数据集合可以分为K个簇，由于是依靠人工定好，需要一点先验知识</td>
</tr>
<tr>
<td>K值确定后每次结果固定</td>
<td align="left">K值确定后每次结果可能不同，从 n个数据对象任意选择 k 个对象作为初始聚类中心，随机性对结果影响较大</td>
</tr>
<tr>
<td>时间复杂度：O（n）</td>
<td align="left">时间复杂度：O(n<em>k</em>t)，t为迭代次数</td>
</tr>
<tr>
<td>相似点：都包含这样的过程，给定一个点，在数据集中找离它最近的点。即二者都用到了NN(Nears Neighbor)算法，一般用KD树来实现NN。</td>
<td align="left"></td>
</tr>
</tbody></table>

<h2 id="第六章-人工神经网络">第六章 人工神经网络</h2>
<p>人类大脑工作机制</p>
<img src="image-20231227234431642.png" title="image-20231227234431642">

<h3 id="人工神经网络（ANN）的特性">人工神经网络（ANN）的特性</h3>
<img src="image-20231227234518421.png" title="image-20231227234518421">

<p>①并行分布处理；</p>
<p>②非线性映射；</p>
<p>③通过训练进行学习；</p>
<p>④适应与集成；</p>
<p>⑤硬件实现。</p>

<h3 id="第一个神经元模型（M-P模型）">第一个神经元模型（M-P模型）</h3>
<img src="image-20231227234756812.png" title="image-20231227234756812">

<p>缺点：</p>
<img src="image-20231227234808199.png" title="image-20231227234808199">

<p>赫布学习规则：</p>
<img src="image-20231227235214309.png" title="image-20231227235214309">

<img src="image-20231227235240603.png" title="image-20231227235240603">

<h3 id="感知机（Perceptron）">感知机（Perceptron）</h3>
<img src="image-20231227235346355.png" title="image-20231227235346355">

<p>感知机由两层神经元（输入层神经元、输出层神经元）组成，是最简单的神经网络。</p>

<h4 id="激活函数">激活函数</h4>
<p><strong>在神经元中，输入的input经过一系列加权求和后作用于另一个函数，这个函数就是这里的激活函数</strong>。</p>
<img src="image-20231227235507517.png" title="image-20231227235507517">

<img src="image-20231227235617246.png" title="image-20231227235617246">

<img src="image-20231227235628347.png" title="image-20231227235628347">

<h4 id="单层感知机模型">单层感知机模型</h4>
<img src="image-20231228000018277.png" title="image-20231228000018277">

<p>注意：sign（0）=1。</p>
<img src="image-20231228080800211.png" title="image-20231228080800211">

<img src="image-20231228080832770.png" title="image-20231228080832770">

<img src="image-20231228080906977.png" title="image-20231228080906977">

<img src="image-20231228080955040.png" title="image-20231228080955040">

<h5 id="例子">例子</h5>
<img src="image-20231228081017233.png" title="image-20231228081017233">

<img src="image-20231228081128307.png" title="image-20231228081128307">

<p>仅对于yi×（w×xi+bi）≤0的点进行w和b的更新，若yi×（w×xi+bi）＞0则不更新，直到没有误分类点为止。</p>
<p>yi是题目中一来就给出了的，比如这一道题，因为x1、x2为正实例点，所以y1、y2=1，x3为负实例点，所以y3=-1。</p>
<img src="image-20231228081531161.png" title="image-20231228081531161">

<img src="image-20231228082118453.png" title="image-20231228082118453">

<h5 id="单层感知机模型的缺点">单层感知机模型的缺点</h5>
<img src="image-20231228082213030.png" title="image-20231228082213030">

<p>单层感知机处理不了异或问题。</p>

<h4 id="多层感知机">多层感知机</h4>
<img src="image-20231228085730253.png" title="image-20231228085730253">

<img src="image-20231228085746137.png" title="image-20231228085746137">

<h4 id="感知机小结">感知机小结</h4>
<img src="image-20231228085822765.png" title="image-20231228085822765">

<h3 id="BP神经网络（供了解）">BP神经网络（供了解）</h3>
<p>BP（Back Propagation）网络是 1986 年由 Rumelhart 和 McCelland 为首的科学家小组提出，是一种按<strong>误差逆传播算法训练</strong>的<strong>多层前馈神经网络</strong>，是目前应用最广泛的神经网络模型之一。</p>
<img src="image-20231228090147793.png" title="image-20231228090147793">

<img src="image-20231228090203478.png" title="image-20231228090203478">

<img src="image-20231228090221448.png" title="image-20231228090221448">

<img src="image-20231228090236934.png" title="image-20231228090236934">

<img src="image-20231228090249786.png" title="image-20231228090249786">

<img src="image-20231228090311678.png" title="image-20231228090311678">

<img src="image-20231228090320991.png" title="image-20231228090320991">

<h4 id="BP算法小结">BP算法小结</h4>
<img src="image-20231228090347537.png" title="image-20231228090347537">

<img src="image-20231228090433321.png" title="image-20231228090433321">

<h3 id="深度学习">深度学习</h3>

<h4 id="什么是深度学习？">什么是深度学习？</h4>
<img src="image-20231228090548019.png" title="image-20231228090548019">

<img src="image-20231228090743941.png" title="image-20231228090743941">

<h4 id="深度学习中的两大问题">深度学习中的两大问题</h4>
<img src="image-20231228090819980.png" title="image-20231228090819980">

<img src="image-20231228090847093.png" title="image-20231228090847093">

<img src="image-20231228090907464.png" title="image-20231228090907464">

<img src="image-20231228090921539.png" title="image-20231228090921539">

<img src="image-20231228091001009.png" title="image-20231228091001009">

<img src="image-20231228091010279.png" title="image-20231228091010279">

<h3 id="卷积神经网络（CNN）">卷积神经网络（CNN）</h3>
<img src="image-20231228091101185.png" title="image-20231228091101185">

<img src="image-20231228091109507.png" title="image-20231228091109507">

<img src="image-20231228091535459.png" title="image-20231228091535459">
