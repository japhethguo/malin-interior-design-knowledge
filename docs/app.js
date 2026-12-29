(() => {
  'use strict';

  const REPO_BASE = 'https://github.com/japhethguo/malin-interior-design-knowledge/tree/main/';
  const STORAGE_KEY = 'malin_lang';

  const i18n = {
    zh: {
      pageTitle: "玛琳的室内设计知识项目 | Malin's Interior Design Knowledge Project",
      metaDesc: '把玛琳多年作为室内设计师的真实经验，沉淀成一套可以被人类学习、被 AI 调用、并能实际改善居住空间的设计知识系统。',
      skipLink: '跳至正文',
      brandAria: '玛琳的室内设计知识项目',
      brandShort: '玛琳 · 空间设计知识库',
      navAria: '主导航',
      mobileNavAria: '移动端导航',
      menuOpenAria: '打开导航菜单',
      menuCloseAria: '关闭导航菜单',
      navVision: '项目愿景',
      navArchitecture: '知识架构',
      navRoadmap: '路线图',
      navStatus: '当前进展',
      mobileGithubLabel: 'GitHub 仓库',

      heroEyebrow: '长期知识档案 · 第 1 阶段筹备中',
      heroTitle: '玛琳的室内设计知识项目',
      heroLead: '这是一个用来沉淀、整理、训练和交付室内设计经验的长期项目。我们保存的不是“漂亮话”，而是室内设计师玛琳在多年真实空间、客户、预算、材料、审美与落地决策里积累的可复用判断。',
      heroCtaPrimary: '了解项目理念',
      heroCtaGithub: '浏览 GitHub 仓库',
      meta1Value: '6 个阶段',
      meta1Label: '从搭建容器到方法提炼、教学与产品化',
      meta2Value: '12 个核心主题',
      meta2Label: '覆盖需求、户型、预算、材料与施工落地',
      meta3Value: '人类与 AI 共读',
      meta3Label: '同时服务设计师、居住者与 AI 设计助手',
      heroImgAlt: '阳光洒入的现代居住空间，石灰华质感墙面、浅色橡木矮桌与天然亚麻沙发',
      heroCaption: '关于真实生活、光线、材质与长期居住体验的设计观察（概念视觉图）',

      inquiryEyebrow: '核心问题',
      inquiryQuote: '“玛琳到底是如何判断一个空间应该怎么被设计、被使用、被实现、被感受的？”',
      q1: '她如何理解客户、家庭、生活方式与真实需求？',
      q2: '她如何看户型、动线、采光、收纳、尺度和功能冲突？',
      q3: '她如何处理预算、材料、施工、审美、耐用性之间的取舍？',
      q4: '她如何形成一个空间的风格、气质和情绪？',
      q5: '她如何判断一个方案“还不够好”或者“已经成立”？',
      q6: '她踩过哪些坑，又形成了哪些可提前规避的原则？',

      visionTitle: '不止于风格图，保存设计背后的判断',
      visionSubtitle: '很多室内设计内容停留在灵感图、材料清单或营销话术里。真正有价值的部分，往往藏在设计师面对真实客户、真实预算、真实空间与真实生活矛盾时形成的取舍之中。',
      studioImgAlt: '设计师工作台上的洞石样块、橡木饰面、亚麻与陶土色布样、手绘户型草图与黄铜比例尺',
      studioCaption: '从户型草图、材质样块到落地取舍的记录过程（概念视觉图）',
      visionProseTitle: '一个逐渐长出来的“设计心智模型”',
      visionProseP1: '项目的第一位作者是玛琳：一位真实做过许多空间、客户、预算、材料、审美与落地决策的室内设计师。这里不只是作品集，也不是课程资料，而是尝试显性化一个成熟设计师“为什么这样看、这样问、这样取舍、这样落地”。',
      visionProseP2: '每一条沉淀下来的经验，都会被追问两件事：它能不能帮助别人做出更好的设计判断？以及，它能不能被另一个人或另一个 AI 稳定复现？',
      focusTitle: '项目关注',
      focus1: '真实空间与真实生活的关系',
      focus2: '室内设计的判断、流程、方法和审美',
      focus3: '客户沟通、需求澄清、预算取舍与落地风险',
      focus4: '案例复盘、原则提炼、教学转化与 AI 可读表达',
      avoidTitle: '暂不优先关注',
      avoid1: '纯装修流量内容',
      avoid2: '只追求视觉效果、不讨论居住逻辑的风格堆砌',
      avoid3: '与玛琳经验无关的泛泛设计理论搬运',

      audienceKicker: '服务对象 / WHO THIS IS FOR',
      aud1Title: '新手与进阶设计师',
      aud1Desc: '希望理解真实项目中需求、空间、预算与施工之间复杂权衡，成为更好的室内设计师。',
      aud2Title: '正在装修的普通人',
      aud2Desc: '在装修、布置、选材、软装和日常居住决策中，建立清晰标准，尽量少踩坑。',
      aud3Title: 'AI 助手与知识系统',
      aud3Desc: '需要理解室内设计判断逻辑的智能体——学会先追问生活与约束，而不是只吐出空泛建议。',
      aud4Title: '未来的玛琳自己',
      aud4Desc: '持续回看、复盘、升级并清晰表达自己的设计哲学，让经验成为可传承的系统资产。',

      archTitle: '知识库的八层结构',
      archSubtitle: '仓库按照“从原始经验到结构化知识、再到教学交付与 AI 调用”的流向组织。点击左侧目录，查看每一层的定位、规范与 GitHub 入口。',
      layerTabsAria: '知识库目录切换',
      layerContentsLabel: '当前与规划内容',
      layerPrincipleLabel: '核心原则',
      layerLinkText: '在 GitHub 查看此目录',

      domainsTitle: '十二个规划方法论主题域',
      domainsSubtitle: '对应第 1 阶段 12 期访谈覆盖基准与未来方法论目录',

      aiTag: 'AI 设计助手 · 初始立场',
      aiTitle: '让 AI 学会先问对问题，而不是只会吐出漂亮话',
      aiIntro: '未来「玛琳设计助手」的目标不是模仿口吻，而是尽量继承真实设计中的判断顺序与谨慎边界。',
      aiDoTitle: '基本立场',
      aiDo1: '先理解真实生活，再谈风格',
      aiDo2: '先澄清需求和约束，再给建议',
      aiDo3: '不用漂亮词掩盖不确定性',
      aiDo4: '关注预算、施工、维护与长期居住体验',
      aiDontTitle: '暂时不要做',
      aiDont1: '不凭空假设户型细节',
      aiDont2: '不把所有问题都归结为风格',
      aiDont3: '不推荐没有上下文的具体品牌或材料',
      aiDont4: '不用绝对语气保证效果',

      roadmapTitle: '六个阶段的长线推进路径',
      roadmapSubtitle: '项目刚完成第 0 阶段容器搭建与第 1 阶段筹备。点击任意阶段展开查看目标与预期产出。',
      stageGoalLabel: '阶段目标',
      stageOutputsLabel: '核心产出与方向',
      s0Title: '建立容器',
      s0Status: '已完成',
      s0Goal: '让项目有清晰稳定的地方承载内容，确立初始愿景与目录分类。',
      s0Out1: '项目目录结构',
      s0Out2: '四类基础记录模板',
      s0Out3: '初始愿景与内容分类',
      s0Out4: 'AI 设计助手初始设定',

      s1Title: '采集经验',
      s1Status: '当前阶段 · 筹备完成',
      s1Goal: '尽可能多地把玛琳的真实经验记录下来，先保留原话与判断上下文，不急着写成漂亮结论。',
      s1Note: '规划节奏：每周 1 次 60–90 分钟访谈，10–12 期系统覆盖全部 12 个核心主题域；待与玛琳确认访谈节奏与脱敏边界后正式开录。',
      s1Out1: '做过的真实项目',
      s1Out2: '印象深刻的客户',
      s1Out3: '反复遇到的问题',
      s1Out4: '曾经踩过的坑',
      s1Out5: '看到空间时的直觉判断',
      s1Out6: '材料、收纳、灯光与动线观点',

      s2Title: '提炼方法',
      s2Status: '规划中',
      s2Goal: '把散落的访谈与案例经验，提炼成有适用场景、判断标准、反例与步骤的可复用方法。',
      s2Out1: '设计原则与需求访谈问题',
      s2Out2: '空间诊断流程',
      s2Out3: '风格判断标准',
      s2Out4: '预算取舍框架',
      s2Out5: '材料选择清单',
      s2Out6: '施工风险提醒',

      s3Title: '教学转化',
      s3Status: '规划中',
      s3Goal: '把方法从“玛琳知道什么”转化成别人能学、能练、能用起来的内容与工具。',
      s3Out1: '入门课程',
      s3Out2: '案例拆解文章',
      s3Out3: '设计练习题',
      s3Out4: '装修避坑手册',
      s3Out5: '普通人自助空间诊断表',
      s3Out6: '新手设计师训练营',

      s4Title: 'AI 传输',
      s4Status: '规划中',
      s4Goal: '把验证过的知识整理成 AI 可检索、可调用、有明确边界的结构化表达。',
      s4Out1: '玛琳设计助手人设',
      s4Out2: '设计问诊提示词',
      s4Out3: '案例检索库',
      s4Out4: '原则卡片',
      s4Out5: '空间评审标准',
      s4Out6: '方案改进建议生成流程',

      s5Title: '产品化',
      s5Status: '规划中',
      s5Goal: '让经验找到更稳定的传递方式，形成可持续交付价值的产品形态。',
      s5Out1: '公众号或专栏',
      s5Out2: '小册或电子书',
      s5Out3: '咨询服务与工作坊',
      s5Out4: '课程与训练资料库',
      s5Out5: 'AI 室内设计顾问',

      statusTitle: '诚实的状态说明：尚未正式开录',
      statusSubtitle: '这个页面是目前项目的公开名片。我们不会用虚构案例或空泛理论填满它——每一篇未来的案例和方法论，都会源自玛琳本人确认过的真实经验。',
      statusSummaryTitle: '筹备工作已经就绪，等待第一期访谈启动',
      statusSummaryP1: '目前项目已完成第 0 阶段容器建设，并进入第 1 阶段（采集经验）的筹备尾声：12 期访谈排期框架、原始素材归档与隐私脱敏规范、5 类高频场景访谈提纲库以及记录模板都已经准备完毕。',
      statusSummaryP2: '接下来，在与玛琳确认访谈节奏、记录方式及客户隐私脱敏边界后，就会正式启动真实经验的系统访谈与持续归档。',
      chkDone: '已就绪',
      chkNext: '待启动',
      chk1: '项目目录结构、愿景边界、6 阶段路线图与 4 类记录模板',
      chk2: '第 1 阶段任务拆解、归档与隐私脱敏检查表、5 类场景访谈提纲库',
      chk3: '与玛琳对齐访谈节奏及脱敏边界，开始 10–12 期系统访谈与日常碎片采集',

      followCardAria: '关注与参与',
      followTitle: '关注与参与 / FOLLOW & EXPLORE',
      act1Title: '收藏或关注 GitHub 仓库',
      act1Desc: '在 GitHub 上 Star / Watch，第一时间看到未来的更新与新归档。',
      act2Title: '阅读第 1 阶段任务拆解',
      act2Desc: '查看 12 期访谈排期、单期四步闭环与素材流转验收标准。',
      act3Title: '在 Issues 留下你的问题或建议',
      act3Desc: '无论你是新手设计师还是正在装修的业主，欢迎提出最想听玛琳聊的话题。',
      sincerityNote: '页面中配图仅为氛围示意的概念视觉图，不代表具体真实案例；真实客户与项目信息在未来入库前均会经过脱敏检查。',

      footerBrand: '玛琳的室内设计知识项目',
      footerTagline: '把真实室内设计经验沉淀成可被人类学习、被 AI 调用、并能实际改善居住空间的长期知识系统。',
      footerNavTitle: '页面导航',
      footerDocsTitle: '公开文档',
      footerVisionDoc: '项目愿景',
      footerRoadmapDoc: '阶段路线图',
      footerCopy: '© 2026 玛琳的室内设计知识项目 · 开源筹备中',
      footerTech: '纯静态页面 · 零追踪器 · 零外部字体与受限 CDN 依赖，兼顾中国大陆与海外直接访问'
    },

    en: {
      pageTitle: "Malin's Interior Design Knowledge Project | 玛琳的室内设计知识项目",
      metaDesc: 'A long-term knowledge system capturing interior designer Malin’s real-world judgment so humans and AI can learn from it and make better living spaces.',
      skipLink: 'Skip to main content',
      brandAria: "Malin's Interior Design Knowledge Project",
      brandShort: 'Malin · Design Archive',
      navAria: 'Primary navigation',
      mobileNavAria: 'Mobile navigation',
      menuOpenAria: 'Open navigation menu',
      menuCloseAria: 'Close navigation menu',
      navVision: 'Vision',
      navArchitecture: 'Architecture',
      navRoadmap: 'Roadmap',
      navStatus: 'Status',
      mobileGithubLabel: 'GitHub Repository',

      heroEyebrow: 'Long-Term Knowledge Archive · Phase 1 Prep',
      heroTitle: "Malin's Interior Design Knowledge Project",
      heroLead: 'A long-term initiative to capture, structure, train, and share real interior design experience. Instead of generic inspiration slogans, we preserve the practical judgment Malin has built across real homes, clients, budgets, materials, aesthetics, and on-site trade-offs.',
      heroCtaPrimary: 'Explore the Vision',
      heroCtaGithub: 'View on GitHub',
      meta1Value: '6 Stages',
      meta1Label: 'From archive setup to methods, teaching & products',
      meta2Value: '12 Core Domains',
      meta2Label: 'Needs, floor plans, budgets, materials & build reality',
      meta3Value: 'Humans & AI',
      meta3Label: 'Built for designers, homeowners & AI assistants',
      heroImgAlt: 'Sunlit contemporary living room with warm travertine plaster walls, pale oak low table, and raw linen sofa',
      heroCaption: 'Observations on lived-in space, daylight, material honesty, and long-term comfort (concept imagery)',

      inquiryEyebrow: 'Core Inquiry',
      inquiryQuote: '“How does Malin actually judge how a space should be designed, used, built, and felt?”',
      q1: 'How does she understand clients, households, lifestyles, and unspoken needs?',
      q2: 'How does she read floor plans, circulation, daylight, storage, scale, and functional conflicts?',
      q3: 'How does she balance budget, materials, construction, aesthetics, and durability?',
      q4: 'How does she shape a space’s character, atmosphere, and emotional tone?',
      q5: 'How does she know when a scheme is “not there yet” versus truly resolved?',
      q6: 'What costly mistakes has she encountered—and what principles prevent them?',

      visionTitle: 'Beyond mood boards: preserving the reasoning behind design',
      visionSubtitle: 'Most interior design content stops at pretty photos, shopping lists, or slogans. The rarest value lives in the decisions a seasoned designer makes amid real clients, tight budgets, flawed floor plans, and everyday trade-offs.',
      studioImgAlt: 'Interior designer worktable with travertine stone samples, oak veneers, linen and terracotta swatches, floor-plan sketches, and brass scale ruler',
      studioCaption: 'Tracing sketches, tactile material swatches, and real trade-offs over time (concept imagery)',
      visionProseTitle: 'A living “design mental model”',
      visionProseP1: 'The project’s first author is Malin—a practicing interior designer with hands-on experience across spaces, clients, budgets, materials, and execution. This repository is neither a portfolio nor a static course pack; it aims to make explicit how an experienced designer sees, asks, prioritizes, and resolves a space.',
      visionProseP2: 'Every recorded insight will face two tests: Can it help someone else make a better design judgment? And can another person—or an AI—reliably apply it?',
      focusTitle: 'In Scope',
      focus1: 'How real spaces serve real everyday life',
      focus2: 'Design judgment, workflows, methods, and taste',
      focus3: 'Client communication, clarifying needs, budgets & build risks',
      focus4: 'Case retrospectives, principles, teaching & AI-readable form',
      avoidTitle: 'Deprioritized for Now',
      avoid1: 'Pure click-driven renovation content',
      avoid2: 'Style stacking divorced from how people live',
      avoid3: 'Generic textbook theory unrelated to Malin’s practice',

      audienceKicker: 'WHO THIS IS FOR',
      aud1Title: 'New & Growing Designers',
      aud1Desc: 'Learn how experienced practitioners weigh needs, space, budget, and construction reality on live projects.',
      aud2Title: 'Everyday Homeowners',
      aud2Desc: 'Gain clearer criteria when renovating, furnishing, choosing materials, and avoiding common pitfalls.',
      aud3Title: 'AI Design Assistants',
      aud3Desc: 'Help agents learn to ask the right clarifying questions about life and constraints before advising.',
      aud4Title: 'Future Malin',
      aud4Desc: 'A durable record to revisit, refine, and articulate her evolving design philosophy over the years.',

      archTitle: 'Eight-Layer Archive Architecture',
      archSubtitle: 'The repository flows from raw experience to structured cases, methods, teaching materials, and AI-callable rules. Select a directory to inspect its role and open it on GitHub.',
      layerTabsAria: 'Repository directory selector',
      layerContentsLabel: 'Current & Planned Contents',
      layerPrincipleLabel: 'Guiding Principle',
      layerLinkText: 'Open folder on GitHub',

      domainsTitle: 'Twelve Planned Methodology Domains',
      domainsSubtitle: 'Mapped to the 12-session Phase 1 interview plan and future methodology index',

      aiTag: 'AI Assistant · Starting Stance',
      aiTitle: 'Teaching AI to ask better questions before offering advice',
      aiIntro: 'The future “Malin Design Assistant” is not meant to mimic phrasing—it aims to inherit real design judgment, sequencing, and healthy caution.',
      aiDoTitle: 'Core Stance',
      aiDo1: 'Understand real life before discussing style',
      aiDo2: 'Clarify needs and constraints before advising',
      aiDo3: 'Never disguise uncertainty with polished prose',
      aiDo4: 'Care about budget, buildability, upkeep & longevity',
      aiDontTitle: 'Avoid for Now',
      aiDont1: 'Never invent missing floor-plan details',
      aiDont2: 'Never reduce every problem to “style”',
      aiDont3: 'No context-free brand or material recommendations',
      aiDont4: 'Never guarantee outcomes in absolute terms',

      roadmapTitle: 'A Six-Stage Long-Term Roadmap',
      roadmapSubtitle: 'Stage 00 and Stage 01 preparation are complete. Select any stage to view its goal and expected outputs.',
      stageGoalLabel: 'Stage Goal',
      stageOutputsLabel: 'Outputs & Focus Areas',
      s0Title: 'Build the Container',
      s0Status: 'Completed',
      s0Goal: 'Create a clear, lasting home for the archive with initial vision, taxonomy, and reusable templates.',
      s0Out1: 'Repository directory structure',
      s0Out2: 'Four core record templates',
      s0Out3: 'Initial vision & taxonomy',
      s0Out4: 'AI assistant starting brief',

      s1Title: 'Capture Experience',
      s1Status: 'Current · Prep Complete',
      s1Goal: 'Record Malin’s lived experience faithfully—preserving original phrasing and context before polishing conclusions.',
      s1Note: 'Planned cadence: one 60–90 minute interview per week across 10–12 sessions covering all 12 core domains, starting once schedule and privacy boundaries are confirmed with Malin.',
      s1Out1: 'Completed real-world projects',
      s1Out2: 'Memorable client dynamics',
      s1Out3: 'Recurring space problems',
      s1Out4: 'Lessons from past mistakes',
      s1Out5: 'First-glance spatial intuition',
      s1Out6: 'Views on materials, storage, lighting & flow',

      s2Title: 'Distill Methods',
      s2Status: 'Planned',
      s2Goal: 'Turn scattered recordings and cases into repeatable methods with scenarios, criteria, counterexamples, and steps.',
      s2Out1: 'Principles & discovery questions',
      s2Out2: 'Space diagnosis workflow',
      s2Out3: 'Style judgment criteria',
      s2Out4: 'Budget trade-off framework',
      s2Out5: 'Material selection checklist',
      s2Out6: 'Construction risk alerts',

      s3Title: 'Teaching & Guides',
      s3Status: 'Planned',
      s3Goal: 'Translate what Malin knows into content and tools others can actually learn, practice, and apply.',
      s3Out1: 'Introductory courses',
      s3Out2: 'Case breakdown essays',
      s3Out3: 'Design practice exercises',
      s3Out4: 'Renovation pitfall handbook',
      s3Out5: 'Self-check room diagnosis sheet',
      s3Out6: 'Junior designer workshops',

      s4Title: 'AI Transfer',
      s4Status: 'Planned',
      s4Goal: 'Structure verified knowledge into clear, retrievable, boundary-aware inputs for AI systems.',
      s4Out1: 'Assistant role specification',
      s4Out2: 'Design consultation prompts',
      s4Out3: 'Case retrieval library',
      s4Out4: 'Principle knowledge cards',
      s4Out5: 'Space review rubrics',
      s4Out6: 'Iterative critique workflows',

      s5Title: 'Productization',
      s5Status: 'Planned',
      s5Goal: 'Find sustainable, reliable formats that keep delivering value to homeowners and designers.',
      s5Out1: 'Columns & newsletters',
      s5Out2: 'Booklets & e-books',
      s5Out3: 'Advisory & live workshops',
      s5Out4: 'Courses & training libraries',
      s5Out5: 'AI interior design advisor',

      statusTitle: 'Honest Status: Interviews Haven’t Started Yet',
      statusSubtitle: 'This page is the project’s public introduction. We won’t pad it with fabricated case studies or generic theory—every future case and principle will trace back to real experience confirmed by Malin.',
      statusSummaryTitle: 'Foundation is ready; waiting to record Session 01',
      statusSummaryP1: 'Phase 0 (container setup) is complete and Phase 1 preparation is in place: the 12-session interview roadmap, archiving and anonymization checklist, 5-scenario interview question bank, and record templates are all ready.',
      statusSummaryP2: 'Next, once interview cadence, recording tools, and client privacy boundaries are aligned with Malin, systematic interviews and ongoing note capture will begin.',
      chkDone: 'Ready',
      chkNext: 'Up Next',
      chk1: 'Directory structure, vision & boundaries, 6-stage roadmap, and 4 record templates',
      chk2: 'Phase 1 task breakdown, anonymization checklist, and 5-scenario question bank',
      chk3: 'Confirm cadence & privacy redlines with Malin, then begin 10–12 interviews',

      followCardAria: 'Follow and contribute',
      followTitle: 'FOLLOW & EXPLORE',
      act1Title: 'Star or Watch on GitHub',
      act1Desc: 'Follow the repository to receive updates as interviews and distilled guides arrive.',
      act2Title: 'Read the Phase 1 Task Plan',
      act2Desc: 'Inspect the 12-session schedule, 4-step workflow loop, and graduation criteria.',
      act3Title: 'Suggest Topics in Issues',
      act3Desc: 'Whether you’re a designer or homeowner, share questions you’d love Malin to unpack.',
      sincerityNote: 'Photography on this page is conceptual mood imagery, not completed client projects. All real project details will be anonymized before entering the repository.',

      footerBrand: "Malin's Interior Design Knowledge Project",
      footerTagline: 'A long-term interior design knowledge system built for humans and AI to learn from real judgment and create better living spaces.',
      footerNavTitle: 'Sections',
      footerDocsTitle: 'Public Docs',
      footerVisionDoc: 'Project Vision',
      footerRoadmapDoc: 'Stage Roadmap',
      footerCopy: "© 2026 Malin's Interior Design Knowledge Project · Open Prep",
      footerTech: 'Static HTML/CSS/JS · Zero trackers · Zero external fonts or blocked CDNs for direct access in China and worldwide'
    }
  };

  const layerData = [
    {
      code: '00',
      folder: '00_项目罗盘',
      tabZh: '项目罗盘',
      tabEn: 'Compass',
      statusZh: '已就绪 · 持续维护',
      statusEn: 'Ready · Maintained',
      titleZh: '项目罗盘',
      titleEn: 'Project Compass',
      descZh: '确定项目的长期愿景、边界、服务对象与阶段规划。第 1 阶段的任务拆解、12 期访谈主题排期表及素材流转验收标准均存放于此。',
      descEn: 'Defines the project’s long-term vision, scope boundaries, audiences, and roadmap. Holds the Phase 1 work breakdown, 12-session interview plan, and promotion criteria.',
      contentsZh: ['项目愿景.md', '阶段路线图.md', '第一阶段任务拆解.md'],
      contentsEn: ['项目愿景.md (Vision)', '阶段路线图.md (Roadmap)', '第一阶段任务拆解.md (Phase 1 WBS)'],
      principleZh: '先对齐问题边界与真实采集规则，再启动内容沉淀，不凭空编造任何案例或结论。',
      principleEn: 'Align scope boundaries and ground rules before capturing content—never invent cases or claims.'
    },
    {
      code: '01',
      folder: '01_原始素材',
      tabZh: '原始素材',
      tabEn: 'Raw Notes',
      statusZh: '规范就绪 · 待录入',
      statusEn: 'Ready for Input',
      titleZh: '原始素材',
      titleEn: 'Raw Material Archive',
      descZh: '保存尚未整理的真实记录：访谈纪要、语音转写、随手想法、案例片段与对具体设计现象的点评。采集工作流、脱敏规范与访谈提纲库已就绪。',
      descEn: 'Stores unpolished real inputs: interview logs, transcripts, quick notes, case fragments, and candid critiques. Collection workflows, privacy rules, and question banks are ready.',
      contentsZh: ['采集工作流与归档规范.md', '访谈提纲库.md', '未来：10–12 期访谈与碎片记录'],
      contentsEn: ['采集工作流与归档规范.md (Workflow & Privacy)', '访谈提纲库.md (5-Scenario Question Bank)', 'Future: 10–12 interviews & daily notes'],
      principleZh: '先记录，再整理。原始素材不需要优雅，只需要真实、保留原话与判断语境。',
      principleEn: 'Record first, polish later. Raw material does not need to be pretty—only honest and contextual.'
    },
    {
      code: '02',
      folder: '02_案例库',
      tabZh: '案例库',
      tabEn: 'Case Library',
      statusZh: '规划中 · 待素材流转',
      statusEn: 'Planned · Awaiting Notes',
      titleZh: '案例库',
      titleEn: 'Case Study Library',
      descZh: '沉淀真实项目或脱敏典型场景，拆解“空间—居住者—原始问题—关键决策—取舍理由—结果与遗憾复盘”，帮助读者看懂复杂决策链。',
      descEn: 'Documents anonymized real projects and representative scenarios across space, residents, original problems, key trade-offs, outcomes, and retrospective lessons.',
      contentsZh: ['目录说明 README.md', '未来：至少 8 个具备完整上下文的案例复盘'],
      contentsEn: ['Directory README.md', 'Future: 8+ full-context anonymized case retrospectives'],
      principleZh: '每个案例至少交代清楚关键决策“为什么这么选”与“放弃了什么”，以及重来会怎么改。',
      principleEn: 'Each case explains why key choices were made, what was traded away, and what would change next time.'
    },
    {
      code: '03',
      folder: '03_方法论',
      tabZh: '方法论',
      tabEn: 'Methodology',
      statusZh: '规划中 · 12 大主题',
      statusEn: 'Planned · 12 Domains',
      titleZh: '方法论',
      titleEn: 'Design Methodology',
      descZh: '从真实经验与案例中提炼出的稳定判断框架、操作流程、检查清单与设计原则，覆盖需求理解、户型、动线、收纳、灯光、材质到施工落地 12 个主题域。',
      descEn: 'Distilled judgment frameworks, workflows, checklists, and design principles spanning 12 domains from client discovery and floor plans to lighting, materials, and construction.',
      contentsZh: ['目录说明 README.md（12 个主题域）', '未来：方法论原则与检查清单卡片'],
      contentsEn: ['Directory README.md (12 core domains)', 'Future: principle cards & practical checklists'],
      principleZh: '每条方法都尽量做到：有适用场景、有判断标准、有反例、有执行步骤、有案例支撑。',
      principleEn: 'Every method aims to include context, judgment criteria, counterexamples, steps, and real case backing.'
    },
    {
      code: '04',
      folder: '04_教学与交付',
      tabZh: '教学与交付',
      tabEn: 'Teaching',
      statusZh: '规划中 · 第 3 阶段',
      statusEn: 'Planned · Stage 03',
      titleZh: '教学与交付',
      titleEn: 'Teaching & Deliverables',
      descZh: '面向他人的内容转化区：文章、小册、课程大纲、练习题、工作坊流程、自助空间诊断表与新手设计师训练材料。',
      descEn: 'Turns internal methodology into formats people can learn and use: essays, booklets, course outlines, exercises, workshop plans, and self-diagnosis checklists.',
      contentsZh: ['目录说明 README.md', '未来：避坑手册、练习题与课程资料'],
      contentsEn: ['Directory README.md', 'Future: renovation handbooks, exercises & courses'],
      principleZh: '这里的内容要从“玛琳知道什么”转化成“别人怎样学会并用起来”。',
      principleEn: 'Shift from “what Malin knows” to “how anyone else can learn and apply it.”'
    },
    {
      code: '05',
      folder: '05_AI传输包',
      tabZh: 'AI 传输包',
      tabEn: 'AI Transfer',
      statusZh: '初始设定已建',
      statusEn: 'Initial Brief Ready',
      titleZh: 'AI 传输包',
      titleEn: 'AI Transfer Package',
      descZh: '面向 AI 的结构化知识库，包括角色设定、问诊提示词、原则卡片、案例摘要、评审标准及禁止胡说的边界说明。',
      descEn: 'Structured knowledge designed for AI systems: role briefs, consultation prompts, principle cards, case summaries, review rubrics, and anti-hallucination boundaries.',
      contentsZh: ['玛琳设计助手_初始设定.md', '未来：问诊提示词与结构化知识卡片'],
      contentsEn: ['玛琳设计助手_初始设定.md (Initial Brief)', 'Future: prompts & structured knowledge cards'],
      principleZh: '目标不是模仿口吻，而是让 AI 更会问问题、更谨慎判断、更能理解真实生活。',
      principleEn: 'Not to imitate tone, but to help AI ask better questions, judge cautiously, and respect real life.'
    },
    {
      code: '06',
      folder: '06_运营与产品化',
      tabZh: '运营与产品化',
      tabEn: 'Product',
      statusZh: '规划中 · 第 5 阶段',
      statusEn: 'Planned · Stage 05',
      titleZh: '运营与产品化',
      titleEn: 'Operations & Productization',
      descZh: '思考这套知识如何走向真实用户：受众痛点、免费与付费边界、品牌表达、发布节奏与合适的产品实验形态。',
      descEn: 'Explores how the knowledge reaches real users: audience pain points, free vs. paid boundaries, voice, publishing cadence, and product experiments.',
      contentsZh: ['目录说明 README.md', '未来：发布节奏与产品形态实验'],
      contentsEn: ['Directory README.md', 'Future: publishing cadence & product experiments'],
      principleZh: '产品化不是把经验变廉价，而是让经验找到更稳定的传递方式。',
      principleEn: 'Productizing isn’t cheapening expertise—it’s finding a more durable way to pass it on.'
    },
    {
      code: '99',
      folder: '99_模板',
      tabZh: '模板',
      tabEn: 'Templates',
      statusZh: '已就绪 · 可直接复用',
      statusEn: 'Ready · Reusable',
      titleZh: '模板',
      titleEn: 'Reusable Templates',
      descZh: '统一记录、溯源、脱敏状态与复核流程的四类轻量 Markdown 模板，让后续每一次访谈和知识提炼都有一致落点。',
      descEn: 'Four lightweight Markdown templates covering traceability, anonymization status, and review state so every interview and distilled card stays consistent.',
      contentsZh: ['经验采集模板.md', '案例复盘模板.md', '方法论卡片模板.md', 'AI知识卡片模板.md'],
      contentsEn: ['经验采集模板.md (Experience Note)', '案例复盘模板.md (Case Review)', '方法论卡片模板.md (Method Card)', 'AI知识卡片模板.md (AI Card)'],
      principleZh: '保持轻量易用——记录不费劲、找得到、能回溯、不泄密。',
      principleEn: 'Keep it lightweight: effortless to capture, easy to search, traceable, and privacy-safe.'
    }
  ];

  const domains = [
    ['01', '需求理解', 'Client Needs'],
    ['02', '户型诊断', 'Floor Plan Review'],
    ['03', '动线规划', 'Circulation Flow'],
    ['04', '收纳系统', 'Storage Systems'],
    ['05', '灯光设计', 'Lighting Design'],
    ['06', '色彩与材质', 'Color & Materials'],
    ['07', '软装搭配', 'Furnishings'],
    ['08', '预算分配', 'Budget Trade-offs'],
    ['09', '施工落地', 'Build Execution'],
    ['10', '客户沟通', 'Client Alignment'],
    ['11', '设计审美', 'Aesthetic Sense'],
    ['12', '空间评审', 'Design Critique']
  ];

  let currentLang = 'zh';
  let activeLayerCode = '00';

  const els = {
    html: document.documentElement,
    metaDesc: document.querySelector('meta[name="description"]'),
    langZhBtn: document.getElementById('lang-zh'),
    langEnBtn: document.getElementById('lang-en'),
    heroImg: document.getElementById('hero-img'),
    studioImg: document.getElementById('studio-img'),
    mobileMenuBtn: document.getElementById('mobile-menu-btn'),
    mobileDrawer: document.getElementById('mobile-drawer'),
    layerTabs: Array.from(document.querySelectorAll('.layer-tab')),
    layerPanel: document.getElementById('layer-panel'),
    layerFolder: document.getElementById('layer-folder'),
    layerStatus: document.getElementById('layer-status'),
    layerTitle: document.getElementById('layer-title'),
    layerDesc: document.getElementById('layer-desc'),
    layerContents: document.getElementById('layer-contents'),
    layerPrinciple: document.getElementById('layer-principle'),
    layerLink: document.getElementById('layer-link'),
    domainsGrid: document.getElementById('domains-grid'),
    roadmapItems: Array.from(document.querySelectorAll('.roadmap-item'))
  };

  function detectInitialLanguage() {
    const params = new URLSearchParams(window.location.search);
    const paramLang = params.get('lang');
    if (paramLang === 'zh' || paramLang === 'en') return paramLang;

    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'zh' || saved === 'en') return saved;
    } catch (_) {
      // Ignore storage access restrictions
    }

    const browserLang = (navigator.language || 'zh').toLowerCase();
    return browserLang.startsWith('zh') ? 'zh' : 'en';
  }

  function renderDomains() {
    if (!els.domainsGrid) return;
    els.domainsGrid.innerHTML = domains
      .map(([num, zh, en]) => {
        const primary = currentLang === 'zh' ? zh : en;
        const secondary = currentLang === 'zh' ? en : zh;
        return `<div class="domain-cell"><span class="domain-num">${num}</span><span class="domain-name">${primary}</span><span class="domain-sub">${secondary}</span></div>`;
      })
      .join('');
  }

  function renderLayerPanel(code, animate = false) {
    const item = layerData.find((l) => l.code === code) || layerData[0];
    activeLayerCode = item.code;

    els.layerTabs.forEach((tab) => {
      const selected = tab.dataset.layer === item.code;
      tab.setAttribute('aria-selected', selected ? 'true' : 'false');
      tab.setAttribute('tabindex', selected ? '0' : '-1');
      if (selected && els.layerPanel) {
        els.layerPanel.setAttribute('aria-labelledby', tab.id);
      }
      const nameSpan = tab.querySelector('.layer-tab-name');
      const data = layerData.find((l) => l.code === tab.dataset.layer);
      if (nameSpan && data) {
        nameSpan.textContent = currentLang === 'zh' ? data.tabZh : data.tabEn;
      }
    });

    const updateContent = () => {
      els.layerFolder.textContent = `${item.folder}/`;
      els.layerStatus.textContent = currentLang === 'zh' ? item.statusZh : item.statusEn;
      els.layerTitle.textContent = currentLang === 'zh' ? item.titleZh : item.titleEn;
      els.layerDesc.textContent = currentLang === 'zh' ? item.descZh : item.descEn;
      els.layerPrinciple.textContent = currentLang === 'zh' ? item.principleZh : item.principleEn;

      const list = currentLang === 'zh' ? item.contentsZh : item.contentsEn;
      els.layerContents.innerHTML = list.map((text) => `<li>${text}</li>`).join('');
      els.layerLink.href = `${REPO_BASE}${encodeURIComponent(item.folder)}`;
    };

    if (animate && els.layerPanel) {
      els.layerPanel.classList.add('is-switching');
      window.setTimeout(() => {
        updateContent();
        els.layerPanel.classList.remove('is-switching');
      }, 110);
    } else {
      updateContent();
    }
  }

  function applyLanguage(lang, syncUrl = false) {
    currentLang = lang === 'en' ? 'en' : 'zh';
    const dict = i18n[currentLang];

    els.html.setAttribute('lang', currentLang === 'zh' ? 'zh-CN' : 'en');
    document.title = dict.pageTitle;
    if (els.metaDesc) els.metaDesc.setAttribute('content', dict.metaDesc);

    document.querySelectorAll('[data-i18n]').forEach((node) => {
      const key = node.dataset.i18n;
      if (dict[key] !== undefined) node.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((node) => {
      const key = node.dataset.i18nAria;
      if (dict[key] !== undefined) node.setAttribute('aria-label', dict[key]);
    });

    if (els.heroImg) els.heroImg.alt = dict.heroImgAlt;
    if (els.studioImg) els.studioImg.alt = dict.studioImgAlt;

    const isOpen = els.mobileDrawer && els.mobileDrawer.classList.contains('is-open');
    if (els.mobileMenuBtn) {
      els.mobileMenuBtn.setAttribute('aria-label', isOpen ? dict.menuCloseAria : dict.menuOpenAria);
    }

    els.langZhBtn.setAttribute('aria-pressed', currentLang === 'zh' ? 'true' : 'false');
    els.langEnBtn.setAttribute('aria-pressed', currentLang === 'en' ? 'true' : 'false');

    renderDomains();
    renderLayerPanel(activeLayerCode, false);

    try {
      window.localStorage.setItem(STORAGE_KEY, currentLang);
    } catch (_) {
      // Ignore storage access restrictions
    }

    if (syncUrl) {
      const url = new URL(window.location.href);
      url.searchParams.set('lang', currentLang);
      window.history.replaceState({}, '', url.toString());
    }
  }

  function setDrawerOpen(open) {
    if (!els.mobileDrawer || !els.mobileMenuBtn) return;
    els.mobileDrawer.classList.toggle('is-open', open);
    els.mobileDrawer.setAttribute('aria-hidden', open ? 'false' : 'true');
    els.mobileMenuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    els.mobileMenuBtn.setAttribute(
      'aria-label',
      open ? i18n[currentLang].menuCloseAria : i18n[currentLang].menuOpenAria
    );
  }

  function setupInteractions() {
    els.langZhBtn.addEventListener('click', () => applyLanguage('zh', true));
    els.langEnBtn.addEventListener('click', () => applyLanguage('en', true));

    if (els.mobileMenuBtn && els.mobileDrawer) {
      els.mobileMenuBtn.addEventListener('click', () => {
        const isOpen = els.mobileDrawer.classList.contains('is-open');
        setDrawerOpen(!isOpen);
      });

      els.mobileDrawer.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => setDrawerOpen(false));
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && els.mobileDrawer.classList.contains('is-open')) {
          setDrawerOpen(false);
          els.mobileMenuBtn.focus();
        }
      });
    }

    // Knowledge layer tabs (click + arrow key navigation)
    els.layerTabs.forEach((tab, index) => {
      tab.addEventListener('click', () => {
        if (tab.dataset.layer !== activeLayerCode) {
          renderLayerPanel(tab.dataset.layer, true);
        }
      });

      tab.addEventListener('keydown', (e) => {
        let nextIndex = null;
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
          nextIndex = (index + 1) % els.layerTabs.length;
        } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
          nextIndex = (index - 1 + els.layerTabs.length) % els.layerTabs.length;
        } else if (e.key === 'Home') {
          nextIndex = 0;
        } else if (e.key === 'End') {
          nextIndex = els.layerTabs.length - 1;
        }

        if (nextIndex !== null) {
          e.preventDefault();
          const nextTab = els.layerTabs[nextIndex];
          nextTab.focus();
          renderLayerPanel(nextTab.dataset.layer, true);
        }
      });
    });

    // Six-stage roadmap accordion
    els.roadmapItems.forEach((item) => {
      const btn = item.querySelector('.roadmap-trigger');
      if (!btn) return;
      btn.addEventListener('click', () => {
        const alreadyActive = item.classList.contains('is-active');
        els.roadmapItems.forEach((other) => {
          const otherBtn = other.querySelector('.roadmap-trigger');
          const shouldExpand = other === item && !alreadyActive;
          other.classList.toggle('is-active', shouldExpand);
          if (otherBtn) otherBtn.setAttribute('aria-expanded', shouldExpand ? 'true' : 'false');
        });
      });
    });
  }

  function setupScrollReveal() {
    const targets = Array.from(document.querySelectorAll('.reveal'));
    if (!targets.length) return;

    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -32px 0px' }
    );

    targets.forEach((el) => observer.observe(el));
  }

  applyLanguage(detectInitialLanguage(), false);
  setupInteractions();
  setupScrollReveal();
})();
