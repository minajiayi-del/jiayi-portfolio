// 网站文字只用简历和本人自我介绍原文。图片放在 assets/，每个工作流步骤的 images 填写图片路径即可。
window.PORTFOLIO = {
  "email": "2927411485@qq.com",
  "about": {
    "photo": "assets/portrait.webp",
    "hello": "你好，<br>我是王嘉怡！",
    "role": "求职方向：AI产品实习生 / AI产品运营",
    "paragraphs": [
      "清华大学深圳国际研究生院 · 未来人居学院"
    ]
  },
  "education": [
    {
      "years": "2026.08 — 2028.06",
      "school": "清华大学｜深圳国际研究生院",
      "tag": "未来人居学院",
      "text": "全英文项目 · 班长 · 清华大学学生创新领袖训练营优秀营员"
    },
    {
      "years": "2022.09 — 2026.06",
      "school": "四川大学",
      "tag": "设计学",
      "text": "艺术学院&灾后重建与管理学院创新班 · 必修均分：89.09/100 · 必修绩点：3.78/4.0 · 综合排名：2/41 · 英语：已通过六级"
    },
    {
      "years": "",
      "school": "荣誉奖项",
      "tag": "",
      "text": "国家奖学金；省优秀毕业生；四川大学综合二等奖学金；四川大学综合三等奖学金；连续两年四川大学优秀学生；四川大学优秀毕业生；全国大学生百强暑期社会实践活动TOP10核心成员；清华大学学生创新领袖训练营优秀营员"
    }
  ],
  "groups": [
    {
      "id": "ai",
      "name": "AI产品项目经历"
    },
    {
      "id": "growth",
      "name": "AI产品运营与增长"
    },
    {
      "id": "research",
      "name": "用户研究与数据分析"
    }
  ],
  "projects": [
    {
      "id": "kanshan",
      "group": "ai",
      "year": "2026.11-2026.12",
      "tags": [
        "项目队长"
      ],
      "title": "相见·看山自习室",
      "intro": "AI学习陪伴与知识探索产品",
      "workflow": [
        {
          "name": "产品定位",
          "text": "独自学习的人在知乎查资料，容易被信息流带偏，收藏的高赞回答也很少用到学习里。产品定位为“让知识检索留在书桌边，让高赞回答变成桌边行动”，围绕专注、检索、整理三个环节设计学习流程。",
          "images": [
            "assets/kanshan/site.webp",
            "assets/kanshan/f-desk.webp",
            "assets/kanshan/f-pano.webp"
          ]
        },
        {
          "name": "功能规划与优先级",
          "text": "结合比赛周期和技术条件分三档推进：P0为专注计时、目标任务、知乎直答、知识手账；P1为破冰冰原、知识导图、AI陪伴；P2为社交房间、学习搭子、讨论桌，先用本地交互样例验证。完成9个模块的PRD和验收标准，并把需求写作方法整理成团队共用的Skill模板。",
          "images": [
            "assets/kanshan/f-focus.webp",
            "assets/kanshan/f-answer.webp",
            "assets/kanshan/f-notes.webp",
            "assets/kanshan/f-ice.webp",
            "assets/kanshan/f-map.webp",
            "assets/kanshan/f-companion.webp",
            "assets/kanshan/f-social.webp",
            "assets/kanshan/f-chat.webp",
            "assets/kanshan/f-discuss.webp"
          ]
        },
        {
          "name": "新手引导",
          "text": "设计覆盖8个模块的分步引导：普通模块框出入口并简短说明，破冰冰原和AI陪伴让用户实际操作一遍，最后以学习战报收尾。引导使用独立的示例存档，新用户无需配置即可体验完整流程，个人数据不受影响。",
          "images": [
            "assets/kanshan/f-g01.webp",
            "assets/kanshan/f-g02.webp",
            "assets/kanshan/f-g04.webp",
            "assets/kanshan/f-g05.webp",
            "assets/kanshan/f-g07.webp",
            "assets/kanshan/f-g09.webp",
            "assets/kanshan/f-g10.webp",
            "assets/kanshan/f-g13.webp"
          ]
        },
        {
          "name": "AI协作与交付",
          "text": "用豆包、Seedance制作插画和演示视频，Claude搭建产品框架，Claude和Antigravity打磨需求与交互，Codex接入MediaPipe本机视觉识别、千问语音转写和GLM讨论纪要。带领4人团队完成官网和自习室两端上线，在1000余个参赛项目中热度排名前10。",
          "images": [
            "assets/kanshan/f-day.webp",
            "assets/kanshan/f-outfit.webp"
          ]
        }
      ],
      "links": [
        {
          "label": "产品官网",
          "href": "https://kanshanstudy.asia/"
        },
        {
          "label": "GitHub",
          "href": "https://github.com/chiwei021230-sys/kanshan-study-room-hackathon"
        },
        {
          "label": "产品说明计划书",
          "href": "assets/docs/kanshan-plan.pdf"
        }
      ]
    },
    {
      "id": "homework",
      "group": "ai",
      "year": "2026.09-2026.11",
      "tags": [
        "游戏产品设计",
        "独立开发"
      ],
      "title": "《妈，我在写作业！》",
      "intro": "AI原生3D叙事游戏",
      "workflow": [
        {
          "name": "玩法与评分",
          "text": "以“趁妈妈出门偷看电视”为题材，设计3分钟一局的玩法：在妈妈回家前看完动画大结局、写完作业、不留破绽。电视节目按时间线串起8幕事件，妈妈的视线会被家具遮挡，线索分为画面线索和声音线索；设计17项任务，满分100分，按步骤、耗时和风险确定分值。",
          "images": [
            "assets/game/cover.webp",
            "assets/game/tv.webp",
            "assets/game/return.webp"
          ]
        },
        {
          "name": "新手引导",
          "text": "玩家按标题页、操作说明、3D前情提要、目标卡四步进入游戏；首次遇到关键操作时给出提示，侦探笔记自动记录已发现的线索和已排除的嫌疑人，减轻玩家同时处理多件事的负担。",
          "images": [
            "assets/game/opening.webp"
          ]
        },
        {
          "name": "结局与分享",
          "text": "妈妈回家后的盘问根据玩家本局的实际行为出题，覆盖12种破绽；按总分给出5档结局，并提供大结局回顾，方便玩家补看错过的线索；根据行为数据生成16种偷感人格卡，可保存分享图或复制分享文案。",
          "images": [
            "assets/game/question.webp",
            "assets/game/card.webp"
          ]
        },
        {
          "name": "AI编程",
          "text": "基于腾讯Craft平台和Claude Code，不使用外部素材，用代码生成全部3D场景、角色、音效和剧情；先写设计文档作为开发依据，再用浏览器自动化脚本跑通4条典型路线完成验收。",
          "images": [
            "assets/game/return.webp"
          ]
        }
      ],
      "links": [
        {
          "label": "在线试玩",
          "href": "play/homework/index.html"
        }
      ]
    },
    {
      "id": "qinglan",
      "group": "growth",
      "year": "2026.02-2026.12",
      "tags": [
        "产品运营与增长转化"
      ],
      "title": "AI工具型产品文档与用户接入流程设计",
      "intro": "",
      "workflow": [
        {
          "name": "产品理解",
          "text": "参与梳理大模型API服务从模型聚合、统一接口、工具接入到交付用户的产品逻辑，明确目标用户是在AI编程、Agent自动化、长文档处理等场景中使用API的工具型用户。",
          "images": [
            "assets/api/home.webp",
            "assets/api/start.webp"
          ]
        },
        {
          "name": "用户教育",
          "text": "把API Key、Base URL、Token、并发、模型选择等技术概念，整理成注册、兑换、创建Key、配置工具、开始使用五个新手步骤，编写教程、FAQ和标准回复，让不懂技术的用户也能完成配置。",
          "images": [
            "assets/api/connect.webp",
            "assets/api/help.webp"
          ]
        },
        {
          "name": "运营结果",
          "text": "2个月累计成交3000余元，单日峰值约200元，付费用户60余人次；负责社群答疑和售后，归纳账号注册、额度兑换、模型选择、并发配置、工具接入等常见问题，反馈给技术和运营同事改进交付流程。",
          "images": [
            "assets/api/issues.webp",
            "assets/api/growth.webp"
          ],
          "note": "后台看板为站点演示数据。"
        }
      ],
      "links": [
        {
          "label": "在线体验",
          "href": "play/qinglan/index.html"
        },
        {
          "label": "产品手册",
          "href": "play/qinglan/docs/01-青岚产品手册.html"
        },
        {
          "label": "接入教程与 FAQ",
          "href": "play/qinglan/docs/02-接入教程-FAQ-标准回复.html"
        }
      ]
    },
    {
      "id": "rural",
      "group": "growth",
      "year": "2026.01-2026.02",
      "tags": [
        "核心运营与品牌统筹"
      ],
      "title": "清华大学乡村振兴工作站",
      "intro": "为帮助当地品牌宣传和农产品销售，参与搭建内容宣传、直播销售、线下研学三部分组成的运营体系。",
      "workflow": [
        {
          "name": "内容运营",
          "text": "在微信、抖音、快手发布内容，统筹4支专题视频和10篇推文，全网浏览量超过1万。",
          "images": [
            "assets/rural/s44.webp",
            "assets/rural/s45.webp",
            "assets/rural/s46.webp",
            "assets/rural/s47.webp",
            "assets/rural/s48.webp",
            "assets/rural/s49.webp",
            "assets/rural/s50.webp"
          ]
        },
        {
          "name": "直播销售",
          "text": "参与助农直播的策划和选品，单场销售额4318元，累计观看7126人次，点赞超过4.2万。",
          "images": [
            "assets/rural/s22.webp",
            "assets/rural/s27.webp"
          ]
        },
        {
          "name": "活动落地",
          "text": "联系3家当地企业和1个工作站，交付品牌IP、包装系统等42项设计成果；策划3场研学活动，覆盖120人次。",
          "images": [
            "assets/rural/s29.webp",
            "assets/rural/s34.webp",
            "assets/rural/s37.webp",
            "assets/rural/s38.webp",
            "assets/rural/s40.webp",
            "assets/rural/s41.webp",
            "assets/rural/s42.webp",
            "assets/rural/s8.webp"
          ]
        }
      ]
    },
    {
      "id": "walkseg",
      "group": "research",
      "year": "2025.12-2026.03",
      "tags": [
        "多模态AI产品研究与效果评估"
      ],
      "title": "WalkSeg-R",
      "intro": "建筑街景AI诊断工具研究",
      "workflow": [
        {
          "name": "项目背景",
          "text": "街景步行体验评估依赖人工巡查，问题位置不直观，结果也难以复用。项目尝试把它做成AI工具：输入街景图片，由AI识别问题、标注区域，并给出解释和优化建议。",
          "images": [
            "assets/walkseg2/p1.webp",
            "assets/walkseg2/p2.webp"
          ]
        },
        {
          "name": "技术理解",
          "text": "参与WalkSeg-R技术框架研究，梳理视觉语言模型（VLM）与图像分割模型的配合方式；协助建立步道遮挡、路径断裂、绿荫不足、铺装破损、设施缺失等问题的识别任务。",
          "images": [
            "assets/walkseg2/p3.webp",
            "assets/walkseg2/p4.webp",
            "assets/walkseg2/p5.webp"
          ]
        },
        {
          "name": "效果评估",
          "text": "基于4800余张街景图片的数据集，选取20个样本、邀请20名评估者按5分制打分，从识别准确性、解释清晰度、空间一致性和理解成本四个方面整理结果；把模型输出整理成设计师能直接使用的诊断结果，包括问题位置、类型、原因和优化建议。",
          "images": [
            "assets/walkseg2/p6.webp"
          ]
        }
      ]
    },
    {
      "id": "safety",
      "group": "research",
      "year": "2023.11-2025.03",
      "tags": [
        "Land SSCI二区、JCR二区",
        "第一作者"
      ],
      "title": "AI辅助乡村景观安全感评估研究",
      "intro": "",
      "workflow": [
        {
          "name": "研究问题",
          "text": "研究乡村旅游中游客的不安全感如何产生、如何识别，以及如何转化为空间改进方案，建立面部情绪识别与主观评价相结合的体验评估模型。",
          "images": [
            "assets/safety/study.webp"
          ]
        },
        {
          "name": "数据与分析",
          "text": "采集1200余条面部情绪数据和500余份问卷，用Python、SPSS完成数据清洗、非参数检验和回归分析；主导4组对比实验和3轮回归分析，找出影响安全感的4个主要因素。",
          "images": [
            "assets/safety2/method.webp",
            "assets/safety2/fer.webp",
            "assets/safety2/boxplots.webp"
          ]
        },
        {
          "name": "研究成果",
          "text": "行为预测准确率提升20%；将结论整理成场景与视觉改进指南；用自动动态捕捉替代部分人工分析，数据采集与分析周期从2周缩短到5天，缩短60%。",
          "images": [
            "assets/safety2/results.webp"
          ]
        }
      ]
    }
  ],
  "skills": [
    {
      "title": "AI工具",
      "items": [
        "Claude Code",
        "Codex",
        "Antigravity",
        "Stable Diffusion",
        "豆包",
        "扣子",
        "即梦",
        "剪映",
        "Seedance",
        "image2",
        "WorkBuddy",
        "能编写Skill和提示词，搭建AI协作开发流程"
      ]
    },
    {
      "title": "产品与运营",
      "items": [
        "PRD撰写",
        "需求优先级排序",
        "新手引导设计",
        "社群运营",
        "活动运营",
        "转化分析",
        "用户反馈整理"
      ]
    },
    {
      "title": "数据与研究",
      "items": [
        "SPSS",
        "Excel",
        "Python数据处理",
        "问卷分析",
        "非参数检验",
        "回归分析",
        "用户访谈"
      ]
    },
    {
      "title": "设计与表达",
      "items": [
        "Photoshop",
        "Figma",
        "Rhino",
        "InDesign",
        "D5",
        "视觉叙事",
        "内容层级",
        "3D可视化与图文表达"
      ]
    }
  ],
  "awards": [
    "国家级金奖｜中国人居环境设计学年奖",
    "国家级一等奖｜米兰设计周中国高校设计学科师生优秀作品展",
    "国家级二等奖｜2024年全国大学生物联网设计竞赛（华为杯）"
  ]
};
