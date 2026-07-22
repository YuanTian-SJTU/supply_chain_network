window.DecisionData = {
  "meta": {
    "title": "基建钢铁供应链决策网",
    "scope": "基建行业 × 钢材品类 × 销售型供应链企业",
    "appVersion": "4.1.0",
    "projectVersion": "v001",
    "projectId": "P-586d5a5c",
    "updated": "2026-07-21",
    "counters": {
      "node": 63,
      "relation": 75,
      "choice": 1
    },
    "version": "4.1.0"
  },
  "stages": [
    {
      "id": "S1",
      "order": 1,
      "name": "年度经营准备",
      "short": "年度准备",
      "description": "确定区域、客户、品类、供应资源、资金和风险的年度经营边界。"
    },
    {
      "id": "S2",
      "order": 2,
      "name": "客户年度入库",
      "short": "年度入库",
      "description": "判断是否进入客户供应商体系，并确定资格、承诺和准入条件。"
    },
    {
      "id": "S3",
      "order": 3,
      "name": "项目机会获取",
      "short": "机会获取",
      "description": "发现、识别并分类客户集团二三级单位发出的项目或区域机会。"
    },
    {
      "id": "S4",
      "order": 4,
      "name": "项目评估",
      "short": "项目评估",
      "description": "从客户、供应、价格、资金和风险维度判断是否值得参与。"
    },
    {
      "id": "S5",
      "order": 5,
      "name": "投标准备与报价",
      "short": "投标报价",
      "description": "形成供应方案、投标策略、报价和商务偏离方案。"
    },
    {
      "id": "S6",
      "order": 6,
      "name": "中标与合同",
      "short": "中标合同",
      "description": "评估中标结果，确认销售合同、采购联动和价格敞口。"
    },
    {
      "id": "S7",
      "order": 7,
      "name": "采购与履约",
      "short": "采购履约",
      "description": "选择供应商、确定采购时点并组织供应商直发客户。"
    },
    {
      "id": "S8",
      "order": 8,
      "name": "结算与回款",
      "short": "结算回款",
      "description": "完成计量、开票、付款、回款、融资与异常结算处置。"
    },
    {
      "id": "S9",
      "order": 9,
      "name": "复盘与续约",
      "short": "复盘续约",
      "description": "复盘项目结果，更新客户、供应商、报价和风险规则。"
    }
  ],
  "scenes": [
    {
      "id": "C1",
      "order": 1,
      "name": "经营规划",
      "short": "规划",
      "description": "决定做什么区域、客户、项目和资源组合。"
    },
    {
      "id": "C2",
      "order": 2,
      "name": "客户与商机",
      "short": "客户商机",
      "description": "识别客户价值、准入机会和项目真实性。"
    },
    {
      "id": "C3",
      "order": 3,
      "name": "项目与投标",
      "short": "项目投标",
      "description": "决定是否参投、如何参投以及何时退出。"
    },
    {
      "id": "C4",
      "order": 4,
      "name": "定价与利润",
      "short": "定价利润",
      "description": "测算成本、利润和价格风险并形成报价。"
    },
    {
      "id": "C5",
      "order": 5,
      "name": "供应与采购",
      "short": "供应采购",
      "description": "规划供应资源，选择供应商和采购时点。"
    },
    {
      "id": "C6",
      "order": 6,
      "name": "合同与履约",
      "short": "合同履约",
      "description": "确定交易条件、交付方案、验收和变更机制。"
    },
    {
      "id": "C7",
      "order": 7,
      "name": "资金与结算",
      "short": "资金结算",
      "description": "决定账期、资金投入、付款、回款和融资安排。"
    },
    {
      "id": "C8",
      "order": 8,
      "name": "风险与异常",
      "short": "风险异常",
      "description": "识别并处置价格、供应、履约、信用和合同异常。"
    }
  ],
  "nodes": [
    {
      "id": "N001",
      "name": "选择重点经营区域",
      "type": "periodic",
      "status": "active",
      "metadata": {},
      "location": {
        "stageId": "S1",
        "sceneId": "C1"
      },
      "created_at": "2026-07-21T00:00:00.000Z",
      "updated_at": "2026-07-21T00:00:00.000Z",
      "summary": "确定年度重点覆盖的基建区域及资源投入顺序。",
      "tags": [
        "年度经营边界"
      ],
      "granularityTags": [
        "L0通用模式",
        "L1行业模板",
        "L2参数槽位"
      ],
      "dataVersions": [
        "最小可行版",
        "完整数据版"
      ],
      "objective": "实现经营资源与市场机会的匹配。",
      "trigger": "进入“年度经营准备”阶段，且出现与“选择重点经营区域”相关的业务事件。",
      "inputs": [
        "区域基建投资计划",
        "历史项目机会",
        "客户分布",
        "供应资源覆盖",
        "物流半径"
      ],
      "options": [
        "重点进入",
        "保持覆盖",
        "观察储备",
        "退出收缩"
      ],
      "rules": "以年度目标、资源约束和风险边界为基础进行组合比较。",
      "constraints": "资金、组织能力、供应覆盖和风险偏好。",
      "output": "年度区域组合与投入优先级",
      "exceptions": "关键信息不足或约束冲突时，进入补充信息、调整方案或停止决策分支。",
      "next": [
        "进入关系网中的后续决策",
        "将决策结果写入项目决策档案"
      ],
      "l2Slots": [
        "企业目标值",
        "区域参数",
        "客户参数",
        "风险阈值"
      ],
      "capabilities": [
        "情报检索",
        "组合评分",
        "资源优化"
      ],
      "industry": "基建",
      "category": "钢材",
      "enterpriseMode": "销售型供应链企业（无库存、以销定采、供应商直发）",
      "dataMechanism": {
        "requiredData": [],
        "minimumDataset": [],
        "producer": [],
        "holder": [],
        "acquisition": [],
        "sensitivity": "待评估",
        "providerBenefit": "",
        "privacy": "",
        "updateFrequency": "待确定",
        "verification": "",
        "fallback": ""
      },
      "opportunityScore": {
        "decisionValue": 0,
        "willingness": 0,
        "availability": 0,
        "verifiability": 0,
        "aiPotential": 0,
        "notes": ""
      }
    },
    {
      "id": "N002",
      "name": "选择目标客户群与客户层级",
      "type": "periodic",
      "status": "active",
      "metadata": {},
      "location": {
        "stageId": "S1",
        "sceneId": "C2"
      },
      "created_at": "2026-07-21T00:00:00.000Z",
      "updated_at": "2026-07-21T00:00:00.000Z",
      "summary": "确定优先经营的央企、国企集团及其二三级单位。",
      "tags": [
        "年度经营边界"
      ],
      "granularityTags": [
        "L1行业模板",
        "L2参数槽位"
      ],
      "dataVersions": [
        "最小可行版",
        "完整数据版"
      ],
      "objective": "优先获取真实、可转化且长期价值较高的客户机会。",
      "trigger": "进入“年度经营准备”阶段，且出现与“选择目标客户群与客户层级”相关的业务事件。",
      "inputs": [
        "客户项目规模",
        "采购模式",
        "付款表现",
        "区域布局",
        "合作基础"
      ],
      "options": [
        "核心客户",
        "重点培育",
        "机会跟踪",
        "暂不投入"
      ],
      "rules": "综合客户价值、机会质量、合作成本和回款风险进行分层。",
      "constraints": "客户信息完整度、准入规则和关系资源。",
      "output": "目标客户分层清单",
      "exceptions": "关键信息不足或约束冲突时，进入补充信息、调整方案或停止决策分支。",
      "next": [
        "进入关系网中的后续决策",
        "将决策结果写入项目决策档案"
      ],
      "l2Slots": [
        "企业目标值",
        "区域参数",
        "客户参数",
        "风险阈值"
      ],
      "capabilities": [
        "客户画像",
        "价值评分"
      ],
      "industry": "基建",
      "category": "钢材",
      "enterpriseMode": "销售型供应链企业（无库存、以销定采、供应商直发）",
      "dataMechanism": {
        "requiredData": [],
        "minimumDataset": [],
        "producer": [],
        "holder": [],
        "acquisition": [],
        "sensitivity": "待评估",
        "providerBenefit": "",
        "privacy": "",
        "updateFrequency": "待确定",
        "verification": "",
        "fallback": ""
      },
      "opportunityScore": {
        "decisionValue": 0,
        "willingness": 0,
        "availability": 0,
        "verifiability": 0,
        "aiPotential": 0,
        "notes": ""
      }
    },
    {
      "id": "N003",
      "name": "确定年度项目组合原则",
      "type": "periodic",
      "status": "active",
      "metadata": {},
      "location": {
        "stageId": "S1",
        "sceneId": "C3"
      },
      "created_at": "2026-07-21T00:00:00.000Z",
      "updated_at": "2026-07-21T00:00:00.000Z",
      "summary": "确定项目规模、周期、账期和风险的组合边界。",
      "tags": [
        "年度经营边界"
      ],
      "granularityTags": [
        "L0通用模式",
        "L1行业模板",
        "L2参数槽位"
      ],
      "dataVersions": [
        "最小可行版",
        "完整数据版"
      ],
      "objective": "提高有效参投率并控制无效投入和低质量中标。",
      "trigger": "进入“年度经营准备”阶段，且出现与“确定年度项目组合原则”相关的业务事件。",
      "inputs": [
        "资金规模",
        "经营目标",
        "风险偏好",
        "区域项目结构"
      ],
      "options": [
        "规模优先",
        "利润优先",
        "现金流优先",
        "均衡组合"
      ],
      "rules": "综合项目价值、供货能力、利润、资金和风险进行门控判断。",
      "constraints": "截止时间、资质、客户规则和资源可用性。",
      "output": "项目筛选原则和组合上限",
      "exceptions": "关键信息不足或约束冲突时，进入补充信息、调整方案或停止决策分支。",
      "next": [
        "进入关系网中的后续决策",
        "将决策结果写入项目决策档案"
      ],
      "l2Slots": [
        "企业目标值",
        "区域参数",
        "客户参数",
        "风险阈值"
      ],
      "capabilities": [
        "组合优化",
        "情景模拟"
      ],
      "industry": "基建",
      "category": "钢材",
      "enterpriseMode": "销售型供应链企业（无库存、以销定采、供应商直发）",
      "dataMechanism": {
        "requiredData": [],
        "minimumDataset": [],
        "producer": [],
        "holder": [],
        "acquisition": [],
        "sensitivity": "待评估",
        "providerBenefit": "",
        "privacy": "",
        "updateFrequency": "待确定",
        "verification": "",
        "fallback": ""
      },
      "opportunityScore": {
        "decisionValue": 0,
        "willingness": 0,
        "availability": 0,
        "verifiability": 0,
        "aiPotential": 0,
        "notes": ""
      }
    },
    {
      "id": "N004",
      "name": "制定利润底线与报价原则",
      "type": "periodic",
      "status": "active",
      "metadata": {},
      "location": {
        "stageId": "S1",
        "sceneId": "C4"
      },
      "created_at": "2026-07-21T00:00:00.000Z",
      "updated_at": "2026-07-21T00:00:00.000Z",
      "summary": "建立不同客户、项目和账期条件下的利润底线。",
      "tags": [
        "年度经营边界"
      ],
      "granularityTags": [
        "L0通用模式",
        "L1行业模板",
        "L2参数槽位"
      ],
      "dataVersions": [
        "最小可行版",
        "完整数据版"
      ],
      "objective": "在中标概率、利润目标和下行风险之间取得平衡。",
      "trigger": "进入“年度经营准备”阶段，且出现与“制定利润底线与报价原则”相关的业务事件。",
      "inputs": [
        "资金成本",
        "价格波动",
        "履约成本",
        "目标利润",
        "竞争强度"
      ],
      "options": [
        "统一底线",
        "分层底线",
        "动态底线"
      ],
      "rules": "以全成本为底座，叠加竞争、资金和价格波动情景。",
      "constraints": "市场价格、合同价格机制和利润底线。",
      "output": "年度报价与利润规则",
      "exceptions": "关键信息不足或约束冲突时，进入补充信息、调整方案或停止决策分支。",
      "next": [
        "进入关系网中的后续决策",
        "将决策结果写入项目决策档案"
      ],
      "l2Slots": [
        "企业目标值",
        "区域参数",
        "客户参数",
        "风险阈值"
      ],
      "capabilities": [
        "成本测算",
        "规则配置",
        "情景模拟"
      ],
      "industry": "基建",
      "category": "钢材",
      "enterpriseMode": "销售型供应链企业（无库存、以销定采、供应商直发）",
      "dataMechanism": {
        "requiredData": [],
        "minimumDataset": [],
        "producer": [],
        "holder": [],
        "acquisition": [],
        "sensitivity": "待评估",
        "providerBenefit": "",
        "privacy": "",
        "updateFrequency": "待确定",
        "verification": "",
        "fallback": ""
      },
      "opportunityScore": {
        "decisionValue": 0,
        "willingness": 0,
        "availability": 0,
        "verifiability": 0,
        "aiPotential": 0,
        "notes": ""
      }
    },
    {
      "id": "N005",
      "name": "规划供应资源覆盖",
      "type": "periodic",
      "status": "active",
      "metadata": {},
      "location": {
        "stageId": "S1",
        "sceneId": "C5"
      },
      "created_at": "2026-07-21T00:00:00.000Z",
      "updated_at": "2026-07-21T00:00:00.000Z",
      "summary": "确定钢厂、代理商和区域贸易资源的覆盖结构。",
      "tags": [
        "年度经营边界"
      ],
      "granularityTags": [
        "L0通用模式",
        "L1行业模板",
        "L2参数槽位"
      ],
      "dataVersions": [
        "最小可行版",
        "完整数据版"
      ],
      "objective": "以可接受的成本、交期和风险获得稳定货源。",
      "trigger": "进入“年度经营准备”阶段，且出现与“规划供应资源覆盖”相关的业务事件。",
      "inputs": [
        "区域需求",
        "钢材品类",
        "供应商能力",
        "交付半径",
        "付款条件"
      ],
      "options": [
        "核心资源池",
        "备选资源池",
        "临时寻源"
      ],
      "rules": "从价格、交期、质量、付款和可靠性进行多目标比较。",
      "constraints": "供应可用量、品牌限制、交期和资金条件。",
      "output": "年度供应资源布局",
      "exceptions": "关键信息不足或约束冲突时，进入补充信息、调整方案或停止决策分支。",
      "next": [
        "进入关系网中的后续决策",
        "将决策结果写入项目决策档案"
      ],
      "l2Slots": [
        "企业目标值",
        "区域参数",
        "客户参数",
        "风险阈值"
      ],
      "capabilities": [
        "供应网络分析",
        "组合优化"
      ],
      "industry": "基建",
      "category": "钢材",
      "enterpriseMode": "销售型供应链企业（无库存、以销定采、供应商直发）",
      "dataMechanism": {
        "requiredData": [],
        "minimumDataset": [],
        "producer": [],
        "holder": [],
        "acquisition": [],
        "sensitivity": "待评估",
        "providerBenefit": "",
        "privacy": "",
        "updateFrequency": "待确定",
        "verification": "",
        "fallback": ""
      },
      "opportunityScore": {
        "decisionValue": 0,
        "willingness": 0,
        "availability": 0,
        "verifiability": 0,
        "aiPotential": 0,
        "notes": ""
      }
    },
    {
      "id": "N006",
      "name": "确定标准合同与履约边界",
      "type": "periodic",
      "status": "active",
      "metadata": {},
      "location": {
        "stageId": "S1",
        "sceneId": "C6"
      },
      "created_at": "2026-07-21T00:00:00.000Z",
      "updated_at": "2026-07-21T00:00:00.000Z",
      "summary": "设定价格、交付、验收、变更和违约的标准边界。",
      "tags": [
        "年度经营边界"
      ],
      "granularityTags": [
        "L0通用模式",
        "L1行业模板",
        "L2参数槽位"
      ],
      "dataVersions": [
        "最小可行版",
        "完整数据版"
      ],
      "objective": "确保购销条件可执行、责任可传导、履约可闭环。",
      "trigger": "进入“年度经营准备”阶段，且出现与“确定标准合同与履约边界”相关的业务事件。",
      "inputs": [
        "典型招标条款",
        "履约案例",
        "法务规则",
        "直发模式约束"
      ],
      "options": [
        "标准接受",
        "附条件接受",
        "禁止接受"
      ],
      "rules": "检查上下游条款一致性并评估变更和违约后果。",
      "constraints": "客户模板、法律红线、现场条件和证据要求。",
      "output": "合同红线与履约模板",
      "exceptions": "关键信息不足或约束冲突时，进入补充信息、调整方案或停止决策分支。",
      "next": [
        "进入关系网中的后续决策",
        "将决策结果写入项目决策档案"
      ],
      "l2Slots": [
        "企业目标值",
        "区域参数",
        "客户参数",
        "风险阈值"
      ],
      "capabilities": [
        "条款解析",
        "规则校验"
      ],
      "industry": "基建",
      "category": "钢材",
      "enterpriseMode": "销售型供应链企业（无库存、以销定采、供应商直发）",
      "dataMechanism": {
        "requiredData": [],
        "minimumDataset": [],
        "producer": [],
        "holder": [],
        "acquisition": [],
        "sensitivity": "待评估",
        "providerBenefit": "",
        "privacy": "",
        "updateFrequency": "待确定",
        "verification": "",
        "fallback": ""
      },
      "opportunityScore": {
        "decisionValue": 0,
        "willingness": 0,
        "availability": 0,
        "verifiability": 0,
        "aiPotential": 0,
        "notes": ""
      }
    },
    {
      "id": "N007",
      "name": "确定资金投入与信用原则",
      "type": "periodic",
      "status": "active",
      "metadata": {},
      "location": {
        "stageId": "S1",
        "sceneId": "C7"
      },
      "created_at": "2026-07-21T00:00:00.000Z",
      "updated_at": "2026-07-21T00:00:00.000Z",
      "summary": "确定垫资规模、账期容忍度和客户信用占用原则。",
      "tags": [
        "年度经营边界"
      ],
      "granularityTags": [
        "L0通用模式",
        "L1行业模板",
        "L2参数槽位"
      ],
      "dataVersions": [
        "最小可行版",
        "完整数据版"
      ],
      "objective": "控制账期错配和资金成本，保障项目现金流安全。",
      "trigger": "进入“年度经营准备”阶段，且出现与“确定资金投入与信用原则”相关的业务事件。",
      "inputs": [
        "可用资金",
        "融资能力",
        "客户信用",
        "供应商账期",
        "现金流目标"
      ],
      "options": [
        "额度分配",
        "动态调整",
        "暂停新增"
      ],
      "rules": "按采购、交付、结算和回款节点滚动测算现金流。",
      "constraints": "融资额度、资金成本、客户和供应商账期。",
      "output": "资金与信用配置原则",
      "exceptions": "关键信息不足或约束冲突时，进入补充信息、调整方案或停止决策分支。",
      "next": [
        "进入关系网中的后续决策",
        "将决策结果写入项目决策档案"
      ],
      "l2Slots": [
        "企业目标值",
        "区域参数",
        "客户参数",
        "风险阈值"
      ],
      "capabilities": [
        "现金流预测",
        "额度优化"
      ],
      "industry": "基建",
      "category": "钢材",
      "enterpriseMode": "销售型供应链企业（无库存、以销定采、供应商直发）",
      "dataMechanism": {
        "requiredData": [],
        "minimumDataset": [],
        "producer": [],
        "holder": [],
        "acquisition": [],
        "sensitivity": "待评估",
        "providerBenefit": "",
        "privacy": "",
        "updateFrequency": "待确定",
        "verification": "",
        "fallback": ""
      },
      "opportunityScore": {
        "decisionValue": 0,
        "willingness": 0,
        "availability": 0,
        "verifiability": 0,
        "aiPotential": 0,
        "notes": ""
      }
    },
    {
      "id": "N008",
      "name": "设定风险偏好与止损边界",
      "type": "periodic",
      "status": "active",
      "metadata": {},
      "location": {
        "stageId": "S1",
        "sceneId": "C8"
      },
      "created_at": "2026-07-21T00:00:00.000Z",
      "updated_at": "2026-07-21T00:00:00.000Z",
      "summary": "明确价格、供应、履约、信用和合同风险的容忍边界。",
      "tags": [
        "年度经营边界"
      ],
      "granularityTags": [
        "L0通用模式",
        "L1行业模板",
        "L2参数槽位"
      ],
      "dataVersions": [
        "最小可行版",
        "完整数据版"
      ],
      "objective": "尽早识别重大风险并选择成本最优的缓释或退出方式。",
      "trigger": "进入“年度经营准备”阶段，且出现与“设定风险偏好与止损边界”相关的业务事件。",
      "inputs": [
        "风险事件库",
        "损失案例",
        "经营目标",
        "承受能力"
      ],
      "options": [
        "接受",
        "附条件接受",
        "对冲缓释",
        "拒绝退出"
      ],
      "rules": "比较继续、调整、协商和退出的预期损失。",
      "constraints": "合同责任、止损阈值、替代资源和处置时效。",
      "output": "年度风险边界与止损规则",
      "exceptions": "关键信息不足或约束冲突时，进入补充信息、调整方案或停止决策分支。",
      "next": [
        "进入关系网中的后续决策",
        "将决策结果写入项目决策档案"
      ],
      "l2Slots": [
        "企业目标值",
        "区域参数",
        "客户参数",
        "风险阈值"
      ],
      "capabilities": [
        "风险建模",
        "规则配置"
      ],
      "industry": "基建",
      "category": "钢材",
      "enterpriseMode": "销售型供应链企业（无库存、以销定采、供应商直发）",
      "dataMechanism": {
        "requiredData": [],
        "minimumDataset": [],
        "producer": [],
        "holder": [],
        "acquisition": [],
        "sensitivity": "待评估",
        "providerBenefit": "",
        "privacy": "",
        "updateFrequency": "待确定",
        "verification": "",
        "fallback": ""
      },
      "opportunityScore": {
        "decisionValue": 0,
        "willingness": 0,
        "availability": 0,
        "verifiability": 0,
        "aiPotential": 0,
        "notes": ""
      }
    },
    {
      "id": "N009",
      "name": "判断是否参与客户年度入库",
      "type": "normal",
      "status": "active",
      "metadata": {},
      "location": {
        "stageId": "S2",
        "sceneId": "C2"
      },
      "created_at": "2026-07-21T00:00:00.000Z",
      "updated_at": "2026-07-21T00:00:00.000Z",
      "summary": "判断进入某央企或国企集团供应商库是否值得投入。",
      "tags": [
        "客户年度准入"
      ],
      "granularityTags": [
        "L1行业模板",
        "L2参数槽位"
      ],
      "dataVersions": [
        "最小可行版",
        "完整数据版"
      ],
      "objective": "优先获取真实、可转化且长期价值较高的客户机会。",
      "trigger": "进入“客户年度入库”阶段，且出现与“判断是否参与客户年度入库”相关的业务事件。",
      "inputs": [
        "准入资格",
        "客户采购规模",
        "区域机会",
        "账期模式",
        "维护成本"
      ],
      "options": [
        "参与申请",
        "联合申请",
        "暂缓",
        "放弃"
      ],
      "rules": "综合客户价值、机会质量、合作成本和回款风险进行分层。",
      "constraints": "客户信息完整度、准入规则和关系资源。",
      "output": "年度入库参与结论",
      "exceptions": "关键信息不足或约束冲突时，进入补充信息、调整方案或停止决策分支。",
      "next": [
        "进入关系网中的后续决策",
        "将决策结果写入项目决策档案"
      ],
      "l2Slots": [
        "企业目标值",
        "区域参数",
        "客户参数",
        "风险阈值"
      ],
      "capabilities": [
        "客户情报",
        "机会评分",
        "规则判断"
      ],
      "industry": "基建",
      "category": "钢材",
      "enterpriseMode": "销售型供应链企业（无库存、以销定采、供应商直发）",
      "dataMechanism": {
        "requiredData": [],
        "minimumDataset": [],
        "producer": [],
        "holder": [],
        "acquisition": [],
        "sensitivity": "待评估",
        "providerBenefit": "",
        "privacy": "",
        "updateFrequency": "待确定",
        "verification": "",
        "fallback": ""
      },
      "opportunityScore": {
        "decisionValue": 0,
        "willingness": 0,
        "availability": 0,
        "verifiability": 0,
        "aiPotential": 0,
        "notes": ""
      }
    },
    {
      "id": "N010",
      "name": "选择准入资质与服务范围组合",
      "type": "normal",
      "status": "active",
      "metadata": {},
      "location": {
        "stageId": "S2",
        "sceneId": "C3"
      },
      "created_at": "2026-07-21T00:00:00.000Z",
      "updated_at": "2026-07-21T00:00:00.000Z",
      "summary": "确定申报主体、品类、区域和服务能力组合。",
      "tags": [
        "客户年度准入"
      ],
      "granularityTags": [
        "L1行业模板",
        "L2参数槽位"
      ],
      "dataVersions": [
        "最小可行版",
        "完整数据版"
      ],
      "objective": "提高有效参投率并控制无效投入和低质量中标。",
      "trigger": "进入“客户年度入库”阶段，且出现与“选择准入资质与服务范围组合”相关的业务事件。",
      "inputs": [
        "招募文件",
        "资质证照",
        "历史业绩",
        "区域服务能力"
      ],
      "options": [
        "单主体申报",
        "多主体组合",
        "限定区域",
        "限定品类"
      ],
      "rules": "综合项目价值、供货能力、利润、资金和风险进行门控判断。",
      "constraints": "截止时间、资质、客户规则和资源可用性。",
      "output": "准入申报方案",
      "exceptions": "关键信息不足或约束冲突时，进入补充信息、调整方案或停止决策分支。",
      "next": [
        "进入关系网中的后续决策",
        "将决策结果写入项目决策档案"
      ],
      "l2Slots": [
        "企业目标值",
        "区域参数",
        "客户参数",
        "风险阈值"
      ],
      "capabilities": [
        "知识检索",
        "规则判断"
      ],
      "industry": "基建",
      "category": "钢材",
      "enterpriseMode": "销售型供应链企业（无库存、以销定采、供应商直发）",
      "dataMechanism": {
        "requiredData": [],
        "minimumDataset": [],
        "producer": [],
        "holder": [],
        "acquisition": [],
        "sensitivity": "待评估",
        "providerBenefit": "",
        "privacy": "",
        "updateFrequency": "待确定",
        "verification": "",
        "fallback": ""
      },
      "opportunityScore": {
        "decisionValue": 0,
        "willingness": 0,
        "availability": 0,
        "verifiability": 0,
        "aiPotential": 0,
        "notes": ""
      }
    },
    {
      "id": "N011",
      "name": "确定年度服务承诺",
      "type": "normal",
      "status": "active",
      "metadata": {},
      "location": {
        "stageId": "S2",
        "sceneId": "C6"
      },
      "created_at": "2026-07-21T00:00:00.000Z",
      "updated_at": "2026-07-21T00:00:00.000Z",
      "summary": "决定可承诺的供货区域、品类、响应时间和履约责任。",
      "tags": [
        "客户年度准入"
      ],
      "granularityTags": [
        "L1行业模板",
        "L2参数槽位"
      ],
      "dataVersions": [
        "最小可行版",
        "完整数据版"
      ],
      "objective": "确保购销条件可执行、责任可传导、履约可闭环。",
      "trigger": "进入“客户年度入库”阶段，且出现与“确定年度服务承诺”相关的业务事件。",
      "inputs": [
        "客户要求",
        "供应覆盖",
        "物流能力",
        "资金能力"
      ],
      "options": [
        "完全承诺",
        "限定承诺",
        "提出偏离",
        "不承诺"
      ],
      "rules": "检查上下游条款一致性并评估变更和违约后果。",
      "constraints": "客户模板、法律红线、现场条件和证据要求。",
      "output": "年度服务承诺清单",
      "exceptions": "关键信息不足或约束冲突时，进入补充信息、调整方案或停止决策分支。",
      "next": [
        "进入关系网中的后续决策",
        "将决策结果写入项目决策档案"
      ],
      "l2Slots": [
        "企业目标值",
        "区域参数",
        "客户参数",
        "风险阈值"
      ],
      "capabilities": [
        "知识检索",
        "规则判断"
      ],
      "industry": "基建",
      "category": "钢材",
      "enterpriseMode": "销售型供应链企业（无库存、以销定采、供应商直发）",
      "dataMechanism": {
        "requiredData": [],
        "minimumDataset": [],
        "producer": [],
        "holder": [],
        "acquisition": [],
        "sensitivity": "待评估",
        "providerBenefit": "",
        "privacy": "",
        "updateFrequency": "待确定",
        "verification": "",
        "fallback": ""
      },
      "opportunityScore": {
        "decisionValue": 0,
        "willingness": 0,
        "availability": 0,
        "verifiability": 0,
        "aiPotential": 0,
        "notes": ""
      }
    },
    {
      "id": "N012",
      "name": "评估客户集团信用与付款模式",
      "type": "normal",
      "status": "active",
      "metadata": {},
      "location": {
        "stageId": "S2",
        "sceneId": "C7"
      },
      "created_at": "2026-07-21T00:00:00.000Z",
      "updated_at": "2026-07-21T00:00:00.000Z",
      "summary": "评估集团及下属单位可能形成的账期和回款风险。",
      "tags": [
        "客户年度准入"
      ],
      "granularityTags": [
        "L1行业模板",
        "L2参数槽位"
      ],
      "dataVersions": [
        "最小可行版",
        "完整数据版"
      ],
      "objective": "控制账期错配和资金成本，保障项目现金流安全。",
      "trigger": "进入“客户年度入库”阶段，且出现与“评估客户集团信用与付款模式”相关的业务事件。",
      "inputs": [
        "公开信用信息",
        "历史回款",
        "合同支付条款",
        "项目资金来源"
      ],
      "options": [
        "正常准入",
        "限额准入",
        "担保增信后准入",
        "拒绝准入"
      ],
      "rules": "按采购、交付、结算和回款节点滚动测算现金流。",
      "constraints": "融资额度、资金成本、客户和供应商账期。",
      "output": "客户信用等级和准入额度",
      "exceptions": "关键信息不足或约束冲突时，进入补充信息、调整方案或停止决策分支。",
      "next": [
        "进入关系网中的后续决策",
        "将决策结果写入项目决策档案"
      ],
      "l2Slots": [
        "企业目标值",
        "区域参数",
        "客户参数",
        "风险阈值"
      ],
      "capabilities": [
        "信用检索",
        "信用评分"
      ],
      "industry": "基建",
      "category": "钢材",
      "enterpriseMode": "销售型供应链企业（无库存、以销定采、供应商直发）",
      "dataMechanism": {
        "requiredData": [],
        "minimumDataset": [],
        "producer": [],
        "holder": [],
        "acquisition": [],
        "sensitivity": "待评估",
        "providerBenefit": "",
        "privacy": "",
        "updateFrequency": "待确定",
        "verification": "",
        "fallback": ""
      },
      "opportunityScore": {
        "decisionValue": 0,
        "willingness": 0,
        "availability": 0,
        "verifiability": 0,
        "aiPotential": 0,
        "notes": ""
      }
    },
    {
      "id": "N013",
      "name": "建立客户对应的预备供应池",
      "type": "normal",
      "status": "active",
      "metadata": {},
      "location": {
        "stageId": "S2",
        "sceneId": "C5"
      },
      "created_at": "2026-07-21T00:00:00.000Z",
      "updated_at": "2026-07-21T00:00:00.000Z",
      "summary": "为客户常用品类和区域预先建立候选供应资源。",
      "tags": [
        "客户年度准入"
      ],
      "granularityTags": [
        "L1行业模板",
        "L2参数槽位"
      ],
      "dataVersions": [
        "最小可行版",
        "完整数据版"
      ],
      "objective": "以可接受的成本、交期和风险获得稳定货源。",
      "trigger": "进入“客户年度入库”阶段，且出现与“建立客户对应的预备供应池”相关的业务事件。",
      "inputs": [
        "客户采购目录",
        "区域项目分布",
        "供应商资质",
        "历史报价"
      ],
      "options": [
        "核心供应商",
        "备选供应商",
        "临时寻源"
      ],
      "rules": "从价格、交期、质量、付款和可靠性进行多目标比较。",
      "constraints": "供应可用量、品牌限制、交期和资金条件。",
      "output": "客户级预备供应池",
      "exceptions": "关键信息不足或约束冲突时，进入补充信息、调整方案或停止决策分支。",
      "next": [
        "进入关系网中的后续决策",
        "将决策结果写入项目决策档案"
      ],
      "l2Slots": [
        "企业目标值",
        "区域参数",
        "客户参数",
        "风险阈值"
      ],
      "capabilities": [
        "知识检索",
        "规则判断"
      ],
      "industry": "基建",
      "category": "钢材",
      "enterpriseMode": "销售型供应链企业（无库存、以销定采、供应商直发）",
      "dataMechanism": {
        "requiredData": [],
        "minimumDataset": [],
        "producer": [],
        "holder": [],
        "acquisition": [],
        "sensitivity": "待评估",
        "providerBenefit": "",
        "privacy": "",
        "updateFrequency": "待确定",
        "verification": "",
        "fallback": ""
      },
      "opportunityScore": {
        "decisionValue": 0,
        "willingness": 0,
        "availability": 0,
        "verifiability": 0,
        "aiPotential": 0,
        "notes": ""
      }
    },
    {
      "id": "N014",
      "name": "判断是否接受准入协议条款",
      "type": "normal",
      "status": "active",
      "metadata": {},
      "location": {
        "stageId": "S2",
        "sceneId": "C8"
      },
      "created_at": "2026-07-21T00:00:00.000Z",
      "updated_at": "2026-07-21T00:00:00.000Z",
      "summary": "识别保证金、赔偿、账期和考核条款并决定接受方式。",
      "tags": [
        "客户年度准入"
      ],
      "granularityTags": [
        "L1行业模板",
        "L2参数槽位"
      ],
      "dataVersions": [
        "最小可行版",
        "完整数据版"
      ],
      "objective": "尽早识别重大风险并选择成本最优的缓释或退出方式。",
      "trigger": "进入“客户年度入库”阶段，且出现与“判断是否接受准入协议条款”相关的业务事件。",
      "inputs": [
        "准入协议",
        "合同红线",
        "资金成本",
        "履约能力"
      ],
      "options": [
        "接受",
        "附条件接受",
        "申请修改",
        "放弃准入"
      ],
      "rules": "比较继续、调整、协商和退出的预期损失。",
      "constraints": "合同责任、止损阈值、替代资源和处置时效。",
      "output": "准入条款接受结论",
      "exceptions": "关键信息不足或约束冲突时，进入补充信息、调整方案或停止决策分支。",
      "next": [
        "进入关系网中的后续决策",
        "将决策结果写入项目决策档案"
      ],
      "l2Slots": [
        "企业目标值",
        "区域参数",
        "客户参数",
        "风险阈值"
      ],
      "capabilities": [
        "文档解析",
        "条款比对",
        "风险评分"
      ],
      "industry": "基建",
      "category": "钢材",
      "enterpriseMode": "销售型供应链企业（无库存、以销定采、供应商直发）",
      "dataMechanism": {
        "requiredData": [],
        "minimumDataset": [],
        "producer": [],
        "holder": [],
        "acquisition": [],
        "sensitivity": "待评估",
        "providerBenefit": "",
        "privacy": "",
        "updateFrequency": "待确定",
        "verification": "",
        "fallback": ""
      },
      "opportunityScore": {
        "decisionValue": 0,
        "willingness": 0,
        "availability": 0,
        "verifiability": 0,
        "aiPotential": 0,
        "notes": ""
      }
    },
    {
      "id": "N015",
      "name": "识别并分类项目机会",
      "type": "normal",
      "status": "active",
      "metadata": {},
      "location": {
        "stageId": "S3",
        "sceneId": "C2"
      },
      "created_at": "2026-07-21T00:00:00.000Z",
      "updated_at": "2026-07-21T00:00:00.000Z",
      "summary": "将客户二三级单位的项目或区域招标机会转化为结构化机会。",
      "tags": [
        "项目机会筛选"
      ],
      "granularityTags": [
        "L1行业模板",
        "L2参数槽位"
      ],
      "dataVersions": [
        "最小可行版",
        "完整数据版"
      ],
      "objective": "优先获取真实、可转化且长期价值较高的客户机会。",
      "trigger": "进入“项目机会获取”阶段，且出现与“识别并分类项目机会”相关的业务事件。",
      "inputs": [
        "招标公告",
        "客户通知",
        "项目线索",
        "公开项目信息"
      ],
      "options": [
        "有效机会",
        "待核实机会",
        "无效机会"
      ],
      "rules": "综合客户价值、机会质量、合作成本和回款风险进行分层。",
      "constraints": "客户信息完整度、准入规则和关系资源。",
      "output": "项目机会档案",
      "exceptions": "关键信息不足或约束冲突时，进入补充信息、调整方案或停止决策分支。",
      "next": [
        "进入关系网中的后续决策",
        "将决策结果写入项目决策档案"
      ],
      "l2Slots": [
        "企业目标值",
        "区域参数",
        "客户参数",
        "风险阈值"
      ],
      "capabilities": [
        "信息抽取",
        "实体识别",
        "机会分类"
      ],
      "industry": "基建",
      "category": "钢材",
      "enterpriseMode": "销售型供应链企业（无库存、以销定采、供应商直发）",
      "dataMechanism": {
        "requiredData": [],
        "minimumDataset": [],
        "producer": [],
        "holder": [],
        "acquisition": [],
        "sensitivity": "待评估",
        "providerBenefit": "",
        "privacy": "",
        "updateFrequency": "待确定",
        "verification": "",
        "fallback": ""
      },
      "opportunityScore": {
        "decisionValue": 0,
        "willingness": 0,
        "availability": 0,
        "verifiability": 0,
        "aiPotential": 0,
        "notes": ""
      }
    },
    {
      "id": "N016",
      "name": "确定机会优先级与跟踪强度",
      "type": "normal",
      "status": "active",
      "metadata": {},
      "location": {
        "stageId": "S3",
        "sceneId": "C1"
      },
      "created_at": "2026-07-21T00:00:00.000Z",
      "updated_at": "2026-07-21T00:00:00.000Z",
      "summary": "决定哪些机会优先投入客户、供应和投标准备资源。",
      "tags": [
        "项目机会筛选"
      ],
      "granularityTags": [
        "L1行业模板",
        "L2参数槽位"
      ],
      "dataVersions": [
        "最小可行版",
        "完整数据版"
      ],
      "objective": "实现经营资源与市场机会的匹配。",
      "trigger": "进入“项目机会获取”阶段，且出现与“确定机会优先级与跟踪强度”相关的业务事件。",
      "inputs": [
        "项目规模",
        "客户价值",
        "竞争程度",
        "供货匹配",
        "资金需求"
      ],
      "options": [
        "重点跟踪",
        "常规跟踪",
        "低成本观察",
        "放弃"
      ],
      "rules": "以年度目标、资源约束和风险边界为基础进行组合比较。",
      "constraints": "资金、组织能力、供应覆盖和风险偏好。",
      "output": "机会优先级和资源投入建议",
      "exceptions": "关键信息不足或约束冲突时，进入补充信息、调整方案或停止决策分支。",
      "next": [
        "进入关系网中的后续决策",
        "将决策结果写入项目决策档案"
      ],
      "l2Slots": [
        "企业目标值",
        "区域参数",
        "客户参数",
        "风险阈值"
      ],
      "capabilities": [
        "多维评分",
        "组合排序"
      ],
      "industry": "基建",
      "category": "钢材",
      "enterpriseMode": "销售型供应链企业（无库存、以销定采、供应商直发）",
      "dataMechanism": {
        "requiredData": [],
        "minimumDataset": [],
        "producer": [],
        "holder": [],
        "acquisition": [],
        "sensitivity": "待评估",
        "providerBenefit": "",
        "privacy": "",
        "updateFrequency": "待确定",
        "verification": "",
        "fallback": ""
      },
      "opportunityScore": {
        "decisionValue": 0,
        "willingness": 0,
        "availability": 0,
        "verifiability": 0,
        "aiPotential": 0,
        "notes": ""
      }
    },
    {
      "id": "N017",
      "name": "判断项目需求真实性与完整性",
      "type": "normal",
      "status": "active",
      "metadata": {},
      "location": {
        "stageId": "S3",
        "sceneId": "C3"
      },
      "created_at": "2026-07-21T00:00:00.000Z",
      "updated_at": "2026-07-21T00:00:00.000Z",
      "summary": "确认项目需求、规格、数量、区域、交期和招标主体是否可信。",
      "tags": [
        "项目机会筛选"
      ],
      "granularityTags": [
        "L1行业模板",
        "L2参数槽位"
      ],
      "dataVersions": [
        "最小可行版",
        "完整数据版"
      ],
      "objective": "提高有效参投率并控制无效投入和低质量中标。",
      "trigger": "进入“项目机会获取”阶段，且出现与“判断项目需求真实性与完整性”相关的业务事件。",
      "inputs": [
        "招标文件",
        "项目批复",
        "需求清单",
        "客户联系人信息"
      ],
      "options": [
        "真实完整",
        "真实但不完整",
        "需进一步核验",
        "疑似无效"
      ],
      "rules": "综合项目价值、供货能力、利润、资金和风险进行门控判断。",
      "constraints": "截止时间、资质、客户规则和资源可用性。",
      "output": "需求可信度结论",
      "exceptions": "关键信息不足或约束冲突时，进入补充信息、调整方案或停止决策分支。",
      "next": [
        "进入关系网中的后续决策",
        "将决策结果写入项目决策档案"
      ],
      "l2Slots": [
        "企业目标值",
        "区域参数",
        "客户参数",
        "风险阈值"
      ],
      "capabilities": [
        "文档解析",
        "一致性校验"
      ],
      "industry": "基建",
      "category": "钢材",
      "enterpriseMode": "销售型供应链企业（无库存、以销定采、供应商直发）",
      "dataMechanism": {
        "requiredData": [],
        "minimumDataset": [],
        "producer": [],
        "holder": [],
        "acquisition": [],
        "sensitivity": "待评估",
        "providerBenefit": "",
        "privacy": "",
        "updateFrequency": "待确定",
        "verification": "",
        "fallback": ""
      },
      "opportunityScore": {
        "decisionValue": 0,
        "willingness": 0,
        "availability": 0,
        "verifiability": 0,
        "aiPotential": 0,
        "notes": ""
      }
    },
    {
      "id": "N018",
      "name": "决定是否进入项目跟踪池",
      "type": "normal",
      "status": "active",
      "metadata": {},
      "location": {
        "stageId": "S3",
        "sceneId": "C3"
      },
      "created_at": "2026-07-21T00:00:00.000Z",
      "updated_at": "2026-07-21T00:00:00.000Z",
      "summary": "根据机会价值和信息质量决定是否正式进入项目跟踪。",
      "tags": [
        "项目机会筛选"
      ],
      "granularityTags": [
        "L1行业模板",
        "L2参数槽位"
      ],
      "dataVersions": [
        "最小可行版",
        "完整数据版"
      ],
      "objective": "提高有效参投率并控制无效投入和低质量中标。",
      "trigger": "进入“项目机会获取”阶段，且出现与“决定是否进入项目跟踪池”相关的业务事件。",
      "inputs": [
        "机会评分",
        "需求可信度",
        "客户关系",
        "资源匹配"
      ],
      "options": [
        "正式跟踪",
        "条件跟踪",
        "观察",
        "退出"
      ],
      "rules": "综合项目价值、供货能力、利润、资金和风险进行门控判断。",
      "constraints": "截止时间、资质、客户规则和资源可用性。",
      "output": "项目跟踪状态",
      "exceptions": "关键信息不足或约束冲突时，进入补充信息、调整方案或停止决策分支。",
      "next": [
        "进入关系网中的后续决策",
        "将决策结果写入项目决策档案"
      ],
      "l2Slots": [
        "企业目标值",
        "区域参数",
        "客户参数",
        "风险阈值"
      ],
      "capabilities": [
        "知识检索",
        "规则判断"
      ],
      "industry": "基建",
      "category": "钢材",
      "enterpriseMode": "销售型供应链企业（无库存、以销定采、供应商直发）",
      "dataMechanism": {
        "requiredData": [],
        "minimumDataset": [],
        "producer": [],
        "holder": [],
        "acquisition": [],
        "sensitivity": "待评估",
        "providerBenefit": "",
        "privacy": "",
        "updateFrequency": "待确定",
        "verification": "",
        "fallback": ""
      },
      "opportunityScore": {
        "decisionValue": 0,
        "willingness": 0,
        "availability": 0,
        "verifiability": 0,
        "aiPotential": 0,
        "notes": ""
      }
    },
    {
      "id": "N019",
      "name": "识别客户采购与评标路径",
      "type": "normal",
      "status": "active",
      "metadata": {},
      "location": {
        "stageId": "S3",
        "sceneId": "C2"
      },
      "created_at": "2026-07-21T00:00:00.000Z",
      "updated_at": "2026-07-21T00:00:00.000Z",
      "summary": "识别集团、二级或三级单位的采购层级和评标偏好。",
      "tags": [
        "项目机会筛选"
      ],
      "granularityTags": [
        "L1行业模板",
        "L2参数槽位"
      ],
      "dataVersions": [
        "最小可行版",
        "完整数据版"
      ],
      "objective": "优先获取真实、可转化且长期价值较高的客户机会。",
      "trigger": "进入“项目机会获取”阶段，且出现与“识别客户采购与评标路径”相关的业务事件。",
      "inputs": [
        "客户组织结构",
        "历史招标文件",
        "评标办法",
        "中标记录"
      ],
      "options": [
        "价格主导",
        "综合评分",
        "框架轮询",
        "区域竞价"
      ],
      "rules": "综合客户价值、机会质量、合作成本和回款风险进行分层。",
      "constraints": "客户信息完整度、准入规则和关系资源。",
      "output": "客户采购路径画像",
      "exceptions": "关键信息不足或约束冲突时，进入补充信息、调整方案或停止决策分支。",
      "next": [
        "进入关系网中的后续决策",
        "将决策结果写入项目决策档案"
      ],
      "l2Slots": [
        "企业目标值",
        "区域参数",
        "客户参数",
        "风险阈值"
      ],
      "capabilities": [
        "组织关系抽取",
        "规则归纳"
      ],
      "industry": "基建",
      "category": "钢材",
      "enterpriseMode": "销售型供应链企业（无库存、以销定采、供应商直发）",
      "dataMechanism": {
        "requiredData": [],
        "minimumDataset": [],
        "producer": [],
        "holder": [],
        "acquisition": [],
        "sensitivity": "待评估",
        "providerBenefit": "",
        "privacy": "",
        "updateFrequency": "待确定",
        "verification": "",
        "fallback": ""
      },
      "opportunityScore": {
        "decisionValue": 0,
        "willingness": 0,
        "availability": 0,
        "verifiability": 0,
        "aiPotential": 0,
        "notes": ""
      }
    },
    {
      "id": "N020",
      "name": "进行初步供货可行性判断",
      "type": "normal",
      "status": "active",
      "metadata": {},
      "location": {
        "stageId": "S3",
        "sceneId": "C5"
      },
      "created_at": "2026-07-21T00:00:00.000Z",
      "updated_at": "2026-07-21T00:00:00.000Z",
      "summary": "判断需求品类、规格、区域和交期是否存在可行供应资源。",
      "tags": [
        "项目机会筛选"
      ],
      "granularityTags": [
        "L1行业模板",
        "L2参数槽位"
      ],
      "dataVersions": [
        "最小可行版",
        "完整数据版"
      ],
      "objective": "以可接受的成本、交期和风险获得稳定货源。",
      "trigger": "进入“项目机会获取”阶段，且出现与“进行初步供货可行性判断”相关的业务事件。",
      "inputs": [
        "需求清单",
        "供应资源池",
        "区域运距",
        "市场供给"
      ],
      "options": [
        "可供",
        "条件可供",
        "需专项寻源",
        "不可供"
      ],
      "rules": "从价格、交期、质量、付款和可靠性进行多目标比较。",
      "constraints": "供应可用量、品牌限制、交期和资金条件。",
      "output": "初步供货可行性结论",
      "exceptions": "关键信息不足或约束冲突时，进入补充信息、调整方案或停止决策分支。",
      "next": [
        "进入关系网中的后续决策",
        "将决策结果写入项目决策档案"
      ],
      "l2Slots": [
        "企业目标值",
        "区域参数",
        "客户参数",
        "风险阈值"
      ],
      "capabilities": [
        "供需匹配",
        "规则判断"
      ],
      "industry": "基建",
      "category": "钢材",
      "enterpriseMode": "销售型供应链企业（无库存、以销定采、供应商直发）",
      "dataMechanism": {
        "requiredData": [],
        "minimumDataset": [],
        "producer": [],
        "holder": [],
        "acquisition": [],
        "sensitivity": "待评估",
        "providerBenefit": "",
        "privacy": "",
        "updateFrequency": "待确定",
        "verification": "",
        "fallback": ""
      },
      "opportunityScore": {
        "decisionValue": 0,
        "willingness": 0,
        "availability": 0,
        "verifiability": 0,
        "aiPotential": 0,
        "notes": ""
      }
    },
    {
      "id": "N021",
      "name": "决定是否参与项目投标",
      "type": "normal",
      "status": "active",
      "metadata": {},
      "location": {
        "stageId": "S4",
        "sceneId": "C3"
      },
      "created_at": "2026-07-21T00:00:00.000Z",
      "updated_at": "2026-07-21T00:00:00.000Z",
      "summary": "综合项目价值、供货、利润、资金和风险决定是否参投。",
      "tags": [
        "项目参投决策"
      ],
      "granularityTags": [
        "L0通用模式",
        "L1行业模板",
        "L2参数槽位"
      ],
      "dataVersions": [
        "最小可行版",
        "完整数据版"
      ],
      "objective": "提高有效参投率并控制无效投入和低质量中标。",
      "trigger": "进入“项目评估”阶段，且出现与“决定是否参与项目投标”相关的业务事件。",
      "inputs": [
        "客户价值",
        "需求可信度",
        "供应可行性",
        "预计利润",
        "资金占用",
        "风险评估"
      ],
      "options": [
        "参与",
        "附条件参与",
        "联合参与",
        "放弃"
      ],
      "rules": "综合项目价值、供货能力、利润、资金和风险进行门控判断。",
      "constraints": "截止时间、资质、客户规则和资源可用性。",
      "output": "参投决策及前置条件",
      "exceptions": "关键信息不足或约束冲突时，进入补充信息、调整方案或停止决策分支。",
      "next": [
        "进入关系网中的后续决策",
        "将决策结果写入项目决策档案"
      ],
      "l2Slots": [
        "企业目标值",
        "区域参数",
        "客户参数",
        "风险阈值"
      ],
      "capabilities": [
        "综合评分",
        "决策解释",
        "情景模拟"
      ],
      "industry": "基建",
      "category": "钢材",
      "enterpriseMode": "销售型供应链企业（无库存、以销定采、供应商直发）",
      "dataMechanism": {
        "requiredData": [],
        "minimumDataset": [],
        "producer": [],
        "holder": [],
        "acquisition": [],
        "sensitivity": "待评估",
        "providerBenefit": "",
        "privacy": "",
        "updateFrequency": "待确定",
        "verification": "",
        "fallback": ""
      },
      "opportunityScore": {
        "decisionValue": 0,
        "willingness": 0,
        "availability": 0,
        "verifiability": 0,
        "aiPotential": 0,
        "notes": ""
      }
    },
    {
      "id": "N022",
      "name": "选择参投方式",
      "type": "normal",
      "status": "active",
      "metadata": {},
      "location": {
        "stageId": "S4",
        "sceneId": "C3"
      },
      "created_at": "2026-07-21T00:00:00.000Z",
      "updated_at": "2026-07-21T00:00:00.000Z",
      "summary": "确定独立、联合、分包或限定范围参与。",
      "tags": [
        "项目参投决策"
      ],
      "granularityTags": [
        "L1行业模板",
        "L2参数槽位"
      ],
      "dataVersions": [
        "最小可行版",
        "完整数据版"
      ],
      "objective": "提高有效参投率并控制无效投入和低质量中标。",
      "trigger": "进入“项目评估”阶段，且出现与“选择参投方式”相关的业务事件。",
      "inputs": [
        "资质要求",
        "供货覆盖",
        "合作资源",
        "责任边界"
      ],
      "options": [
        "独立参投",
        "联合参投",
        "限定标段",
        "放弃"
      ],
      "rules": "综合项目价值、供货能力、利润、资金和风险进行门控判断。",
      "constraints": "截止时间、资质、客户规则和资源可用性。",
      "output": "参投组织方式",
      "exceptions": "关键信息不足或约束冲突时，进入补充信息、调整方案或停止决策分支。",
      "next": [
        "进入关系网中的后续决策",
        "将决策结果写入项目决策档案"
      ],
      "l2Slots": [
        "企业目标值",
        "区域参数",
        "客户参数",
        "风险阈值"
      ],
      "capabilities": [
        "知识检索",
        "规则判断"
      ],
      "industry": "基建",
      "category": "钢材",
      "enterpriseMode": "销售型供应链企业（无库存、以销定采、供应商直发）",
      "dataMechanism": {
        "requiredData": [],
        "minimumDataset": [],
        "producer": [],
        "holder": [],
        "acquisition": [],
        "sensitivity": "待评估",
        "providerBenefit": "",
        "privacy": "",
        "updateFrequency": "待确定",
        "verification": "",
        "fallback": ""
      },
      "opportunityScore": {
        "decisionValue": 0,
        "willingness": 0,
        "availability": 0,
        "verifiability": 0,
        "aiPotential": 0,
        "notes": ""
      }
    },
    {
      "id": "N023",
      "name": "制定项目供应方案",
      "type": "normal",
      "status": "active",
      "metadata": {},
      "location": {
        "stageId": "S4",
        "sceneId": "C5"
      },
      "created_at": "2026-07-21T00:00:00.000Z",
      "updated_at": "2026-07-21T00:00:00.000Z",
      "summary": "确定候选货源、产地、品牌、运输路径和备用方案。",
      "tags": [
        "项目参投决策"
      ],
      "granularityTags": [
        "L1行业模板",
        "L2参数槽位"
      ],
      "dataVersions": [
        "最小可行版",
        "完整数据版"
      ],
      "objective": "以可接受的成本、交期和风险获得稳定货源。",
      "trigger": "进入“项目评估”阶段，且出现与“制定项目供应方案”相关的业务事件。",
      "inputs": [
        "钢材规格",
        "项目区域",
        "候选供应商",
        "交期",
        "品牌要求"
      ],
      "options": [
        "单一主供",
        "多源组合",
        "主备供应",
        "锁量待价"
      ],
      "rules": "从价格、交期、质量、付款和可靠性进行多目标比较。",
      "constraints": "供应可用量、品牌限制、交期和资金条件。",
      "output": "项目供应方案",
      "exceptions": "关键信息不足或约束冲突时，进入补充信息、调整方案或停止决策分支。",
      "next": [
        "进入关系网中的后续决策",
        "将决策结果写入项目决策档案"
      ],
      "l2Slots": [
        "企业目标值",
        "区域参数",
        "客户参数",
        "风险阈值"
      ],
      "capabilities": [
        "供应匹配",
        "组合优化"
      ],
      "industry": "基建",
      "category": "钢材",
      "enterpriseMode": "销售型供应链企业（无库存、以销定采、供应商直发）",
      "dataMechanism": {
        "requiredData": [],
        "minimumDataset": [],
        "producer": [],
        "holder": [],
        "acquisition": [],
        "sensitivity": "待评估",
        "providerBenefit": "",
        "privacy": "",
        "updateFrequency": "待确定",
        "verification": "",
        "fallback": ""
      },
      "opportunityScore": {
        "decisionValue": 0,
        "willingness": 0,
        "availability": 0,
        "verifiability": 0,
        "aiPotential": 0,
        "notes": ""
      }
    },
    {
      "id": "N024",
      "name": "测算项目全成本",
      "type": "normal",
      "status": "active",
      "metadata": {},
      "location": {
        "stageId": "S4",
        "sceneId": "C4"
      },
      "created_at": "2026-07-21T00:00:00.000Z",
      "updated_at": "2026-07-21T00:00:00.000Z",
      "summary": "测算采购、运费、资金、税费、履约和风险成本。",
      "tags": [
        "投标定价决策"
      ],
      "granularityTags": [
        "L1行业模板",
        "L2参数槽位"
      ],
      "dataVersions": [
        "最小可行版",
        "完整数据版"
      ],
      "objective": "在中标概率、利润目标和下行风险之间取得平衡。",
      "trigger": "进入“项目评估”阶段，且出现与“测算项目全成本”相关的业务事件。",
      "inputs": [
        "市场报价",
        "运输价格",
        "账期",
        "融资利率",
        "税费规则",
        "损耗"
      ],
      "options": [
        "基准成本",
        "乐观成本",
        "压力成本"
      ],
      "rules": "以全成本为底座，叠加竞争、资金和价格波动情景。",
      "constraints": "市场价格、合同价格机制和利润底线。",
      "output": "全成本区间和成本拆解",
      "exceptions": "关键信息不足或约束冲突时，进入补充信息、调整方案或停止决策分支。",
      "next": [
        "进入关系网中的后续决策",
        "将决策结果写入项目决策档案"
      ],
      "l2Slots": [
        "企业目标值",
        "区域参数",
        "客户参数",
        "风险阈值"
      ],
      "capabilities": [
        "成本测算",
        "情景模拟"
      ],
      "industry": "基建",
      "category": "钢材",
      "enterpriseMode": "销售型供应链企业（无库存、以销定采、供应商直发）",
      "dataMechanism": {
        "requiredData": [],
        "minimumDataset": [],
        "producer": [],
        "holder": [],
        "acquisition": [],
        "sensitivity": "待评估",
        "providerBenefit": "",
        "privacy": "",
        "updateFrequency": "待确定",
        "verification": "",
        "fallback": ""
      },
      "opportunityScore": {
        "decisionValue": 0,
        "willingness": 0,
        "availability": 0,
        "verifiability": 0,
        "aiPotential": 0,
        "notes": ""
      }
    },
    {
      "id": "N025",
      "name": "评估预期利润与下行情景",
      "type": "normal",
      "status": "active",
      "metadata": {},
      "location": {
        "stageId": "S4",
        "sceneId": "C4"
      },
      "created_at": "2026-07-21T00:00:00.000Z",
      "updated_at": "2026-07-21T00:00:00.000Z",
      "summary": "评估中标价格、采购波动和履约变化下的利润空间。",
      "tags": [
        "投标定价决策"
      ],
      "granularityTags": [
        "L1行业模板",
        "L2参数槽位"
      ],
      "dataVersions": [
        "最小可行版",
        "完整数据版"
      ],
      "objective": "在中标概率、利润目标和下行风险之间取得平衡。",
      "trigger": "进入“项目评估”阶段，且出现与“评估预期利润与下行情景”相关的业务事件。",
      "inputs": [
        "全成本",
        "客户预算",
        "竞争价格",
        "钢价波动",
        "合同条款"
      ],
      "options": [
        "可接受",
        "临界可接受",
        "需调整方案",
        "不可接受"
      ],
      "rules": "以全成本为底座，叠加竞争、资金和价格波动情景。",
      "constraints": "市场价格、合同价格机制和利润底线。",
      "output": "利润区间和下行风险",
      "exceptions": "关键信息不足或约束冲突时，进入补充信息、调整方案或停止决策分支。",
      "next": [
        "进入关系网中的后续决策",
        "将决策结果写入项目决策档案"
      ],
      "l2Slots": [
        "企业目标值",
        "区域参数",
        "客户参数",
        "风险阈值"
      ],
      "capabilities": [
        "知识检索",
        "规则判断"
      ],
      "industry": "基建",
      "category": "钢材",
      "enterpriseMode": "销售型供应链企业（无库存、以销定采、供应商直发）",
      "dataMechanism": {
        "requiredData": [],
        "minimumDataset": [],
        "producer": [],
        "holder": [],
        "acquisition": [],
        "sensitivity": "待评估",
        "providerBenefit": "",
        "privacy": "",
        "updateFrequency": "待确定",
        "verification": "",
        "fallback": ""
      },
      "opportunityScore": {
        "decisionValue": 0,
        "willingness": 0,
        "availability": 0,
        "verifiability": 0,
        "aiPotential": 0,
        "notes": ""
      }
    },
    {
      "id": "N026",
      "name": "测算资金占用与融资需求",
      "type": "normal",
      "status": "active",
      "metadata": {},
      "location": {
        "stageId": "S4",
        "sceneId": "C7"
      },
      "created_at": "2026-07-21T00:00:00.000Z",
      "updated_at": "2026-07-21T00:00:00.000Z",
      "summary": "测算客户账期与供应商账期错配形成的资金峰值。",
      "tags": [
        "项目参投决策"
      ],
      "granularityTags": [
        "L1行业模板",
        "L2参数槽位"
      ],
      "dataVersions": [
        "最小可行版",
        "完整数据版"
      ],
      "objective": "控制账期错配和资金成本，保障项目现金流安全。",
      "trigger": "进入“项目评估”阶段，且出现与“测算资金占用与融资需求”相关的业务事件。",
      "inputs": [
        "采购节奏",
        "供应商付款条件",
        "客户结算周期",
        "保证金",
        "融资条件"
      ],
      "options": [
        "自有资金",
        "融资覆盖",
        "调整付款结构",
        "放弃"
      ],
      "rules": "按采购、交付、结算和回款节点滚动测算现金流。",
      "constraints": "融资额度、资金成本、客户和供应商账期。",
      "output": "资金占用曲线与融资需求",
      "exceptions": "关键信息不足或约束冲突时，进入补充信息、调整方案或停止决策分支。",
      "next": [
        "进入关系网中的后续决策",
        "将决策结果写入项目决策档案"
      ],
      "l2Slots": [
        "企业目标值",
        "区域参数",
        "客户参数",
        "风险阈值"
      ],
      "capabilities": [
        "现金流预测",
        "资金测算"
      ],
      "industry": "基建",
      "category": "钢材",
      "enterpriseMode": "销售型供应链企业（无库存、以销定采、供应商直发）",
      "dataMechanism": {
        "requiredData": [],
        "minimumDataset": [],
        "producer": [],
        "holder": [],
        "acquisition": [],
        "sensitivity": "待评估",
        "providerBenefit": "",
        "privacy": "",
        "updateFrequency": "待确定",
        "verification": "",
        "fallback": ""
      },
      "opportunityScore": {
        "decisionValue": 0,
        "willingness": 0,
        "availability": 0,
        "verifiability": 0,
        "aiPotential": 0,
        "notes": ""
      }
    },
    {
      "id": "N027",
      "name": "评估合同与履约风险",
      "type": "normal",
      "status": "active",
      "metadata": {},
      "location": {
        "stageId": "S4",
        "sceneId": "C8"
      },
      "created_at": "2026-07-21T00:00:00.000Z",
      "updated_at": "2026-07-21T00:00:00.000Z",
      "summary": "识别交期、质量、价格、计量、变更和违约责任风险。",
      "tags": [
        "项目参投决策"
      ],
      "granularityTags": [
        "L1行业模板",
        "L2参数槽位"
      ],
      "dataVersions": [
        "最小可行版",
        "完整数据版"
      ],
      "objective": "尽早识别重大风险并选择成本最优的缓释或退出方式。",
      "trigger": "进入“项目评估”阶段，且出现与“评估合同与履约风险”相关的业务事件。",
      "inputs": [
        "招标文件",
        "技术标准",
        "交付计划",
        "合同红线",
        "历史异常"
      ],
      "options": [
        "可接受",
        "缓释后接受",
        "重大偏离",
        "不可接受"
      ],
      "rules": "比较继续、调整、协商和退出的预期损失。",
      "constraints": "合同责任、止损阈值、替代资源和处置时效。",
      "output": "风险清单与缓释条件",
      "exceptions": "关键信息不足或约束冲突时，进入补充信息、调整方案或停止决策分支。",
      "next": [
        "进入关系网中的后续决策",
        "将决策结果写入项目决策档案"
      ],
      "l2Slots": [
        "企业目标值",
        "区域参数",
        "客户参数",
        "风险阈值"
      ],
      "capabilities": [
        "合同解析",
        "风险识别"
      ],
      "industry": "基建",
      "category": "钢材",
      "enterpriseMode": "销售型供应链企业（无库存、以销定采、供应商直发）",
      "dataMechanism": {
        "requiredData": [],
        "minimumDataset": [],
        "producer": [],
        "holder": [],
        "acquisition": [],
        "sensitivity": "待评估",
        "providerBenefit": "",
        "privacy": "",
        "updateFrequency": "待确定",
        "verification": "",
        "fallback": ""
      },
      "opportunityScore": {
        "decisionValue": 0,
        "willingness": 0,
        "availability": 0,
        "verifiability": 0,
        "aiPotential": 0,
        "notes": ""
      }
    },
    {
      "id": "N028",
      "name": "确定项目放弃与止损条件",
      "type": "normal",
      "status": "active",
      "metadata": {},
      "location": {
        "stageId": "S4",
        "sceneId": "C8"
      },
      "created_at": "2026-07-21T00:00:00.000Z",
      "updated_at": "2026-07-21T00:00:00.000Z",
      "summary": "在投标前明确哪些条件触发放弃、降级或重新评估。",
      "tags": [
        "项目参投决策"
      ],
      "granularityTags": [
        "L1行业模板",
        "L2参数槽位"
      ],
      "dataVersions": [
        "最小可行版",
        "完整数据版"
      ],
      "objective": "尽早识别重大风险并选择成本最优的缓释或退出方式。",
      "trigger": "进入“项目评估”阶段，且出现与“确定项目放弃与止损条件”相关的业务事件。",
      "inputs": [
        "利润底线",
        "资金上限",
        "风险红线",
        "供货可行性"
      ],
      "options": [
        "继续",
        "降级参与",
        "暂停评估",
        "放弃"
      ],
      "rules": "比较继续、调整、协商和退出的预期损失。",
      "constraints": "合同责任、止损阈值、替代资源和处置时效。",
      "output": "项目退出条件和止损阈值",
      "exceptions": "关键信息不足或约束冲突时，进入补充信息、调整方案或停止决策分支。",
      "next": [
        "进入关系网中的后续决策",
        "将决策结果写入项目决策档案"
      ],
      "l2Slots": [
        "企业目标值",
        "区域参数",
        "客户参数",
        "风险阈值"
      ],
      "capabilities": [
        "知识检索",
        "规则判断"
      ],
      "industry": "基建",
      "category": "钢材",
      "enterpriseMode": "销售型供应链企业（无库存、以销定采、供应商直发）",
      "dataMechanism": {
        "requiredData": [],
        "minimumDataset": [],
        "producer": [],
        "holder": [],
        "acquisition": [],
        "sensitivity": "待评估",
        "providerBenefit": "",
        "privacy": "",
        "updateFrequency": "待确定",
        "verification": "",
        "fallback": ""
      },
      "opportunityScore": {
        "decisionValue": 0,
        "willingness": 0,
        "availability": 0,
        "verifiability": 0,
        "aiPotential": 0,
        "notes": ""
      }
    },
    {
      "id": "N029",
      "name": "选择投标竞争策略",
      "type": "normal",
      "status": "active",
      "metadata": {},
      "location": {
        "stageId": "S5",
        "sceneId": "C3"
      },
      "created_at": "2026-07-21T00:00:00.000Z",
      "updated_at": "2026-07-21T00:00:00.000Z",
      "summary": "确定价格领先、综合方案、区域服务或资源保障策略。",
      "tags": [
        "投标定价决策"
      ],
      "granularityTags": [
        "L1行业模板",
        "L2参数槽位"
      ],
      "dataVersions": [
        "最小可行版",
        "完整数据版"
      ],
      "objective": "提高有效参投率并控制无效投入和低质量中标。",
      "trigger": "进入“投标准备与报价”阶段，且出现与“选择投标竞争策略”相关的业务事件。",
      "inputs": [
        "评标规则",
        "竞争对手",
        "客户偏好",
        "自身优势"
      ],
      "options": [
        "价格领先",
        "服务差异化",
        "资源保障",
        "联合策略"
      ],
      "rules": "综合项目价值、供货能力、利润、资金和风险进行门控判断。",
      "constraints": "截止时间、资质、客户规则和资源可用性。",
      "output": "投标策略与核心卖点",
      "exceptions": "关键信息不足或约束冲突时，进入补充信息、调整方案或停止决策分支。",
      "next": [
        "进入关系网中的后续决策",
        "将决策结果写入项目决策档案"
      ],
      "l2Slots": [
        "企业目标值",
        "区域参数",
        "客户参数",
        "风险阈值"
      ],
      "capabilities": [
        "竞争情报",
        "策略生成"
      ],
      "industry": "基建",
      "category": "钢材",
      "enterpriseMode": "销售型供应链企业（无库存、以销定采、供应商直发）",
      "dataMechanism": {
        "requiredData": [],
        "minimumDataset": [],
        "producer": [],
        "holder": [],
        "acquisition": [],
        "sensitivity": "待评估",
        "providerBenefit": "",
        "privacy": "",
        "updateFrequency": "待确定",
        "verification": "",
        "fallback": ""
      },
      "opportunityScore": {
        "decisionValue": 0,
        "willingness": 0,
        "availability": 0,
        "verifiability": 0,
        "aiPotential": 0,
        "notes": ""
      }
    },
    {
      "id": "N030",
      "name": "形成可报价区间",
      "type": "normal",
      "status": "active",
      "metadata": {},
      "location": {
        "stageId": "S5",
        "sceneId": "C4"
      },
      "created_at": "2026-07-21T00:00:00.000Z",
      "updated_at": "2026-07-21T00:00:00.000Z",
      "summary": "基于全成本、利润底线、竞争和风险形成报价区间。",
      "tags": [
        "投标定价决策"
      ],
      "granularityTags": [
        "L1行业模板",
        "L2参数槽位"
      ],
      "dataVersions": [
        "最小可行版",
        "完整数据版"
      ],
      "objective": "在中标概率、利润目标和下行风险之间取得平衡。",
      "trigger": "进入“投标准备与报价”阶段，且出现与“形成可报价区间”相关的业务事件。",
      "inputs": [
        "全成本区间",
        "目标利润",
        "竞争价格",
        "客户预算",
        "风险溢价"
      ],
      "options": [
        "保守区间",
        "目标区间",
        "进攻区间"
      ],
      "rules": "以全成本为底座，叠加竞争、资金和价格波动情景。",
      "constraints": "市场价格、合同价格机制和利润底线。",
      "output": "可报价上下限",
      "exceptions": "关键信息不足或约束冲突时，进入补充信息、调整方案或停止决策分支。",
      "next": [
        "进入关系网中的后续决策",
        "将决策结果写入项目决策档案"
      ],
      "l2Slots": [
        "企业目标值",
        "区域参数",
        "客户参数",
        "风险阈值"
      ],
      "capabilities": [
        "定价测算",
        "情景模拟"
      ],
      "industry": "基建",
      "category": "钢材",
      "enterpriseMode": "销售型供应链企业（无库存、以销定采、供应商直发）",
      "dataMechanism": {
        "requiredData": [],
        "minimumDataset": [],
        "producer": [],
        "holder": [],
        "acquisition": [],
        "sensitivity": "待评估",
        "providerBenefit": "",
        "privacy": "",
        "updateFrequency": "待确定",
        "verification": "",
        "fallback": ""
      },
      "opportunityScore": {
        "decisionValue": 0,
        "willingness": 0,
        "availability": 0,
        "verifiability": 0,
        "aiPotential": 0,
        "notes": ""
      }
    },
    {
      "id": "N031",
      "name": "确定最终投标报价",
      "type": "normal",
      "status": "active",
      "metadata": {},
      "location": {
        "stageId": "S5",
        "sceneId": "C4"
      },
      "created_at": "2026-07-21T00:00:00.000Z",
      "updated_at": "2026-07-21T00:00:00.000Z",
      "summary": "在中标概率与利润风险之间确定最终报价。",
      "tags": [
        "投标定价决策"
      ],
      "granularityTags": [
        "L0通用模式",
        "L1行业模板",
        "L2参数槽位"
      ],
      "dataVersions": [
        "最小可行版",
        "完整数据版"
      ],
      "objective": "在中标概率、利润目标和下行风险之间取得平衡。",
      "trigger": "进入“投标准备与报价”阶段，且出现与“确定最终投标报价”相关的业务事件。",
      "inputs": [
        "可报价区间",
        "评标权重",
        "竞争强度",
        "战略价值",
        "时间窗口"
      ],
      "options": [
        "按目标价提交",
        "降价提交",
        "分项差异报价",
        "放弃提交"
      ],
      "rules": "以全成本为底座，叠加竞争、资金和价格波动情景。",
      "constraints": "市场价格、合同价格机制和利润底线。",
      "output": "最终报价及决策依据",
      "exceptions": "关键信息不足或约束冲突时，进入补充信息、调整方案或停止决策分支。",
      "next": [
        "进入关系网中的后续决策",
        "将决策结果写入项目决策档案"
      ],
      "l2Slots": [
        "企业目标值",
        "区域参数",
        "客户参数",
        "风险阈值"
      ],
      "capabilities": [
        "概率评估",
        "优化求解",
        "决策解释"
      ],
      "industry": "基建",
      "category": "钢材",
      "enterpriseMode": "销售型供应链企业（无库存、以销定采、供应商直发）",
      "dataMechanism": {
        "requiredData": [],
        "minimumDataset": [],
        "producer": [],
        "holder": [],
        "acquisition": [],
        "sensitivity": "待评估",
        "providerBenefit": "",
        "privacy": "",
        "updateFrequency": "待确定",
        "verification": "",
        "fallback": ""
      },
      "opportunityScore": {
        "decisionValue": 0,
        "willingness": 0,
        "availability": 0,
        "verifiability": 0,
        "aiPotential": 0,
        "notes": ""
      }
    },
    {
      "id": "N032",
      "name": "决定是否锁定采购价格或货源",
      "type": "normal",
      "status": "active",
      "metadata": {},
      "location": {
        "stageId": "S5",
        "sceneId": "C5"
      },
      "created_at": "2026-07-21T00:00:00.000Z",
      "updated_at": "2026-07-21T00:00:00.000Z",
      "summary": "决定投标前是否锁价、锁量或仅保留意向。",
      "tags": [
        "投标定价决策"
      ],
      "granularityTags": [
        "L1行业模板",
        "L2参数槽位"
      ],
      "dataVersions": [
        "最小可行版",
        "完整数据版"
      ],
      "objective": "以可接受的成本、交期和风险获得稳定货源。",
      "trigger": "进入“投标准备与报价”阶段，且出现与“决定是否锁定采购价格或货源”相关的业务事件。",
      "inputs": [
        "报价有效期",
        "钢价趋势",
        "供应商条件",
        "中标概率"
      ],
      "options": [
        "锁价锁量",
        "锁量浮价",
        "意向保供",
        "不锁定"
      ],
      "rules": "从价格、交期、质量、付款和可靠性进行多目标比较。",
      "constraints": "供应可用量、品牌限制、交期和资金条件。",
      "output": "投标前货源锁定方案",
      "exceptions": "关键信息不足或约束冲突时，进入补充信息、调整方案或停止决策分支。",
      "next": [
        "进入关系网中的后续决策",
        "将决策结果写入项目决策档案"
      ],
      "l2Slots": [
        "企业目标值",
        "区域参数",
        "客户参数",
        "风险阈值"
      ],
      "capabilities": [
        "价格趋势分析",
        "风险评估"
      ],
      "industry": "基建",
      "category": "钢材",
      "enterpriseMode": "销售型供应链企业（无库存、以销定采、供应商直发）",
      "dataMechanism": {
        "requiredData": [],
        "minimumDataset": [],
        "producer": [],
        "holder": [],
        "acquisition": [],
        "sensitivity": "待评估",
        "providerBenefit": "",
        "privacy": "",
        "updateFrequency": "待确定",
        "verification": "",
        "fallback": ""
      },
      "opportunityScore": {
        "decisionValue": 0,
        "willingness": 0,
        "availability": 0,
        "verifiability": 0,
        "aiPotential": 0,
        "notes": ""
      }
    },
    {
      "id": "N033",
      "name": "确定账期与支付条件方案",
      "type": "normal",
      "status": "active",
      "metadata": {},
      "location": {
        "stageId": "S5",
        "sceneId": "C7"
      },
      "created_at": "2026-07-21T00:00:00.000Z",
      "updated_at": "2026-07-21T00:00:00.000Z",
      "summary": "确定对客户提出的付款节点、账期和保证金方案。",
      "tags": [
        "投标定价决策"
      ],
      "granularityTags": [
        "L1行业模板",
        "L2参数槽位"
      ],
      "dataVersions": [
        "最小可行版",
        "完整数据版"
      ],
      "objective": "控制账期错配和资金成本，保障项目现金流安全。",
      "trigger": "进入“投标准备与报价”阶段，且出现与“确定账期与支付条件方案”相关的业务事件。",
      "inputs": [
        "客户模板",
        "资金成本",
        "项目现金流",
        "竞争要求"
      ],
      "options": [
        "接受模板",
        "缩短账期",
        "增加预付款",
        "增信后接受"
      ],
      "rules": "按采购、交付、结算和回款节点滚动测算现金流。",
      "constraints": "融资额度、资金成本、客户和供应商账期。",
      "output": "商务支付条件方案",
      "exceptions": "关键信息不足或约束冲突时，进入补充信息、调整方案或停止决策分支。",
      "next": [
        "进入关系网中的后续决策",
        "将决策结果写入项目决策档案"
      ],
      "l2Slots": [
        "企业目标值",
        "区域参数",
        "客户参数",
        "风险阈值"
      ],
      "capabilities": [
        "知识检索",
        "规则判断"
      ],
      "industry": "基建",
      "category": "钢材",
      "enterpriseMode": "销售型供应链企业（无库存、以销定采、供应商直发）",
      "dataMechanism": {
        "requiredData": [],
        "minimumDataset": [],
        "producer": [],
        "holder": [],
        "acquisition": [],
        "sensitivity": "待评估",
        "providerBenefit": "",
        "privacy": "",
        "updateFrequency": "待确定",
        "verification": "",
        "fallback": ""
      },
      "opportunityScore": {
        "decisionValue": 0,
        "willingness": 0,
        "availability": 0,
        "verifiability": 0,
        "aiPotential": 0,
        "notes": ""
      }
    },
    {
      "id": "N034",
      "name": "确定商务与技术偏离项",
      "type": "normal",
      "status": "active",
      "metadata": {},
      "location": {
        "stageId": "S5",
        "sceneId": "C6"
      },
      "created_at": "2026-07-21T00:00:00.000Z",
      "updated_at": "2026-07-21T00:00:00.000Z",
      "summary": "识别无法直接接受的条款并形成澄清或偏离方案。",
      "tags": [
        "投标定价决策"
      ],
      "granularityTags": [
        "L1行业模板",
        "L2参数槽位"
      ],
      "dataVersions": [
        "最小可行版",
        "完整数据版"
      ],
      "objective": "确保购销条件可执行、责任可传导、履约可闭环。",
      "trigger": "进入“投标准备与报价”阶段，且出现与“确定商务与技术偏离项”相关的业务事件。",
      "inputs": [
        "招标文件",
        "标准条款",
        "供货方案",
        "风险清单"
      ],
      "options": [
        "无偏离",
        "提出澄清",
        "明确偏离",
        "放弃投标"
      ],
      "rules": "检查上下游条款一致性并评估变更和违约后果。",
      "constraints": "客户模板、法律红线、现场条件和证据要求。",
      "output": "偏离表和澄清问题",
      "exceptions": "关键信息不足或约束冲突时，进入补充信息、调整方案或停止决策分支。",
      "next": [
        "进入关系网中的后续决策",
        "将决策结果写入项目决策档案"
      ],
      "l2Slots": [
        "企业目标值",
        "区域参数",
        "客户参数",
        "风险阈值"
      ],
      "capabilities": [
        "文档比对",
        "文本生成",
        "条款风险识别"
      ],
      "industry": "基建",
      "category": "钢材",
      "enterpriseMode": "销售型供应链企业（无库存、以销定采、供应商直发）",
      "dataMechanism": {
        "requiredData": [],
        "minimumDataset": [],
        "producer": [],
        "holder": [],
        "acquisition": [],
        "sensitivity": "待评估",
        "providerBenefit": "",
        "privacy": "",
        "updateFrequency": "待确定",
        "verification": "",
        "fallback": ""
      },
      "opportunityScore": {
        "decisionValue": 0,
        "willingness": 0,
        "availability": 0,
        "verifiability": 0,
        "aiPotential": 0,
        "notes": ""
      }
    },
    {
      "id": "N035",
      "name": "决定提交、修订或撤回投标",
      "type": "exception",
      "status": "active",
      "metadata": {},
      "location": {
        "stageId": "S5",
        "sceneId": "C8"
      },
      "created_at": "2026-07-21T00:00:00.000Z",
      "updated_at": "2026-07-21T00:00:00.000Z",
      "summary": "在截止前根据价格、货源和风险变化决定最终动作。",
      "tags": [
        "投标定价决策"
      ],
      "granularityTags": [
        "L1行业模板",
        "L2参数槽位"
      ],
      "dataVersions": [
        "最小可行版",
        "完整数据版"
      ],
      "objective": "尽早识别重大风险并选择成本最优的缓释或退出方式。",
      "trigger": "进入“投标准备与报价”阶段，且出现与“决定提交、修订或撤回投标”相关的业务事件。",
      "inputs": [
        "最新钢价",
        "供应确认",
        "报价版本",
        "客户澄清",
        "风险变化"
      ],
      "options": [
        "按原方案提交",
        "修订提交",
        "撤回",
        "不提交"
      ],
      "rules": "比较继续、调整、协商和退出的预期损失。",
      "constraints": "合同责任、止损阈值、替代资源和处置时效。",
      "output": "最终投标动作",
      "exceptions": "截止前发生重大价格、货源或条款变化时，回到报价、供应或风险节点重新决策。",
      "next": [
        "进入关系网中的后续决策",
        "将决策结果写入项目决策档案"
      ],
      "l2Slots": [
        "企业目标值",
        "区域参数",
        "客户参数",
        "风险阈值"
      ],
      "capabilities": [
        "实时监控",
        "异常预警",
        "规则判断"
      ],
      "industry": "基建",
      "category": "钢材",
      "enterpriseMode": "销售型供应链企业（无库存、以销定采、供应商直发）",
      "dataMechanism": {
        "requiredData": [],
        "minimumDataset": [],
        "producer": [],
        "holder": [],
        "acquisition": [],
        "sensitivity": "待评估",
        "providerBenefit": "",
        "privacy": "",
        "updateFrequency": "待确定",
        "verification": "",
        "fallback": ""
      },
      "opportunityScore": {
        "decisionValue": 0,
        "willingness": 0,
        "availability": 0,
        "verifiability": 0,
        "aiPotential": 0,
        "notes": ""
      }
    },
    {
      "id": "N036",
      "name": "评估中标结果与利润偏差",
      "type": "normal",
      "status": "active",
      "metadata": {},
      "location": {
        "stageId": "S6",
        "sceneId": "C4"
      },
      "created_at": "2026-07-21T00:00:00.000Z",
      "updated_at": "2026-07-21T00:00:00.000Z",
      "summary": "比较中标条件与投标假设，重新评估预计利润和风险。",
      "tags": [
        "中标与合同决策"
      ],
      "granularityTags": [
        "L1行业模板",
        "L2参数槽位"
      ],
      "dataVersions": [
        "最小可行版",
        "完整数据版"
      ],
      "objective": "在中标概率、利润目标和下行风险之间取得平衡。",
      "trigger": "进入“中标与合同”阶段，且出现与“评估中标结果与利润偏差”相关的业务事件。",
      "inputs": [
        "中标通知",
        "最终中标价",
        "最新采购价",
        "实际合同条件"
      ],
      "options": [
        "符合预期",
        "利润收窄",
        "临界亏损",
        "不可承受"
      ],
      "rules": "以全成本为底座，叠加竞争、资金和价格波动情景。",
      "constraints": "市场价格、合同价格机制和利润底线。",
      "output": "中标后利润重估结果",
      "exceptions": "关键信息不足或约束冲突时，进入补充信息、调整方案或停止决策分支。",
      "next": [
        "进入关系网中的后续决策",
        "将决策结果写入项目决策档案"
      ],
      "l2Slots": [
        "企业目标值",
        "区域参数",
        "客户参数",
        "风险阈值"
      ],
      "capabilities": [
        "偏差分析",
        "利润重算"
      ],
      "industry": "基建",
      "category": "钢材",
      "enterpriseMode": "销售型供应链企业（无库存、以销定采、供应商直发）",
      "dataMechanism": {
        "requiredData": [],
        "minimumDataset": [],
        "producer": [],
        "holder": [],
        "acquisition": [],
        "sensitivity": "待评估",
        "providerBenefit": "",
        "privacy": "",
        "updateFrequency": "待确定",
        "verification": "",
        "fallback": ""
      },
      "opportunityScore": {
        "decisionValue": 0,
        "willingness": 0,
        "availability": 0,
        "verifiability": 0,
        "aiPotential": 0,
        "notes": ""
      }
    },
    {
      "id": "N037",
      "name": "决定是否接受中标条件",
      "type": "normal",
      "status": "active",
      "metadata": {},
      "location": {
        "stageId": "S6",
        "sceneId": "C3"
      },
      "created_at": "2026-07-21T00:00:00.000Z",
      "updated_at": "2026-07-21T00:00:00.000Z",
      "summary": "决定接受、协商、限定接受或放弃中标。",
      "tags": [
        "中标与合同决策"
      ],
      "granularityTags": [
        "L1行业模板",
        "L2参数槽位"
      ],
      "dataVersions": [
        "最小可行版",
        "完整数据版"
      ],
      "objective": "提高有效参投率并控制无效投入和低质量中标。",
      "trigger": "进入“中标与合同”阶段，且出现与“决定是否接受中标条件”相关的业务事件。",
      "inputs": [
        "利润重估",
        "合同条件",
        "客户价值",
        "违约或弃标成本"
      ],
      "options": [
        "接受",
        "协商后接受",
        "限定范围接受",
        "放弃"
      ],
      "rules": "综合项目价值、供货能力、利润、资金和风险进行门控判断。",
      "constraints": "截止时间、资质、客户规则和资源可用性。",
      "output": "中标接受结论",
      "exceptions": "关键信息不足或约束冲突时，进入补充信息、调整方案或停止决策分支。",
      "next": [
        "进入关系网中的后续决策",
        "将决策结果写入项目决策档案"
      ],
      "l2Slots": [
        "企业目标值",
        "区域参数",
        "客户参数",
        "风险阈值"
      ],
      "capabilities": [
        "知识检索",
        "规则判断"
      ],
      "industry": "基建",
      "category": "钢材",
      "enterpriseMode": "销售型供应链企业（无库存、以销定采、供应商直发）",
      "dataMechanism": {
        "requiredData": [],
        "minimumDataset": [],
        "producer": [],
        "holder": [],
        "acquisition": [],
        "sensitivity": "待评估",
        "providerBenefit": "",
        "privacy": "",
        "updateFrequency": "待确定",
        "verification": "",
        "fallback": ""
      },
      "opportunityScore": {
        "decisionValue": 0,
        "willingness": 0,
        "availability": 0,
        "verifiability": 0,
        "aiPotential": 0,
        "notes": ""
      }
    },
    {
      "id": "N038",
      "name": "确定销售合同关键条款",
      "type": "normal",
      "status": "active",
      "metadata": {},
      "location": {
        "stageId": "S6",
        "sceneId": "C6"
      },
      "created_at": "2026-07-21T00:00:00.000Z",
      "updated_at": "2026-07-21T00:00:00.000Z",
      "summary": "确定价格机制、数量、交付、验收、结算、变更和违约条款。",
      "tags": [
        "中标与合同决策"
      ],
      "granularityTags": [
        "L1行业模板",
        "L2参数槽位"
      ],
      "dataVersions": [
        "最小可行版",
        "完整数据版"
      ],
      "objective": "确保购销条件可执行、责任可传导、履约可闭环。",
      "trigger": "进入“中标与合同”阶段，且出现与“确定销售合同关键条款”相关的业务事件。",
      "inputs": [
        "招标承诺",
        "中标通知",
        "客户合同文本",
        "风险清单"
      ],
      "options": [
        "直接签署",
        "修改后签署",
        "附补充协议",
        "不签署"
      ],
      "rules": "检查上下游条款一致性并评估变更和违约后果。",
      "constraints": "客户模板、法律红线、现场条件和证据要求。",
      "output": "销售合同定稿方案",
      "exceptions": "关键信息不足或约束冲突时，进入补充信息、调整方案或停止决策分支。",
      "next": [
        "进入关系网中的后续决策",
        "将决策结果写入项目决策档案"
      ],
      "l2Slots": [
        "企业目标值",
        "区域参数",
        "客户参数",
        "风险阈值"
      ],
      "capabilities": [
        "合同审查",
        "条款生成",
        "一致性校验"
      ],
      "industry": "基建",
      "category": "钢材",
      "enterpriseMode": "销售型供应链企业（无库存、以销定采、供应商直发）",
      "dataMechanism": {
        "requiredData": [],
        "minimumDataset": [],
        "producer": [],
        "holder": [],
        "acquisition": [],
        "sensitivity": "待评估",
        "providerBenefit": "",
        "privacy": "",
        "updateFrequency": "待确定",
        "verification": "",
        "fallback": ""
      },
      "opportunityScore": {
        "decisionValue": 0,
        "willingness": 0,
        "availability": 0,
        "verifiability": 0,
        "aiPotential": 0,
        "notes": ""
      }
    },
    {
      "id": "N039",
      "name": "确定购销合同联动机制",
      "type": "normal",
      "status": "active",
      "metadata": {},
      "location": {
        "stageId": "S6",
        "sceneId": "C6"
      },
      "created_at": "2026-07-21T00:00:00.000Z",
      "updated_at": "2026-07-21T00:00:00.000Z",
      "summary": "让采购合同在规格、数量、交期、质量和责任上匹配销售合同。",
      "tags": [
        "中标与合同决策"
      ],
      "granularityTags": [
        "L1行业模板",
        "L2参数槽位"
      ],
      "dataVersions": [
        "最小可行版",
        "完整数据版"
      ],
      "objective": "确保购销条件可执行、责任可传导、履约可闭环。",
      "trigger": "进入“中标与合同”阶段，且出现与“确定购销合同联动机制”相关的业务事件。",
      "inputs": [
        "销售合同",
        "供应方案",
        "供应商报价",
        "直发责任"
      ],
      "options": [
        "完全背靠背",
        "部分联动",
        "风险留存",
        "更换供应商"
      ],
      "rules": "检查上下游条款一致性并评估变更和违约后果。",
      "constraints": "客户模板、法律红线、现场条件和证据要求。",
      "output": "购销联动条款清单",
      "exceptions": "关键信息不足或约束冲突时，进入补充信息、调整方案或停止决策分支。",
      "next": [
        "进入关系网中的后续决策",
        "将决策结果写入项目决策档案"
      ],
      "l2Slots": [
        "企业目标值",
        "区域参数",
        "客户参数",
        "风险阈值"
      ],
      "capabilities": [
        "知识检索",
        "规则判断"
      ],
      "industry": "基建",
      "category": "钢材",
      "enterpriseMode": "销售型供应链企业（无库存、以销定采、供应商直发）",
      "dataMechanism": {
        "requiredData": [],
        "minimumDataset": [],
        "producer": [],
        "holder": [],
        "acquisition": [],
        "sensitivity": "待评估",
        "providerBenefit": "",
        "privacy": "",
        "updateFrequency": "待确定",
        "verification": "",
        "fallback": ""
      },
      "opportunityScore": {
        "decisionValue": 0,
        "willingness": 0,
        "availability": 0,
        "verifiability": 0,
        "aiPotential": 0,
        "notes": ""
      }
    },
    {
      "id": "N040",
      "name": "决定采购前价格敞口管理方式",
      "type": "normal",
      "status": "active",
      "metadata": {},
      "location": {
        "stageId": "S6",
        "sceneId": "C8"
      },
      "created_at": "2026-07-21T00:00:00.000Z",
      "updated_at": "2026-07-21T00:00:00.000Z",
      "summary": "处理中标后尚未采购期间的钢价波动风险。",
      "tags": [
        "中标与合同决策"
      ],
      "granularityTags": [
        "L1行业模板",
        "L2参数槽位"
      ],
      "dataVersions": [
        "最小可行版",
        "完整数据版"
      ],
      "objective": "尽早识别重大风险并选择成本最优的缓释或退出方式。",
      "trigger": "进入“中标与合同”阶段，且出现与“决定采购前价格敞口管理方式”相关的业务事件。",
      "inputs": [
        "采购窗口",
        "钢价趋势",
        "合同调价机制",
        "供应锁定状态"
      ],
      "options": [
        "立即采购",
        "分批采购",
        "协商锁价",
        "承担敞口"
      ],
      "rules": "比较继续、调整、协商和退出的预期损失。",
      "constraints": "合同责任、止损阈值、替代资源和处置时效。",
      "output": "价格敞口处置方案",
      "exceptions": "关键信息不足或约束冲突时，进入补充信息、调整方案或停止决策分支。",
      "next": [
        "进入关系网中的后续决策",
        "将决策结果写入项目决策档案"
      ],
      "l2Slots": [
        "企业目标值",
        "区域参数",
        "客户参数",
        "风险阈值"
      ],
      "capabilities": [
        "行情监控",
        "情景模拟",
        "风险预警"
      ],
      "industry": "基建",
      "category": "钢材",
      "enterpriseMode": "销售型供应链企业（无库存、以销定采、供应商直发）",
      "dataMechanism": {
        "requiredData": [],
        "minimumDataset": [],
        "producer": [],
        "holder": [],
        "acquisition": [],
        "sensitivity": "待评估",
        "providerBenefit": "",
        "privacy": "",
        "updateFrequency": "待确定",
        "verification": "",
        "fallback": ""
      },
      "opportunityScore": {
        "decisionValue": 0,
        "willingness": 0,
        "availability": 0,
        "verifiability": 0,
        "aiPotential": 0,
        "notes": ""
      }
    },
    {
      "id": "N041",
      "name": "更新项目资金与信用占用计划",
      "type": "normal",
      "status": "active",
      "metadata": {},
      "location": {
        "stageId": "S6",
        "sceneId": "C7"
      },
      "created_at": "2026-07-21T00:00:00.000Z",
      "updated_at": "2026-07-21T00:00:00.000Z",
      "summary": "根据最终合同和采购条件更新资金峰值与信用占用。",
      "tags": [
        "中标与合同决策"
      ],
      "granularityTags": [
        "L1行业模板",
        "L2参数槽位"
      ],
      "dataVersions": [
        "最小可行版",
        "完整数据版"
      ],
      "objective": "控制账期错配和资金成本，保障项目现金流安全。",
      "trigger": "进入“中标与合同”阶段，且出现与“更新项目资金与信用占用计划”相关的业务事件。",
      "inputs": [
        "销售账期",
        "采购账期",
        "交货计划",
        "保证金",
        "融资额度"
      ],
      "options": [
        "按计划投入",
        "调整批次",
        "申请融资",
        "调整合同条件"
      ],
      "rules": "按采购、交付、结算和回款节点滚动测算现金流。",
      "constraints": "融资额度、资金成本、客户和供应商账期。",
      "output": "项目资金计划和额度占用",
      "exceptions": "关键信息不足或约束冲突时，进入补充信息、调整方案或停止决策分支。",
      "next": [
        "进入关系网中的后续决策",
        "将决策结果写入项目决策档案"
      ],
      "l2Slots": [
        "企业目标值",
        "区域参数",
        "客户参数",
        "风险阈值"
      ],
      "capabilities": [
        "知识检索",
        "规则判断"
      ],
      "industry": "基建",
      "category": "钢材",
      "enterpriseMode": "销售型供应链企业（无库存、以销定采、供应商直发）",
      "dataMechanism": {
        "requiredData": [],
        "minimumDataset": [],
        "producer": [],
        "holder": [],
        "acquisition": [],
        "sensitivity": "待评估",
        "providerBenefit": "",
        "privacy": "",
        "updateFrequency": "待确定",
        "verification": "",
        "fallback": ""
      },
      "opportunityScore": {
        "decisionValue": 0,
        "willingness": 0,
        "availability": 0,
        "verifiability": 0,
        "aiPotential": 0,
        "notes": ""
      }
    },
    {
      "id": "N042",
      "name": "选择最终供应商",
      "type": "normal",
      "status": "active",
      "metadata": {},
      "location": {
        "stageId": "S7",
        "sceneId": "C5"
      },
      "created_at": "2026-07-21T00:00:00.000Z",
      "updated_at": "2026-07-21T00:00:00.000Z",
      "summary": "在价格、交期、质量、品牌、付款条件和可靠性之间选择供应商。",
      "tags": [
        "采购组织决策"
      ],
      "granularityTags": [
        "L0通用模式",
        "L1行业模板",
        "L2参数槽位"
      ],
      "dataVersions": [
        "最小可行版",
        "完整数据版"
      ],
      "objective": "以可接受的成本、交期和风险获得稳定货源。",
      "trigger": "进入“采购与履约”阶段，且出现与“选择最终供应商”相关的业务事件。",
      "inputs": [
        "供应商报价",
        "库存与产能",
        "交期",
        "质量记录",
        "付款条件",
        "信用"
      ],
      "options": [
        "单一供应商",
        "主备供应商",
        "多家分配",
        "重新寻源"
      ],
      "rules": "从价格、交期、质量、付款和可靠性进行多目标比较。",
      "constraints": "供应可用量、品牌限制、交期和资金条件。",
      "output": "供应商选择和分配方案",
      "exceptions": "关键信息不足或约束冲突时，进入补充信息、调整方案或停止决策分支。",
      "next": [
        "进入关系网中的后续决策",
        "将决策结果写入项目决策档案"
      ],
      "l2Slots": [
        "企业目标值",
        "区域参数",
        "客户参数",
        "风险阈值"
      ],
      "capabilities": [
        "供应商评分",
        "多目标优化",
        "决策解释"
      ],
      "industry": "基建",
      "category": "钢材",
      "enterpriseMode": "销售型供应链企业（无库存、以销定采、供应商直发）",
      "dataMechanism": {
        "requiredData": [],
        "minimumDataset": [],
        "producer": [],
        "holder": [],
        "acquisition": [],
        "sensitivity": "待评估",
        "providerBenefit": "",
        "privacy": "",
        "updateFrequency": "待确定",
        "verification": "",
        "fallback": ""
      },
      "opportunityScore": {
        "decisionValue": 0,
        "willingness": 0,
        "availability": 0,
        "verifiability": 0,
        "aiPotential": 0,
        "notes": ""
      }
    },
    {
      "id": "N043",
      "name": "确定采购时点与批次",
      "type": "normal",
      "status": "active",
      "metadata": {},
      "location": {
        "stageId": "S7",
        "sceneId": "C5"
      },
      "created_at": "2026-07-21T00:00:00.000Z",
      "updated_at": "2026-07-21T00:00:00.000Z",
      "summary": "结合交付计划、钢价走势和资金安排确定采购节奏。",
      "tags": [
        "采购组织决策"
      ],
      "granularityTags": [
        "L1行业模板",
        "L2参数槽位"
      ],
      "dataVersions": [
        "最小可行版",
        "完整数据版"
      ],
      "objective": "以可接受的成本、交期和风险获得稳定货源。",
      "trigger": "进入“采购与履约”阶段，且出现与“确定采购时点与批次”相关的业务事件。",
      "inputs": [
        "交付计划",
        "钢价趋势",
        "供应可用量",
        "资金计划"
      ],
      "options": [
        "一次采购",
        "分批采购",
        "滚动采购",
        "延后采购"
      ],
      "rules": "从价格、交期、质量、付款和可靠性进行多目标比较。",
      "constraints": "供应可用量、品牌限制、交期和资金条件。",
      "output": "采购时间与批次计划",
      "exceptions": "关键信息不足或约束冲突时，进入补充信息、调整方案或停止决策分支。",
      "next": [
        "进入关系网中的后续决策",
        "将决策结果写入项目决策档案"
      ],
      "l2Slots": [
        "企业目标值",
        "区域参数",
        "客户参数",
        "风险阈值"
      ],
      "capabilities": [
        "价格预测",
        "批次优化"
      ],
      "industry": "基建",
      "category": "钢材",
      "enterpriseMode": "销售型供应链企业（无库存、以销定采、供应商直发）",
      "dataMechanism": {
        "requiredData": [],
        "minimumDataset": [],
        "producer": [],
        "holder": [],
        "acquisition": [],
        "sensitivity": "待评估",
        "providerBenefit": "",
        "privacy": "",
        "updateFrequency": "待确定",
        "verification": "",
        "fallback": ""
      },
      "opportunityScore": {
        "decisionValue": 0,
        "willingness": 0,
        "availability": 0,
        "verifiability": 0,
        "aiPotential": 0,
        "notes": ""
      }
    },
    {
      "id": "N044",
      "name": "确定采购价格与付款条件",
      "type": "normal",
      "status": "active",
      "metadata": {},
      "location": {
        "stageId": "S7",
        "sceneId": "C4"
      },
      "created_at": "2026-07-21T00:00:00.000Z",
      "updated_at": "2026-07-21T00:00:00.000Z",
      "summary": "确定采购成交价、结算方式、账期和附加费用。",
      "tags": [
        "采购组织决策"
      ],
      "granularityTags": [
        "L1行业模板",
        "L2参数槽位"
      ],
      "dataVersions": [
        "最小可行版",
        "完整数据版"
      ],
      "objective": "在中标概率、利润目标和下行风险之间取得平衡。",
      "trigger": "进入“采购与履约”阶段，且出现与“确定采购价格与付款条件”相关的业务事件。",
      "inputs": [
        "供应报价",
        "市场基准",
        "运输费用",
        "付款条件",
        "采购量"
      ],
      "options": [
        "固定价",
        "浮动价",
        "分批定价",
        "议价后成交"
      ],
      "rules": "以全成本为底座，叠加竞争、资金和价格波动情景。",
      "constraints": "市场价格、合同价格机制和利润底线。",
      "output": "采购成交条件",
      "exceptions": "关键信息不足或约束冲突时，进入补充信息、调整方案或停止决策分支。",
      "next": [
        "进入关系网中的后续决策",
        "将决策结果写入项目决策档案"
      ],
      "l2Slots": [
        "企业目标值",
        "区域参数",
        "客户参数",
        "风险阈值"
      ],
      "capabilities": [
        "市场比价",
        "议价辅助",
        "成本测算"
      ],
      "industry": "基建",
      "category": "钢材",
      "enterpriseMode": "销售型供应链企业（无库存、以销定采、供应商直发）",
      "dataMechanism": {
        "requiredData": [],
        "minimumDataset": [],
        "producer": [],
        "holder": [],
        "acquisition": [],
        "sensitivity": "待评估",
        "providerBenefit": "",
        "privacy": "",
        "updateFrequency": "待确定",
        "verification": "",
        "fallback": ""
      },
      "opportunityScore": {
        "decisionValue": 0,
        "willingness": 0,
        "availability": 0,
        "verifiability": 0,
        "aiPotential": 0,
        "notes": ""
      }
    },
    {
      "id": "N045",
      "name": "确定供应商直发交付方案",
      "type": "normal",
      "status": "active",
      "metadata": {},
      "location": {
        "stageId": "S7",
        "sceneId": "C6"
      },
      "created_at": "2026-07-21T00:00:00.000Z",
      "updated_at": "2026-07-21T00:00:00.000Z",
      "summary": "确定发货地、运输方式、到货窗口、现场接收和凭证链。",
      "tags": [
        "直发履约与异常"
      ],
      "granularityTags": [
        "L1行业模板",
        "L2参数槽位"
      ],
      "dataVersions": [
        "最小可行版",
        "完整数据版"
      ],
      "objective": "确保购销条件可执行、责任可传导、履约可闭环。",
      "trigger": "进入“采购与履约”阶段，且出现与“确定供应商直发交付方案”相关的业务事件。",
      "inputs": [
        "项目地址",
        "交期",
        "供应商发货能力",
        "承运资源",
        "现场条件"
      ],
      "options": [
        "单点直发",
        "多源分批直发",
        "中转后直发",
        "调整交期"
      ],
      "rules": "检查上下游条款一致性并评估变更和违约后果。",
      "constraints": "客户模板、法律红线、现场条件和证据要求。",
      "output": "直发交付计划",
      "exceptions": "关键信息不足或约束冲突时，进入补充信息、调整方案或停止决策分支。",
      "next": [
        "进入关系网中的后续决策",
        "将决策结果写入项目决策档案"
      ],
      "l2Slots": [
        "企业目标值",
        "区域参数",
        "客户参数",
        "风险阈值"
      ],
      "capabilities": [
        "路径规划",
        "计划生成",
        "约束校验"
      ],
      "industry": "基建",
      "category": "钢材",
      "enterpriseMode": "销售型供应链企业（无库存、以销定采、供应商直发）",
      "dataMechanism": {
        "requiredData": [],
        "minimumDataset": [],
        "producer": [],
        "holder": [],
        "acquisition": [],
        "sensitivity": "待评估",
        "providerBenefit": "",
        "privacy": "",
        "updateFrequency": "待确定",
        "verification": "",
        "fallback": ""
      },
      "opportunityScore": {
        "decisionValue": 0,
        "willingness": 0,
        "availability": 0,
        "verifiability": 0,
        "aiPotential": 0,
        "notes": ""
      }
    },
    {
      "id": "N046",
      "name": "确定发运顺序与项目分配",
      "type": "normal",
      "status": "active",
      "metadata": {},
      "location": {
        "stageId": "S7",
        "sceneId": "C5"
      },
      "created_at": "2026-07-21T00:00:00.000Z",
      "updated_at": "2026-07-21T00:00:00.000Z",
      "summary": "在多批次、多项目或供应不足时分配可用货源。",
      "tags": [
        "直发履约与异常"
      ],
      "granularityTags": [
        "L1行业模板",
        "L2参数槽位"
      ],
      "dataVersions": [
        "最小可行版",
        "完整数据版"
      ],
      "objective": "以可接受的成本、交期和风险获得稳定货源。",
      "trigger": "进入“采购与履约”阶段，且出现与“确定发运顺序与项目分配”相关的业务事件。",
      "inputs": [
        "项目优先级",
        "客户要求",
        "可用货源",
        "违约影响"
      ],
      "options": [
        "按交期优先",
        "按客户优先",
        "按利润优先",
        "均衡分配"
      ],
      "rules": "从价格、交期、质量、付款和可靠性进行多目标比较。",
      "constraints": "供应可用量、品牌限制、交期和资金条件。",
      "output": "发运与货源分配方案",
      "exceptions": "关键信息不足或约束冲突时，进入补充信息、调整方案或停止决策分支。",
      "next": [
        "进入关系网中的后续决策",
        "将决策结果写入项目决策档案"
      ],
      "l2Slots": [
        "企业目标值",
        "区域参数",
        "客户参数",
        "风险阈值"
      ],
      "capabilities": [
        "资源分配",
        "优化求解"
      ],
      "industry": "基建",
      "category": "钢材",
      "enterpriseMode": "销售型供应链企业（无库存、以销定采、供应商直发）",
      "dataMechanism": {
        "requiredData": [],
        "minimumDataset": [],
        "producer": [],
        "holder": [],
        "acquisition": [],
        "sensitivity": "待评估",
        "providerBenefit": "",
        "privacy": "",
        "updateFrequency": "待确定",
        "verification": "",
        "fallback": ""
      },
      "opportunityScore": {
        "decisionValue": 0,
        "willingness": 0,
        "availability": 0,
        "verifiability": 0,
        "aiPotential": 0,
        "notes": ""
      }
    },
    {
      "id": "N047",
      "name": "处置供应商无法供货或货源不足",
      "type": "exception",
      "status": "active",
      "metadata": {},
      "location": {
        "stageId": "S7",
        "sceneId": "C8"
      },
      "created_at": "2026-07-21T00:00:00.000Z",
      "updated_at": "2026-07-21T00:00:00.000Z",
      "summary": "在供应商失约或市场缺货时重新组织货源。",
      "tags": [
        "直发履约与异常"
      ],
      "granularityTags": [
        "L1行业模板",
        "L2参数槽位"
      ],
      "dataVersions": [
        "最小可行版",
        "完整数据版"
      ],
      "objective": "尽早识别重大风险并选择成本最优的缓释或退出方式。",
      "trigger": "进入“采购与履约”阶段，且出现与“处置供应商无法供货或货源不足”相关的业务事件。",
      "inputs": [
        "缺口规格数量",
        "备选供应商",
        "替代品牌",
        "客户允许范围"
      ],
      "options": [
        "启用备选",
        "多源拼单",
        "替代规格协商",
        "延迟或退出"
      ],
      "rules": "比较继续、调整、协商和退出的预期损失。",
      "constraints": "合同责任、止损阈值、替代资源和处置时效。",
      "output": "应急供货方案",
      "exceptions": "主供资源失效时，返回供应商选择和采购条件节点重新决策。",
      "next": [
        "进入关系网中的后续决策",
        "将决策结果写入项目决策档案"
      ],
      "l2Slots": [
        "企业目标值",
        "区域参数",
        "客户参数",
        "风险阈值"
      ],
      "capabilities": [
        "异常检测",
        "快速寻源",
        "方案生成"
      ],
      "industry": "基建",
      "category": "钢材",
      "enterpriseMode": "销售型供应链企业（无库存、以销定采、供应商直发）",
      "dataMechanism": {
        "requiredData": [],
        "minimumDataset": [],
        "producer": [],
        "holder": [],
        "acquisition": [],
        "sensitivity": "待评估",
        "providerBenefit": "",
        "privacy": "",
        "updateFrequency": "待确定",
        "verification": "",
        "fallback": ""
      },
      "opportunityScore": {
        "decisionValue": 0,
        "willingness": 0,
        "availability": 0,
        "verifiability": 0,
        "aiPotential": 0,
        "notes": ""
      }
    },
    {
      "id": "N048",
      "name": "处置钢价上涨与购销倒挂",
      "type": "exception",
      "status": "active",
      "metadata": {},
      "location": {
        "stageId": "S7",
        "sceneId": "C8"
      },
      "created_at": "2026-07-21T00:00:00.000Z",
      "updated_at": "2026-07-21T00:00:00.000Z",
      "summary": "处理中标后采购价格上涨造成的利润收窄或亏损。",
      "tags": [
        "直发履约与异常"
      ],
      "granularityTags": [
        "L1行业模板",
        "L2参数槽位"
      ],
      "dataVersions": [
        "最小可行版",
        "完整数据版"
      ],
      "objective": "尽早识别重大风险并选择成本最优的缓释或退出方式。",
      "trigger": "进入“采购与履约”阶段，且出现与“处置钢价上涨与购销倒挂”相关的业务事件。",
      "inputs": [
        "最新钢价",
        "合同调价条款",
        "未采购数量",
        "违约成本"
      ],
      "options": [
        "立即锁价",
        "协商调价",
        "优化货源与批次",
        "止损退出"
      ],
      "rules": "比较继续、调整、协商和退出的预期损失。",
      "constraints": "合同责任、止损阈值、替代资源和处置时效。",
      "output": "价格异常处置方案",
      "exceptions": "预计利润跌破阈值时，重新评估采购、交付、合同协商和退出方案。",
      "next": [
        "进入关系网中的后续决策",
        "将决策结果写入项目决策档案"
      ],
      "l2Slots": [
        "企业目标值",
        "区域参数",
        "客户参数",
        "风险阈值"
      ],
      "capabilities": [
        "行情监控",
        "利润预警",
        "情景模拟"
      ],
      "industry": "基建",
      "category": "钢材",
      "enterpriseMode": "销售型供应链企业（无库存、以销定采、供应商直发）",
      "dataMechanism": {
        "requiredData": [],
        "minimumDataset": [],
        "producer": [],
        "holder": [],
        "acquisition": [],
        "sensitivity": "待评估",
        "providerBenefit": "",
        "privacy": "",
        "updateFrequency": "待确定",
        "verification": "",
        "fallback": ""
      },
      "opportunityScore": {
        "decisionValue": 0,
        "willingness": 0,
        "availability": 0,
        "verifiability": 0,
        "aiPotential": 0,
        "notes": ""
      }
    },
    {
      "id": "N049",
      "name": "处置延期、质量不符或拒收",
      "type": "exception",
      "status": "active",
      "metadata": {},
      "location": {
        "stageId": "S7",
        "sceneId": "C8"
      },
      "created_at": "2026-07-21T00:00:00.000Z",
      "updated_at": "2026-07-21T00:00:00.000Z",
      "summary": "处理交付延迟、材质或规格不符、现场拒收等异常。",
      "tags": [
        "直发履约与异常"
      ],
      "granularityTags": [
        "L1行业模板",
        "L2参数槽位"
      ],
      "dataVersions": [
        "最小可行版",
        "完整数据版"
      ],
      "objective": "尽早识别重大风险并选择成本最优的缓释或退出方式。",
      "trigger": "进入“采购与履约”阶段，且出现与“处置延期、质量不符或拒收”相关的业务事件。",
      "inputs": [
        "发运记录",
        "质保书",
        "验收结果",
        "合同责任",
        "替代资源"
      ],
      "options": [
        "补发换货",
        "返工整改",
        "折价接受",
        "索赔追责"
      ],
      "rules": "比较继续、调整、协商和退出的预期损失。",
      "constraints": "合同责任、止损阈值、替代资源和处置时效。",
      "output": "履约异常处置结论",
      "exceptions": "关键信息不足或约束冲突时，进入补充信息、调整方案或停止决策分支。",
      "next": [
        "进入关系网中的后续决策",
        "将决策结果写入项目决策档案"
      ],
      "l2Slots": [
        "企业目标值",
        "区域参数",
        "客户参数",
        "风险阈值"
      ],
      "capabilities": [
        "证据归集",
        "责任判断",
        "方案生成"
      ],
      "industry": "基建",
      "category": "钢材",
      "enterpriseMode": "销售型供应链企业（无库存、以销定采、供应商直发）",
      "dataMechanism": {
        "requiredData": [],
        "minimumDataset": [],
        "producer": [],
        "holder": [],
        "acquisition": [],
        "sensitivity": "待评估",
        "providerBenefit": "",
        "privacy": "",
        "updateFrequency": "待确定",
        "verification": "",
        "fallback": ""
      },
      "opportunityScore": {
        "decisionValue": 0,
        "willingness": 0,
        "availability": 0,
        "verifiability": 0,
        "aiPotential": 0,
        "notes": ""
      }
    },
    {
      "id": "N050",
      "name": "决定是否接受客户需求变更",
      "type": "exception",
      "status": "active",
      "metadata": {},
      "location": {
        "stageId": "S7",
        "sceneId": "C6"
      },
      "created_at": "2026-07-21T00:00:00.000Z",
      "updated_at": "2026-07-21T00:00:00.000Z",
      "summary": "判断数量、规格、交期或地点变化是否可接受及如何调价。",
      "tags": [
        "直发履约与异常"
      ],
      "granularityTags": [
        "L1行业模板",
        "L2参数槽位"
      ],
      "dataVersions": [
        "最小可行版",
        "完整数据版"
      ],
      "objective": "确保购销条件可执行、责任可传导、履约可闭环。",
      "trigger": "进入“采购与履约”阶段，且出现与“决定是否接受客户需求变更”相关的业务事件。",
      "inputs": [
        "变更请求",
        "已采购量",
        "新增成本",
        "合同变更机制"
      ],
      "options": [
        "无条件接受",
        "调价后接受",
        "部分接受",
        "拒绝"
      ],
      "rules": "检查上下游条款一致性并评估变更和违约后果。",
      "constraints": "客户模板、法律红线、现场条件和证据要求。",
      "output": "变更接受结论与补充协议",
      "exceptions": "关键信息不足或约束冲突时，进入补充信息、调整方案或停止决策分支。",
      "next": [
        "进入关系网中的后续决策",
        "将决策结果写入项目决策档案"
      ],
      "l2Slots": [
        "企业目标值",
        "区域参数",
        "客户参数",
        "风险阈值"
      ],
      "capabilities": [
        "变更影响分析",
        "成本重算",
        "条款生成"
      ],
      "industry": "基建",
      "category": "钢材",
      "enterpriseMode": "销售型供应链企业（无库存、以销定采、供应商直发）",
      "dataMechanism": {
        "requiredData": [],
        "minimumDataset": [],
        "producer": [],
        "holder": [],
        "acquisition": [],
        "sensitivity": "待评估",
        "providerBenefit": "",
        "privacy": "",
        "updateFrequency": "待确定",
        "verification": "",
        "fallback": ""
      },
      "opportunityScore": {
        "decisionValue": 0,
        "willingness": 0,
        "availability": 0,
        "verifiability": 0,
        "aiPotential": 0,
        "notes": ""
      }
    },
    {
      "id": "N051",
      "name": "确定计量、结算与开票依据",
      "type": "normal",
      "status": "active",
      "metadata": {},
      "location": {
        "stageId": "S8",
        "sceneId": "C6"
      },
      "created_at": "2026-07-21T00:00:00.000Z",
      "updated_at": "2026-07-21T00:00:00.000Z",
      "summary": "确定以发货、签收、验收或对账结果作为结算依据。",
      "tags": [
        "结算回款决策"
      ],
      "granularityTags": [
        "L1行业模板",
        "L2参数槽位"
      ],
      "dataVersions": [
        "最小可行版",
        "完整数据版"
      ],
      "objective": "确保购销条件可执行、责任可传导、履约可闭环。",
      "trigger": "进入“结算与回款”阶段，且出现与“确定计量、结算与开票依据”相关的业务事件。",
      "inputs": [
        "合同条款",
        "签收单",
        "验收单",
        "磅差记录",
        "对账单"
      ],
      "options": [
        "按签收结算",
        "按验收结算",
        "差异调整后结算",
        "暂缓结算"
      ],
      "rules": "检查上下游条款一致性并评估变更和违约后果。",
      "constraints": "客户模板、法律红线、现场条件和证据要求。",
      "output": "结算数量和开票依据",
      "exceptions": "关键信息不足或约束冲突时，进入补充信息、调整方案或停止决策分支。",
      "next": [
        "进入关系网中的后续决策",
        "将决策结果写入项目决策档案"
      ],
      "l2Slots": [
        "企业目标值",
        "区域参数",
        "客户参数",
        "风险阈值"
      ],
      "capabilities": [
        "单据核验",
        "差异检测"
      ],
      "industry": "基建",
      "category": "钢材",
      "enterpriseMode": "销售型供应链企业（无库存、以销定采、供应商直发）",
      "dataMechanism": {
        "requiredData": [],
        "minimumDataset": [],
        "producer": [],
        "holder": [],
        "acquisition": [],
        "sensitivity": "待评估",
        "providerBenefit": "",
        "privacy": "",
        "updateFrequency": "待确定",
        "verification": "",
        "fallback": ""
      },
      "opportunityScore": {
        "decisionValue": 0,
        "willingness": 0,
        "availability": 0,
        "verifiability": 0,
        "aiPotential": 0,
        "notes": ""
      }
    },
    {
      "id": "N052",
      "name": "安排供应商付款时点",
      "type": "normal",
      "status": "active",
      "metadata": {},
      "location": {
        "stageId": "S8",
        "sceneId": "C7"
      },
      "created_at": "2026-07-21T00:00:00.000Z",
      "updated_at": "2026-07-21T00:00:00.000Z",
      "summary": "在合同义务、客户回款和资金成本之间安排付款。",
      "tags": [
        "结算回款决策"
      ],
      "granularityTags": [
        "L1行业模板",
        "L2参数槽位"
      ],
      "dataVersions": [
        "最小可行版",
        "完整数据版"
      ],
      "objective": "控制账期错配和资金成本，保障项目现金流安全。",
      "trigger": "进入“结算与回款”阶段，且出现与“安排供应商付款时点”相关的业务事件。",
      "inputs": [
        "采购合同",
        "到货验收",
        "供应商账期",
        "可用资金",
        "客户回款状态"
      ],
      "options": [
        "按期付款",
        "提前付款换价",
        "协商延期",
        "融资支付"
      ],
      "rules": "按采购、交付、结算和回款节点滚动测算现金流。",
      "constraints": "融资额度、资金成本、客户和供应商账期。",
      "output": "供应商付款计划",
      "exceptions": "关键信息不足或约束冲突时，进入补充信息、调整方案或停止决策分支。",
      "next": [
        "进入关系网中的后续决策",
        "将决策结果写入项目决策档案"
      ],
      "l2Slots": [
        "企业目标值",
        "区域参数",
        "客户参数",
        "风险阈值"
      ],
      "capabilities": [
        "现金流预测",
        "付款优化"
      ],
      "industry": "基建",
      "category": "钢材",
      "enterpriseMode": "销售型供应链企业（无库存、以销定采、供应商直发）",
      "dataMechanism": {
        "requiredData": [],
        "minimumDataset": [],
        "producer": [],
        "holder": [],
        "acquisition": [],
        "sensitivity": "待评估",
        "providerBenefit": "",
        "privacy": "",
        "updateFrequency": "待确定",
        "verification": "",
        "fallback": ""
      },
      "opportunityScore": {
        "decisionValue": 0,
        "willingness": 0,
        "availability": 0,
        "verifiability": 0,
        "aiPotential": 0,
        "notes": ""
      }
    },
    {
      "id": "N053",
      "name": "安排客户回款与催收策略",
      "type": "normal",
      "status": "active",
      "metadata": {},
      "location": {
        "stageId": "S8",
        "sceneId": "C7"
      },
      "created_at": "2026-07-21T00:00:00.000Z",
      "updated_at": "2026-07-21T00:00:00.000Z",
      "summary": "根据合同节点、客户组织和逾期风险确定回款动作。",
      "tags": [
        "结算回款决策"
      ],
      "granularityTags": [
        "L0通用模式",
        "L1行业模板",
        "L2参数槽位"
      ],
      "dataVersions": [
        "最小可行版",
        "完整数据版"
      ],
      "objective": "控制账期错配和资金成本，保障项目现金流安全。",
      "trigger": "进入“结算与回款”阶段，且出现与“安排客户回款与催收策略”相关的业务事件。",
      "inputs": [
        "销售合同",
        "开票状态",
        "验收状态",
        "客户付款流程",
        "历史回款"
      ],
      "options": [
        "正常提醒",
        "关键节点催收",
        "升级协调",
        "暂停新增业务"
      ],
      "rules": "按采购、交付、结算和回款节点滚动测算现金流。",
      "constraints": "融资额度、资金成本、客户和供应商账期。",
      "output": "回款计划与催收动作",
      "exceptions": "关键信息不足或约束冲突时，进入补充信息、调整方案或停止决策分支。",
      "next": [
        "进入关系网中的后续决策",
        "将决策结果写入项目决策档案"
      ],
      "l2Slots": [
        "企业目标值",
        "区域参数",
        "客户参数",
        "风险阈值"
      ],
      "capabilities": [
        "回款预测",
        "任务编排",
        "风险预警"
      ],
      "industry": "基建",
      "category": "钢材",
      "enterpriseMode": "销售型供应链企业（无库存、以销定采、供应商直发）",
      "dataMechanism": {
        "requiredData": [],
        "minimumDataset": [],
        "producer": [],
        "holder": [],
        "acquisition": [],
        "sensitivity": "待评估",
        "providerBenefit": "",
        "privacy": "",
        "updateFrequency": "待确定",
        "verification": "",
        "fallback": ""
      },
      "opportunityScore": {
        "decisionValue": 0,
        "willingness": 0,
        "availability": 0,
        "verifiability": 0,
        "aiPotential": 0,
        "notes": ""
      }
    },
    {
      "id": "N054",
      "name": "决定是否融资或资金调剂",
      "type": "normal",
      "status": "active",
      "metadata": {},
      "location": {
        "stageId": "S8",
        "sceneId": "C7"
      },
      "created_at": "2026-07-21T00:00:00.000Z",
      "updated_at": "2026-07-21T00:00:00.000Z",
      "summary": "在账期错配或回款延迟时决定融资和内部资金安排。",
      "tags": [
        "结算回款决策"
      ],
      "granularityTags": [
        "L1行业模板",
        "L2参数槽位"
      ],
      "dataVersions": [
        "最小可行版",
        "完整数据版"
      ],
      "objective": "控制账期错配和资金成本，保障项目现金流安全。",
      "trigger": "进入“结算与回款”阶段，且出现与“决定是否融资或资金调剂”相关的业务事件。",
      "inputs": [
        "资金缺口",
        "融资成本",
        "可用额度",
        "预计回款时间"
      ],
      "options": [
        "使用自有资金",
        "银行融资",
        "供应链融资",
        "调整付款安排"
      ],
      "rules": "按采购、交付、结算和回款节点滚动测算现金流。",
      "constraints": "融资额度、资金成本、客户和供应商账期。",
      "output": "融资或资金调剂方案",
      "exceptions": "关键信息不足或约束冲突时，进入补充信息、调整方案或停止决策分支。",
      "next": [
        "进入关系网中的后续决策",
        "将决策结果写入项目决策档案"
      ],
      "l2Slots": [
        "企业目标值",
        "区域参数",
        "客户参数",
        "风险阈值"
      ],
      "capabilities": [
        "资金预测",
        "融资方案比较"
      ],
      "industry": "基建",
      "category": "钢材",
      "enterpriseMode": "销售型供应链企业（无库存、以销定采、供应商直发）",
      "dataMechanism": {
        "requiredData": [],
        "minimumDataset": [],
        "producer": [],
        "holder": [],
        "acquisition": [],
        "sensitivity": "待评估",
        "providerBenefit": "",
        "privacy": "",
        "updateFrequency": "待确定",
        "verification": "",
        "fallback": ""
      },
      "opportunityScore": {
        "decisionValue": 0,
        "willingness": 0,
        "availability": 0,
        "verifiability": 0,
        "aiPotential": 0,
        "notes": ""
      }
    },
    {
      "id": "N055",
      "name": "处置客户逾期与信用恶化",
      "type": "exception",
      "status": "active",
      "metadata": {},
      "location": {
        "stageId": "S8",
        "sceneId": "C8"
      },
      "created_at": "2026-07-21T00:00:00.000Z",
      "updated_at": "2026-07-21T00:00:00.000Z",
      "summary": "客户未按期付款或信用恶化时采取风险控制措施。",
      "tags": [
        "结算回款决策"
      ],
      "granularityTags": [
        "L1行业模板",
        "L2参数槽位"
      ],
      "dataVersions": [
        "最小可行版",
        "完整数据版"
      ],
      "objective": "尽早识别重大风险并选择成本最优的缓释或退出方式。",
      "trigger": "进入“结算与回款”阶段，且出现与“处置客户逾期与信用恶化”相关的业务事件。",
      "inputs": [
        "逾期天数",
        "欠款金额",
        "争议原因",
        "客户信用变化",
        "可执行担保"
      ],
      "options": [
        "催收升级",
        "暂停供货",
        "协商展期",
        "法律追偿"
      ],
      "rules": "比较继续、调整、协商和退出的预期损失。",
      "constraints": "合同责任、止损阈值、替代资源和处置时效。",
      "output": "逾期处置和信用调整结论",
      "exceptions": "关键信息不足或约束冲突时，进入补充信息、调整方案或停止决策分支。",
      "next": [
        "进入关系网中的后续决策",
        "将决策结果写入项目决策档案"
      ],
      "l2Slots": [
        "企业目标值",
        "区域参数",
        "客户参数",
        "风险阈值"
      ],
      "capabilities": [
        "信用监控",
        "风险分级",
        "处置建议"
      ],
      "industry": "基建",
      "category": "钢材",
      "enterpriseMode": "销售型供应链企业（无库存、以销定采、供应商直发）",
      "dataMechanism": {
        "requiredData": [],
        "minimumDataset": [],
        "producer": [],
        "holder": [],
        "acquisition": [],
        "sensitivity": "待评估",
        "providerBenefit": "",
        "privacy": "",
        "updateFrequency": "待确定",
        "verification": "",
        "fallback": ""
      },
      "opportunityScore": {
        "decisionValue": 0,
        "willingness": 0,
        "availability": 0,
        "verifiability": 0,
        "aiPotential": 0,
        "notes": ""
      }
    },
    {
      "id": "N056",
      "name": "确定索赔、扣款与赔偿处理",
      "type": "exception",
      "status": "active",
      "metadata": {},
      "location": {
        "stageId": "S8",
        "sceneId": "C8"
      },
      "created_at": "2026-07-21T00:00:00.000Z",
      "updated_at": "2026-07-21T00:00:00.000Z",
      "summary": "处理履约损失、客户扣款和供应商追偿之间的责任传导。",
      "tags": [
        "结算回款决策"
      ],
      "granularityTags": [
        "L1行业模板",
        "L2参数槽位"
      ],
      "dataVersions": [
        "最小可行版",
        "完整数据版"
      ],
      "objective": "尽早识别重大风险并选择成本最优的缓释或退出方式。",
      "trigger": "进入“结算与回款”阶段，且出现与“确定索赔、扣款与赔偿处理”相关的业务事件。",
      "inputs": [
        "异常证据",
        "合同责任",
        "损失金额",
        "上下游索赔条件"
      ],
      "options": [
        "接受扣款",
        "协商减免",
        "向供应商追偿",
        "争议解决"
      ],
      "rules": "比较继续、调整、协商和退出的预期损失。",
      "constraints": "合同责任、止损阈值、替代资源和处置时效。",
      "output": "索赔与赔偿方案",
      "exceptions": "关键信息不足或约束冲突时，进入补充信息、调整方案或停止决策分支。",
      "next": [
        "进入关系网中的后续决策",
        "将决策结果写入项目决策档案"
      ],
      "l2Slots": [
        "企业目标值",
        "区域参数",
        "客户参数",
        "风险阈值"
      ],
      "capabilities": [
        "责任链分析",
        "合同推理",
        "文书生成"
      ],
      "industry": "基建",
      "category": "钢材",
      "enterpriseMode": "销售型供应链企业（无库存、以销定采、供应商直发）",
      "dataMechanism": {
        "requiredData": [],
        "minimumDataset": [],
        "producer": [],
        "holder": [],
        "acquisition": [],
        "sensitivity": "待评估",
        "providerBenefit": "",
        "privacy": "",
        "updateFrequency": "待确定",
        "verification": "",
        "fallback": ""
      },
      "opportunityScore": {
        "decisionValue": 0,
        "willingness": 0,
        "availability": 0,
        "verifiability": 0,
        "aiPotential": 0,
        "notes": ""
      }
    },
    {
      "id": "N057",
      "name": "判断项目是否完成并关闭",
      "type": "feedback",
      "status": "active",
      "metadata": {},
      "location": {
        "stageId": "S9",
        "sceneId": "C6"
      },
      "created_at": "2026-07-21T00:00:00.000Z",
      "updated_at": "2026-07-21T00:00:00.000Z",
      "summary": "确认交付、结算、回款、索赔和资料是否全部闭环。",
      "tags": [
        "复盘与续约决策"
      ],
      "granularityTags": [
        "L1行业模板",
        "L2参数槽位"
      ],
      "dataVersions": [
        "最小可行版",
        "完整数据版"
      ],
      "objective": "确保购销条件可执行、责任可传导、履约可闭环。",
      "trigger": "进入“复盘与续约”阶段，且出现与“判断项目是否完成并关闭”相关的业务事件。",
      "inputs": [
        "交付状态",
        "结算状态",
        "回款状态",
        "争议与索赔",
        "档案完整性"
      ],
      "options": [
        "正常关闭",
        "条件关闭",
        "保留事项关闭",
        "继续跟踪"
      ],
      "rules": "检查上下游条款一致性并评估变更和违约后果。",
      "constraints": "客户模板、法律红线、现场条件和证据要求。",
      "output": "项目关闭结论",
      "exceptions": "关键信息不足或约束冲突时，进入补充信息、调整方案或停止决策分支。",
      "next": [
        "进入关系网中的后续决策",
        "将决策结果写入项目决策档案"
      ],
      "l2Slots": [
        "企业目标值",
        "区域参数",
        "客户参数",
        "风险阈值"
      ],
      "capabilities": [
        "状态核验",
        "闭环检查"
      ],
      "industry": "基建",
      "category": "钢材",
      "enterpriseMode": "销售型供应链企业（无库存、以销定采、供应商直发）",
      "dataMechanism": {
        "requiredData": [],
        "minimumDataset": [],
        "producer": [],
        "holder": [],
        "acquisition": [],
        "sensitivity": "待评估",
        "providerBenefit": "",
        "privacy": "",
        "updateFrequency": "待确定",
        "verification": "",
        "fallback": ""
      },
      "opportunityScore": {
        "decisionValue": 0,
        "willingness": 0,
        "availability": 0,
        "verifiability": 0,
        "aiPotential": 0,
        "notes": ""
      }
    },
    {
      "id": "N058",
      "name": "评估项目实际利润与偏差",
      "type": "feedback",
      "status": "active",
      "metadata": {},
      "location": {
        "stageId": "S9",
        "sceneId": "C4"
      },
      "created_at": "2026-07-21T00:00:00.000Z",
      "updated_at": "2026-07-21T00:00:00.000Z",
      "summary": "比较投标预测与实际采购、履约、资金和异常成本。",
      "tags": [
        "复盘与续约决策"
      ],
      "granularityTags": [
        "L0通用模式",
        "L1行业模板",
        "L2参数槽位"
      ],
      "dataVersions": [
        "最小可行版",
        "完整数据版"
      ],
      "objective": "在中标概率、利润目标和下行风险之间取得平衡。",
      "trigger": "进入“复盘与续约”阶段，且出现与“评估项目实际利润与偏差”相关的业务事件。",
      "inputs": [
        "投标测算",
        "实际采购成本",
        "物流费用",
        "资金成本",
        "扣款损失"
      ],
      "options": [
        "达到目标",
        "低于目标",
        "亏损",
        "数据不足待核"
      ],
      "rules": "以全成本为底座，叠加竞争、资金和价格波动情景。",
      "constraints": "市场价格、合同价格机制和利润底线。",
      "output": "项目利润复盘和偏差归因",
      "exceptions": "关键信息不足或约束冲突时，进入补充信息、调整方案或停止决策分支。",
      "next": [
        "进入关系网中的后续决策",
        "将决策结果写入项目决策档案"
      ],
      "l2Slots": [
        "企业目标值",
        "区域参数",
        "客户参数",
        "风险阈值"
      ],
      "capabilities": [
        "利润归因",
        "偏差分析"
      ],
      "industry": "基建",
      "category": "钢材",
      "enterpriseMode": "销售型供应链企业（无库存、以销定采、供应商直发）",
      "dataMechanism": {
        "requiredData": [],
        "minimumDataset": [],
        "producer": [],
        "holder": [],
        "acquisition": [],
        "sensitivity": "待评估",
        "providerBenefit": "",
        "privacy": "",
        "updateFrequency": "待确定",
        "verification": "",
        "fallback": ""
      },
      "opportunityScore": {
        "decisionValue": 0,
        "willingness": 0,
        "availability": 0,
        "verifiability": 0,
        "aiPotential": 0,
        "notes": ""
      }
    },
    {
      "id": "N059",
      "name": "评估并调整供应商组合",
      "type": "feedback",
      "status": "active",
      "metadata": {},
      "location": {
        "stageId": "S9",
        "sceneId": "C5"
      },
      "created_at": "2026-07-21T00:00:00.000Z",
      "updated_at": "2026-07-21T00:00:00.000Z",
      "summary": "根据价格、交期、质量和异常表现调整供应商分层。",
      "tags": [
        "复盘与续约决策"
      ],
      "granularityTags": [
        "L1行业模板",
        "L2参数槽位"
      ],
      "dataVersions": [
        "最小可行版",
        "完整数据版"
      ],
      "objective": "以可接受的成本、交期和风险获得稳定货源。",
      "trigger": "进入“复盘与续约”阶段，且出现与“评估并调整供应商组合”相关的业务事件。",
      "inputs": [
        "采购记录",
        "准时率",
        "质量异常",
        "价格竞争力",
        "配合度"
      ],
      "options": [
        "升级核心",
        "保持",
        "降级备选",
        "淘汰"
      ],
      "rules": "从价格、交期、质量、付款和可靠性进行多目标比较。",
      "constraints": "供应可用量、品牌限制、交期和资金条件。",
      "output": "供应商绩效与组合调整",
      "exceptions": "关键信息不足或约束冲突时，进入补充信息、调整方案或停止决策分支。",
      "next": [
        "进入关系网中的后续决策",
        "将决策结果写入项目决策档案"
      ],
      "l2Slots": [
        "企业目标值",
        "区域参数",
        "客户参数",
        "风险阈值"
      ],
      "capabilities": [
        "供应商评价",
        "组合优化"
      ],
      "industry": "基建",
      "category": "钢材",
      "enterpriseMode": "销售型供应链企业（无库存、以销定采、供应商直发）",
      "dataMechanism": {
        "requiredData": [],
        "minimumDataset": [],
        "producer": [],
        "holder": [],
        "acquisition": [],
        "sensitivity": "待评估",
        "providerBenefit": "",
        "privacy": "",
        "updateFrequency": "待确定",
        "verification": "",
        "fallback": ""
      },
      "opportunityScore": {
        "decisionValue": 0,
        "willingness": 0,
        "availability": 0,
        "verifiability": 0,
        "aiPotential": 0,
        "notes": ""
      }
    },
    {
      "id": "N060",
      "name": "调整客户信用与合作策略",
      "type": "feedback",
      "status": "active",
      "metadata": {},
      "location": {
        "stageId": "S9",
        "sceneId": "C2"
      },
      "created_at": "2026-07-21T00:00:00.000Z",
      "updated_at": "2026-07-21T00:00:00.000Z",
      "summary": "根据利润、回款、履约协同和项目机会更新客户策略。",
      "tags": [
        "复盘与续约决策"
      ],
      "granularityTags": [
        "L1行业模板",
        "L2参数槽位"
      ],
      "dataVersions": [
        "最小可行版",
        "完整数据版"
      ],
      "objective": "优先获取真实、可转化且长期价值较高的客户机会。",
      "trigger": "进入“复盘与续约”阶段，且出现与“调整客户信用与合作策略”相关的业务事件。",
      "inputs": [
        "项目利润",
        "回款表现",
        "争议情况",
        "未来机会",
        "合作成本"
      ],
      "options": [
        "加深合作",
        "维持合作",
        "限额合作",
        "退出"
      ],
      "rules": "综合客户价值、机会质量、合作成本和回款风险进行分层。",
      "constraints": "客户信息完整度、准入规则和关系资源。",
      "output": "客户分层与信用策略调整",
      "exceptions": "关键信息不足或约束冲突时，进入补充信息、调整方案或停止决策分支。",
      "next": [
        "进入关系网中的后续决策",
        "将决策结果写入项目决策档案"
      ],
      "l2Slots": [
        "企业目标值",
        "区域参数",
        "客户参数",
        "风险阈值"
      ],
      "capabilities": [
        "客户价值评分",
        "信用更新"
      ],
      "industry": "基建",
      "category": "钢材",
      "enterpriseMode": "销售型供应链企业（无库存、以销定采、供应商直发）",
      "dataMechanism": {
        "requiredData": [],
        "minimumDataset": [],
        "producer": [],
        "holder": [],
        "acquisition": [],
        "sensitivity": "待评估",
        "providerBenefit": "",
        "privacy": "",
        "updateFrequency": "待确定",
        "verification": "",
        "fallback": ""
      },
      "opportunityScore": {
        "decisionValue": 0,
        "willingness": 0,
        "availability": 0,
        "verifiability": 0,
        "aiPotential": 0,
        "notes": ""
      }
    },
    {
      "id": "N061",
      "name": "复盘投标结果与报价规则",
      "type": "feedback",
      "status": "active",
      "metadata": {},
      "location": {
        "stageId": "S9",
        "sceneId": "C3"
      },
      "created_at": "2026-07-21T00:00:00.000Z",
      "updated_at": "2026-07-21T00:00:00.000Z",
      "summary": "分析中标、失标和低毛利原因，更新参投和报价规则。",
      "tags": [
        "复盘与续约决策"
      ],
      "granularityTags": [
        "L1行业模板",
        "L2参数槽位"
      ],
      "dataVersions": [
        "最小可行版",
        "完整数据版"
      ],
      "objective": "提高有效参投率并控制无效投入和低质量中标。",
      "trigger": "进入“复盘与续约”阶段，且出现与“复盘投标结果与报价规则”相关的业务事件。",
      "inputs": [
        "评标结果",
        "竞争报价",
        "中标率",
        "利润偏差",
        "客户反馈"
      ],
      "options": [
        "保持规则",
        "调整权重",
        "调整底线",
        "形成新场景规则"
      ],
      "rules": "综合项目价值、供货能力、利润、资金和风险进行门控判断。",
      "constraints": "截止时间、资质、客户规则和资源可用性。",
      "output": "投标与报价规则更新",
      "exceptions": "关键信息不足或约束冲突时，进入补充信息、调整方案或停止决策分支。",
      "next": [
        "进入关系网中的后续决策",
        "将决策结果写入项目决策档案"
      ],
      "l2Slots": [
        "企业目标值",
        "区域参数",
        "客户参数",
        "风险阈值"
      ],
      "capabilities": [
        "归因分析",
        "规则学习"
      ],
      "industry": "基建",
      "category": "钢材",
      "enterpriseMode": "销售型供应链企业（无库存、以销定采、供应商直发）",
      "dataMechanism": {
        "requiredData": [],
        "minimumDataset": [],
        "producer": [],
        "holder": [],
        "acquisition": [],
        "sensitivity": "待评估",
        "providerBenefit": "",
        "privacy": "",
        "updateFrequency": "待确定",
        "verification": "",
        "fallback": ""
      },
      "opportunityScore": {
        "decisionValue": 0,
        "willingness": 0,
        "availability": 0,
        "verifiability": 0,
        "aiPotential": 0,
        "notes": ""
      }
    },
    {
      "id": "N062",
      "name": "决定续约、再次入库与下一周期投入",
      "type": "feedback",
      "status": "active",
      "metadata": {},
      "location": {
        "stageId": "S9",
        "sceneId": "C1"
      },
      "created_at": "2026-07-21T00:00:00.000Z",
      "updated_at": "2026-07-21T00:00:00.000Z",
      "summary": "综合客户、项目、利润和风险结果决定下一周期经营动作。",
      "tags": [
        "复盘与续约决策"
      ],
      "granularityTags": [
        "L1行业模板",
        "L2参数槽位"
      ],
      "dataVersions": [
        "最小可行版",
        "完整数据版"
      ],
      "objective": "实现经营资源与市场机会的匹配。",
      "trigger": "进入“复盘与续约”阶段，且出现与“决定续约、再次入库与下一周期投入”相关的业务事件。",
      "inputs": [
        "客户价值",
        "项目管线",
        "实际利润",
        "供应能力",
        "风险事件"
      ],
      "options": [
        "续约加码",
        "维持投入",
        "缩减投入",
        "退出"
      ],
      "rules": "以年度目标、资源约束和风险边界为基础进行组合比较。",
      "constraints": "资金、组织能力、供应覆盖和风险偏好。",
      "output": "下一周期续约与投入计划",
      "exceptions": "关键信息不足或约束冲突时，进入补充信息、调整方案或停止决策分支。",
      "next": [
        "进入关系网中的后续决策",
        "将决策结果写入项目决策档案"
      ],
      "l2Slots": [
        "企业目标值",
        "区域参数",
        "客户参数",
        "风险阈值"
      ],
      "capabilities": [
        "组合决策",
        "策略生成"
      ],
      "industry": "基建",
      "category": "钢材",
      "enterpriseMode": "销售型供应链企业（无库存、以销定采、供应商直发）",
      "dataMechanism": {
        "requiredData": [],
        "minimumDataset": [],
        "producer": [],
        "holder": [],
        "acquisition": [],
        "sensitivity": "待评估",
        "providerBenefit": "",
        "privacy": "",
        "updateFrequency": "待确定",
        "verification": "",
        "fallback": ""
      },
      "opportunityScore": {
        "decisionValue": 0,
        "willingness": 0,
        "availability": 0,
        "verifiability": 0,
        "aiPotential": 0,
        "notes": ""
      }
    }
  ],
  "relations": [
    {
      "id": "R001",
      "from": "N001",
      "to": "N009",
      "type": "normal",
      "label": ""
    },
    {
      "id": "R002",
      "from": "N009",
      "to": "N015",
      "type": "normal",
      "label": ""
    },
    {
      "id": "R003",
      "from": "N015",
      "to": "N018",
      "type": "normal",
      "label": ""
    },
    {
      "id": "R004",
      "from": "N018",
      "to": "N021",
      "type": "normal",
      "label": ""
    },
    {
      "id": "R005",
      "from": "N021",
      "to": "N029",
      "type": "normal",
      "label": ""
    },
    {
      "id": "R006",
      "from": "N029",
      "to": "N030",
      "type": "normal",
      "label": ""
    },
    {
      "id": "R007",
      "from": "N030",
      "to": "N031",
      "type": "normal",
      "label": ""
    },
    {
      "id": "R008",
      "from": "N031",
      "to": "N035",
      "type": "normal",
      "label": ""
    },
    {
      "id": "R009",
      "from": "N035",
      "to": "N036",
      "type": "normal",
      "label": ""
    },
    {
      "id": "R010",
      "from": "N036",
      "to": "N037",
      "type": "normal",
      "label": ""
    },
    {
      "id": "R011",
      "from": "N037",
      "to": "N038",
      "type": "normal",
      "label": ""
    },
    {
      "id": "R012",
      "from": "N038",
      "to": "N042",
      "type": "normal",
      "label": ""
    },
    {
      "id": "R013",
      "from": "N042",
      "to": "N043",
      "type": "normal",
      "label": ""
    },
    {
      "id": "R014",
      "from": "N043",
      "to": "N045",
      "type": "normal",
      "label": ""
    },
    {
      "id": "R015",
      "from": "N045",
      "to": "N051",
      "type": "normal",
      "label": ""
    },
    {
      "id": "R016",
      "from": "N051",
      "to": "N053",
      "type": "normal",
      "label": ""
    },
    {
      "id": "R017",
      "from": "N053",
      "to": "N057",
      "type": "normal",
      "label": ""
    },
    {
      "id": "R018",
      "from": "N057",
      "to": "N058",
      "type": "normal",
      "label": ""
    },
    {
      "id": "R019",
      "from": "N058",
      "to": "N062",
      "type": "normal",
      "label": ""
    },
    {
      "id": "R020",
      "from": "N002",
      "to": "N009",
      "type": "dependency",
      "label": "目标客户"
    },
    {
      "id": "R021",
      "from": "N004",
      "to": "N030",
      "type": "dependency",
      "label": "利润规则"
    },
    {
      "id": "R022",
      "from": "N005",
      "to": "N013",
      "type": "dependency",
      "label": "供应布局"
    },
    {
      "id": "R023",
      "from": "N007",
      "to": "N026",
      "type": "dependency",
      "label": "资金边界"
    },
    {
      "id": "R024",
      "from": "N008",
      "to": "N027",
      "type": "dependency",
      "label": "风险边界"
    },
    {
      "id": "R025",
      "from": "N010",
      "to": "N011",
      "type": "dependency",
      "label": "承诺范围"
    },
    {
      "id": "R026",
      "from": "N012",
      "to": "N014",
      "type": "dependency",
      "label": "信用约束"
    },
    {
      "id": "R027",
      "from": "N013",
      "to": "N020",
      "type": "dependency",
      "label": "预备供应池"
    },
    {
      "id": "R028",
      "from": "N016",
      "to": "N018",
      "type": "dependency",
      "label": "机会排序"
    },
    {
      "id": "R029",
      "from": "N017",
      "to": "N021",
      "type": "dependency",
      "label": "需求可信度"
    },
    {
      "id": "R030",
      "from": "N019",
      "to": "N029",
      "type": "dependency",
      "label": "评标路径"
    },
    {
      "id": "R031",
      "from": "N020",
      "to": "N021",
      "type": "dependency",
      "label": "供货可行性"
    },
    {
      "id": "R032",
      "from": "N023",
      "to": "N024",
      "type": "dependency",
      "label": "供应成本"
    },
    {
      "id": "R033",
      "from": "N024",
      "to": "N025",
      "type": "dependency",
      "label": "全成本"
    },
    {
      "id": "R034",
      "from": "N025",
      "to": "N021",
      "type": "dependency",
      "label": "利润判断"
    },
    {
      "id": "R035",
      "from": "N026",
      "to": "N021",
      "type": "dependency",
      "label": "资金判断"
    },
    {
      "id": "R036",
      "from": "N027",
      "to": "N021",
      "type": "dependency",
      "label": "风险判断"
    },
    {
      "id": "R037",
      "from": "N028",
      "to": "N021",
      "type": "dependency",
      "label": "退出边界"
    },
    {
      "id": "R038",
      "from": "N023",
      "to": "N032",
      "type": "dependency",
      "label": "货源方案"
    },
    {
      "id": "R039",
      "from": "N024",
      "to": "N030",
      "type": "dependency",
      "label": "成本底座"
    },
    {
      "id": "R040",
      "from": "N025",
      "to": "N030",
      "type": "dependency",
      "label": "利润空间"
    },
    {
      "id": "R041",
      "from": "N026",
      "to": "N033",
      "type": "dependency",
      "label": "资金条件"
    },
    {
      "id": "R042",
      "from": "N027",
      "to": "N034",
      "type": "dependency",
      "label": "风险条款"
    },
    {
      "id": "R043",
      "from": "N032",
      "to": "N031",
      "type": "dependency",
      "label": "货源锁定"
    },
    {
      "id": "R044",
      "from": "N033",
      "to": "N031",
      "type": "dependency",
      "label": "账期成本"
    },
    {
      "id": "R045",
      "from": "N034",
      "to": "N035",
      "type": "dependency",
      "label": "偏离情况"
    },
    {
      "id": "R046",
      "from": "N036",
      "to": "N037",
      "type": "dependency",
      "label": "利润重估"
    },
    {
      "id": "R047",
      "from": "N038",
      "to": "N039",
      "type": "dependency",
      "label": "销售条件"
    },
    {
      "id": "R048",
      "from": "N039",
      "to": "N042",
      "type": "dependency",
      "label": "采购联动"
    },
    {
      "id": "R049",
      "from": "N040",
      "to": "N043",
      "type": "dependency",
      "label": "敞口管理"
    },
    {
      "id": "R050",
      "from": "N041",
      "to": "N043",
      "type": "dependency",
      "label": "资金计划"
    },
    {
      "id": "R051",
      "from": "N042",
      "to": "N044",
      "type": "dependency",
      "label": "供应选择"
    },
    {
      "id": "R052",
      "from": "N043",
      "to": "N044",
      "type": "dependency",
      "label": "采购节奏"
    },
    {
      "id": "R053",
      "from": "N044",
      "to": "N045",
      "type": "dependency",
      "label": "采购条件"
    },
    {
      "id": "R054",
      "from": "N046",
      "to": "N045",
      "type": "dependency",
      "label": "发运分配"
    },
    {
      "id": "R055",
      "from": "N052",
      "to": "N054",
      "type": "dependency",
      "label": "付款缺口"
    },
    {
      "id": "R056",
      "from": "N053",
      "to": "N054",
      "type": "dependency",
      "label": "回款预测"
    },
    {
      "id": "R057",
      "from": "N055",
      "to": "N060",
      "type": "dependency",
      "label": "信用反馈"
    },
    {
      "id": "R058",
      "from": "N056",
      "to": "N057",
      "type": "dependency",
      "label": "争议闭环"
    },
    {
      "id": "R059",
      "from": "N059",
      "to": "N062",
      "type": "dependency",
      "label": "供应反馈"
    },
    {
      "id": "R060",
      "from": "N060",
      "to": "N062",
      "type": "dependency",
      "label": "客户反馈"
    },
    {
      "id": "R061",
      "from": "N061",
      "to": "N062",
      "type": "dependency",
      "label": "投标反馈"
    },
    {
      "id": "R062",
      "from": "N047",
      "to": "N042",
      "type": "exception",
      "label": "重新寻源"
    },
    {
      "id": "R063",
      "from": "N048",
      "to": "N043",
      "type": "exception",
      "label": "调整采购"
    },
    {
      "id": "R064",
      "from": "N048",
      "to": "N038",
      "type": "exception",
      "label": "协商调价"
    },
    {
      "id": "R065",
      "from": "N049",
      "to": "N045",
      "type": "exception",
      "label": "调整交付"
    },
    {
      "id": "R066",
      "from": "N050",
      "to": "N038",
      "type": "exception",
      "label": "合同变更"
    },
    {
      "id": "R067",
      "from": "N055",
      "to": "N053",
      "type": "exception",
      "label": "升级催收"
    },
    {
      "id": "R068",
      "from": "N056",
      "to": "N049",
      "type": "exception",
      "label": "责任追溯"
    },
    {
      "id": "R069",
      "from": "N035",
      "to": "N030",
      "type": "exception",
      "label": "重新报价"
    },
    {
      "id": "R070",
      "from": "N058",
      "to": "N004",
      "type": "feedback",
      "label": "更新利润规则"
    },
    {
      "id": "R071",
      "from": "N059",
      "to": "N005",
      "type": "feedback",
      "label": "更新供应布局"
    },
    {
      "id": "R072",
      "from": "N060",
      "to": "N002",
      "type": "feedback",
      "label": "更新客户分层"
    },
    {
      "id": "R073",
      "from": "N061",
      "to": "N029",
      "type": "feedback",
      "label": "更新投标策略"
    },
    {
      "id": "R074",
      "from": "N062",
      "to": "N001",
      "type": "feedback",
      "label": "进入下一周期"
    }
  ],
  "schemaVersion": "4.1",
  "choices": [
    {
      "id": "CH-MIG-17f95286",
      "setId": "nodeTypes",
      "value": "normal",
      "label": "正常决策",
      "order": 1,
      "active": true,
      "system": true
    },
    {
      "id": "CH-MIG-24227d08",
      "setId": "nodeTypes",
      "value": "periodic",
      "label": "周期决策",
      "order": 2,
      "active": true,
      "system": true
    },
    {
      "id": "CH-MIG-e73e477a",
      "setId": "nodeTypes",
      "value": "exception",
      "label": "异常决策",
      "order": 3,
      "active": true,
      "system": true
    },
    {
      "id": "CH-MIG-f2daf7f6",
      "setId": "nodeTypes",
      "value": "feedback",
      "label": "反馈决策",
      "order": 4,
      "active": true,
      "system": true
    },
    {
      "id": "CH-MIG-b25e280b",
      "setId": "nodeTags",
      "value": "年度经营边界",
      "label": "年度经营边界",
      "order": 5,
      "active": true,
      "system": true
    },
    {
      "id": "CH-MIG-9c53125c",
      "setId": "nodeTags",
      "value": "客户年度准入",
      "label": "客户年度准入",
      "order": 6,
      "active": true,
      "system": true
    },
    {
      "id": "CH-MIG-fad87583",
      "setId": "nodeTags",
      "value": "项目机会筛选",
      "label": "项目机会筛选",
      "order": 7,
      "active": true,
      "system": true
    },
    {
      "id": "CH-MIG-b2097abf",
      "setId": "nodeTags",
      "value": "项目参投决策",
      "label": "项目参投决策",
      "order": 8,
      "active": true,
      "system": true
    },
    {
      "id": "CH-MIG-aacfd0ce",
      "setId": "nodeTags",
      "value": "投标定价决策",
      "label": "投标定价决策",
      "order": 9,
      "active": true,
      "system": true
    },
    {
      "id": "CH-MIG-0bfaab3f",
      "setId": "nodeTags",
      "value": "中标与合同决策",
      "label": "中标与合同决策",
      "order": 10,
      "active": true,
      "system": true
    },
    {
      "id": "CH-MIG-d28e66dc",
      "setId": "nodeTags",
      "value": "采购组织决策",
      "label": "采购组织决策",
      "order": 11,
      "active": true,
      "system": true
    },
    {
      "id": "CH-MIG-a8cde824",
      "setId": "nodeTags",
      "value": "直发履约与异常",
      "label": "直发履约与异常",
      "order": 12,
      "active": true,
      "system": true
    },
    {
      "id": "CH-MIG-a3c139a7",
      "setId": "nodeTags",
      "value": "结算回款决策",
      "label": "结算回款决策",
      "order": 13,
      "active": true,
      "system": true
    },
    {
      "id": "CH-MIG-870e290f",
      "setId": "nodeTags",
      "value": "复盘与续约决策",
      "label": "复盘与续约决策",
      "order": 14,
      "active": true,
      "system": true
    },
    {
      "id": "CH-MIG-d22fb6d7",
      "setId": "granularities",
      "value": "L0通用模式",
      "label": "L0通用模式",
      "order": 15,
      "active": true,
      "system": true
    },
    {
      "id": "CH-MIG-be7cf98c",
      "setId": "granularities",
      "value": "L1行业模板",
      "label": "L1行业模板",
      "order": 16,
      "active": true,
      "system": true
    },
    {
      "id": "CH-MIG-fe480487",
      "setId": "granularities",
      "value": "L2参数槽位",
      "label": "L2参数槽位",
      "order": 17,
      "active": true,
      "system": true
    },
    {
      "id": "CH-MIG-82b29a27",
      "setId": "granularities",
      "value": "L3专属扩展",
      "label": "L3专属扩展",
      "order": 18,
      "active": true,
      "system": true
    },
    {
      "id": "CH-MIG-86657142",
      "setId": "dataVersions",
      "value": "最小可行版",
      "label": "最小可行版",
      "order": 19,
      "active": true,
      "system": true
    },
    {
      "id": "CH-MIG-6bae7fd6",
      "setId": "dataVersions",
      "value": "完整数据版",
      "label": "完整数据版",
      "order": 20,
      "active": true,
      "system": true
    },
    {
      "id": "CH-MIG-7deba751",
      "setId": "industries",
      "value": "基建",
      "label": "基建",
      "order": 21,
      "active": true,
      "system": true
    },
    {
      "id": "CH-MIG-c34cc459",
      "setId": "categories",
      "value": "钢材",
      "label": "钢材",
      "order": 22,
      "active": true,
      "system": true
    },
    {
      "id": "CH-MIG-1059a74b",
      "setId": "enterpriseModes",
      "value": "销售型供应链企业（无库存、以销定采、供应商直发）",
      "label": "销售型供应链企业（无库存、以销定采、供应商直发）",
      "order": 23,
      "active": true,
      "system": true
    },
    {
      "id": "CH-MIG-581c46a5",
      "setId": "enterpriseModes",
      "value": "采购型供应链企业",
      "label": "采购型供应链企业",
      "order": 24,
      "active": true,
      "system": true
    },
    {
      "id": "CH-MIG-d11fd09e",
      "setId": "enterpriseModes",
      "value": "加工型供应链企业",
      "label": "加工型供应链企业",
      "order": 25,
      "active": true,
      "system": true
    },
    {
      "id": "CH-MIG-bd12e9e8",
      "setId": "dataProducers",
      "value": "企业自身",
      "label": "企业自身",
      "order": 26,
      "active": true,
      "system": true
    },
    {
      "id": "CH-MIG-6574c1a3",
      "setId": "dataProducers",
      "value": "客户",
      "label": "客户",
      "order": 27,
      "active": true,
      "system": true
    },
    {
      "id": "CH-MIG-b3e9e8eb",
      "setId": "dataProducers",
      "value": "供应商",
      "label": "供应商",
      "order": 28,
      "active": true,
      "system": true
    },
    {
      "id": "CH-MIG-9a32dae8",
      "setId": "dataProducers",
      "value": "物流商",
      "label": "物流商",
      "order": 29,
      "active": true,
      "system": true
    },
    {
      "id": "CH-MIG-aa4a2a7c",
      "setId": "dataProducers",
      "value": "金融机构",
      "label": "金融机构",
      "order": 30,
      "active": true,
      "system": true
    },
    {
      "id": "CH-MIG-c22d6051",
      "setId": "dataProducers",
      "value": "公共机构",
      "label": "公共机构",
      "order": 31,
      "active": true,
      "system": true
    },
    {
      "id": "CH-MIG-18a73130",
      "setId": "dataHolders",
      "value": "企业自身",
      "label": "企业自身",
      "order": 32,
      "active": true,
      "system": true
    },
    {
      "id": "CH-MIG-93c81e7b",
      "setId": "dataHolders",
      "value": "客户",
      "label": "客户",
      "order": 33,
      "active": true,
      "system": true
    },
    {
      "id": "CH-MIG-de055843",
      "setId": "dataHolders",
      "value": "供应商",
      "label": "供应商",
      "order": 34,
      "active": true,
      "system": true
    },
    {
      "id": "CH-MIG-4a545040",
      "setId": "dataHolders",
      "value": "物流商",
      "label": "物流商",
      "order": 35,
      "active": true,
      "system": true
    },
    {
      "id": "CH-MIG-78af0ab4",
      "setId": "dataHolders",
      "value": "金融机构",
      "label": "金融机构",
      "order": 36,
      "active": true,
      "system": true
    },
    {
      "id": "CH-MIG-28137c03",
      "setId": "dataHolders",
      "value": "第三方数据平台",
      "label": "第三方数据平台",
      "order": 37,
      "active": true,
      "system": true
    },
    {
      "id": "CH-MIG-0d11b8ff",
      "setId": "acquisitionMethods",
      "value": "公开信息获取",
      "label": "公开信息获取",
      "order": 38,
      "active": true,
      "system": true
    },
    {
      "id": "CH-MIG-cda7202b",
      "setId": "acquisitionMethods",
      "value": "用户填写",
      "label": "用户填写",
      "order": 39,
      "active": true,
      "system": true
    },
    {
      "id": "CH-MIG-67c373c0",
      "setId": "acquisitionMethods",
      "value": "文件导入",
      "label": "文件导入",
      "order": 40,
      "active": true,
      "system": true
    },
    {
      "id": "CH-MIG-212332b6",
      "setId": "acquisitionMethods",
      "value": "系统接口接入",
      "label": "系统接口接入",
      "order": 41,
      "active": true,
      "system": true
    },
    {
      "id": "CH-MIG-3a3254ae",
      "setId": "acquisitionMethods",
      "value": "业务过程自动沉淀",
      "label": "业务过程自动沉淀",
      "order": 42,
      "active": true,
      "system": true
    },
    {
      "id": "CH-MIG-c3f6d904",
      "setId": "acquisitionMethods",
      "value": "合作方授权",
      "label": "合作方授权",
      "order": 43,
      "active": true,
      "system": true
    },
    {
      "id": "CH-MIG-07e2ebea",
      "setId": "acquisitionMethods",
      "value": "人工访谈确认",
      "label": "人工访谈确认",
      "order": 44,
      "active": true,
      "system": true
    },
    {
      "id": "CH-MIG-7105007c",
      "setId": "sensitivityLevels",
      "value": "待评估",
      "label": "待评估",
      "order": 45,
      "active": true,
      "system": true
    },
    {
      "id": "CH-MIG-42b89119",
      "setId": "sensitivityLevels",
      "value": "公开",
      "label": "公开",
      "order": 46,
      "active": true,
      "system": true
    },
    {
      "id": "CH-MIG-e6a808a0",
      "setId": "sensitivityLevels",
      "value": "内部",
      "label": "内部",
      "order": 47,
      "active": true,
      "system": true
    },
    {
      "id": "CH-MIG-4b089752",
      "setId": "sensitivityLevels",
      "value": "低敏",
      "label": "低敏",
      "order": 48,
      "active": true,
      "system": true
    },
    {
      "id": "CH-MIG-b0023f4f",
      "setId": "sensitivityLevels",
      "value": "商业敏感",
      "label": "商业敏感",
      "order": 49,
      "active": true,
      "system": true
    },
    {
      "id": "CH-MIG-febe7230",
      "setId": "sensitivityLevels",
      "value": "高敏",
      "label": "高敏",
      "order": 50,
      "active": true,
      "system": true
    },
    {
      "id": "CH-MIG-4c73f679",
      "setId": "updateFrequencies",
      "value": "待确定",
      "label": "待确定",
      "order": 51,
      "active": true,
      "system": true
    },
    {
      "id": "CH-MIG-e22b830e",
      "setId": "updateFrequencies",
      "value": "实时",
      "label": "实时",
      "order": 52,
      "active": true,
      "system": true
    },
    {
      "id": "CH-MIG-4c80b3de",
      "setId": "updateFrequencies",
      "value": "每日",
      "label": "每日",
      "order": 53,
      "active": true,
      "system": true
    },
    {
      "id": "CH-MIG-c99915a5",
      "setId": "updateFrequencies",
      "value": "每周",
      "label": "每周",
      "order": 54,
      "active": true,
      "system": true
    },
    {
      "id": "CH-MIG-697dbb85",
      "setId": "updateFrequencies",
      "value": "每月",
      "label": "每月",
      "order": 55,
      "active": true,
      "system": true
    },
    {
      "id": "CH-MIG-befb944e",
      "setId": "updateFrequencies",
      "value": "事件触发",
      "label": "事件触发",
      "order": 56,
      "active": true,
      "system": true
    },
    {
      "id": "CH-MIG-f782199b",
      "setId": "updateFrequencies",
      "value": "项目结束后",
      "label": "项目结束后",
      "order": 57,
      "active": true,
      "system": true
    },
    {
      "id": "CH-MIG-c19c7d4e",
      "setId": "updateFrequencies",
      "value": "一次性",
      "label": "一次性",
      "order": 58,
      "active": true,
      "system": true
    },
    {
      "id": "CH-MIG-4b97b125",
      "setId": "relationTypes",
      "value": "normal",
      "label": "正常推进",
      "order": 59,
      "active": true,
      "system": true
    },
    {
      "id": "CH-MIG-14fe3ea3",
      "setId": "relationTypes",
      "value": "dependency",
      "label": "依赖输入",
      "order": 60,
      "active": true,
      "system": true
    },
    {
      "id": "CH-MIG-1293077e",
      "setId": "relationTypes",
      "value": "trigger",
      "label": "触发",
      "order": 61,
      "active": true,
      "system": true
    },
    {
      "id": "CH-MIG-1f9e14df",
      "setId": "relationTypes",
      "value": "exception",
      "label": "异常分支",
      "order": 62,
      "active": true,
      "system": true
    },
    {
      "id": "CH-MIG-6fcb4ead",
      "setId": "relationTypes",
      "value": "feedback",
      "label": "反馈回路",
      "order": 63,
      "active": true,
      "system": true
    },
    {
      "id": "CH-MIG-bafb8118",
      "setId": "relationTypes",
      "value": "refines",
      "label": "细化",
      "order": 64,
      "active": true,
      "system": true
    },
    {
      "id": "CH-MIG-e4c8bac0",
      "setId": "capabilities",
      "value": "知识检索",
      "label": "知识检索",
      "order": 65,
      "active": true,
      "system": true
    },
    {
      "id": "CH-MIG-a663e0fa",
      "setId": "capabilities",
      "value": "信息抽取",
      "label": "信息抽取",
      "order": 66,
      "active": true,
      "system": true
    },
    {
      "id": "CH-MIG-5ac12bb5",
      "setId": "capabilities",
      "value": "规则判断",
      "label": "规则判断",
      "order": 67,
      "active": true,
      "system": true
    },
    {
      "id": "CH-MIG-bee7d607",
      "setId": "capabilities",
      "value": "成本测算",
      "label": "成本测算",
      "order": 68,
      "active": true,
      "system": true
    },
    {
      "id": "CH-MIG-79748293",
      "setId": "capabilities",
      "value": "评分",
      "label": "评分",
      "order": 69,
      "active": true,
      "system": true
    },
    {
      "id": "CH-MIG-961ae764",
      "setId": "capabilities",
      "value": "预测",
      "label": "预测",
      "order": 70,
      "active": true,
      "system": true
    },
    {
      "id": "CH-MIG-b089063f",
      "setId": "capabilities",
      "value": "优化",
      "label": "优化",
      "order": 71,
      "active": true,
      "system": true
    },
    {
      "id": "CH-MIG-1234de2d",
      "setId": "capabilities",
      "value": "情景模拟",
      "label": "情景模拟",
      "order": 72,
      "active": true,
      "system": true
    },
    {
      "id": "CH-MIG-b1e7820f",
      "setId": "capabilities",
      "value": "方案生成",
      "label": "方案生成",
      "order": 73,
      "active": true,
      "system": true
    },
    {
      "id": "CH-MIG-ecf15b71",
      "setId": "capabilities",
      "value": "异常预警",
      "label": "异常预警",
      "order": 74,
      "active": true,
      "system": true
    },
    {
      "id": "CH-MIG-df236412",
      "setId": "capabilities",
      "value": "证据归集",
      "label": "证据归集",
      "order": 75,
      "active": true,
      "system": true
    },
    {
      "id": "CH-MIG-7b11cc11",
      "setId": "capabilities",
      "value": "决策解释",
      "label": "决策解释",
      "order": 76,
      "active": true,
      "system": true
    },
    {
      "id": "CH-MIG-1f7a84c1",
      "setId": "capabilities",
      "value": "情报检索",
      "label": "情报检索",
      "order": 77,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-a808ada7",
      "setId": "capabilities",
      "value": "组合评分",
      "label": "组合评分",
      "order": 78,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-6ebdf5d3",
      "setId": "capabilities",
      "value": "资源优化",
      "label": "资源优化",
      "order": 79,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-5fd278dc",
      "setId": "capabilities",
      "value": "客户画像",
      "label": "客户画像",
      "order": 80,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-9c62fc5c",
      "setId": "capabilities",
      "value": "价值评分",
      "label": "价值评分",
      "order": 81,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-c1f3c2eb",
      "setId": "capabilities",
      "value": "组合优化",
      "label": "组合优化",
      "order": 82,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-c0a02de1",
      "setId": "capabilities",
      "value": "规则配置",
      "label": "规则配置",
      "order": 83,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-cd778655",
      "setId": "capabilities",
      "value": "供应网络分析",
      "label": "供应网络分析",
      "order": 84,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-0ef168d9",
      "setId": "capabilities",
      "value": "条款解析",
      "label": "条款解析",
      "order": 85,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-a8ba1a77",
      "setId": "capabilities",
      "value": "规则校验",
      "label": "规则校验",
      "order": 86,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-136de030",
      "setId": "capabilities",
      "value": "现金流预测",
      "label": "现金流预测",
      "order": 87,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-68af884c",
      "setId": "capabilities",
      "value": "额度优化",
      "label": "额度优化",
      "order": 88,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-3345bff1",
      "setId": "capabilities",
      "value": "风险建模",
      "label": "风险建模",
      "order": 89,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-073f21e0",
      "setId": "capabilities",
      "value": "客户情报",
      "label": "客户情报",
      "order": 90,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-88daccf3",
      "setId": "capabilities",
      "value": "机会评分",
      "label": "机会评分",
      "order": 91,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-2039e426",
      "setId": "capabilities",
      "value": "信用检索",
      "label": "信用检索",
      "order": 92,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-abfc3dde",
      "setId": "capabilities",
      "value": "信用评分",
      "label": "信用评分",
      "order": 93,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-240783c8",
      "setId": "capabilities",
      "value": "文档解析",
      "label": "文档解析",
      "order": 94,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-24aedd41",
      "setId": "capabilities",
      "value": "条款比对",
      "label": "条款比对",
      "order": 95,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-6a64ec62",
      "setId": "capabilities",
      "value": "风险评分",
      "label": "风险评分",
      "order": 96,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-2bb4d825",
      "setId": "capabilities",
      "value": "实体识别",
      "label": "实体识别",
      "order": 97,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-29cf1542",
      "setId": "capabilities",
      "value": "机会分类",
      "label": "机会分类",
      "order": 98,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-a979aebd",
      "setId": "capabilities",
      "value": "多维评分",
      "label": "多维评分",
      "order": 99,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-817d6d56",
      "setId": "capabilities",
      "value": "组合排序",
      "label": "组合排序",
      "order": 100,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-2bf911a3",
      "setId": "capabilities",
      "value": "一致性校验",
      "label": "一致性校验",
      "order": 101,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-02594905",
      "setId": "capabilities",
      "value": "组织关系抽取",
      "label": "组织关系抽取",
      "order": 102,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-6df83d51",
      "setId": "capabilities",
      "value": "规则归纳",
      "label": "规则归纳",
      "order": 103,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-7ca1bf14",
      "setId": "capabilities",
      "value": "供需匹配",
      "label": "供需匹配",
      "order": 104,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-8ba22dbf",
      "setId": "capabilities",
      "value": "综合评分",
      "label": "综合评分",
      "order": 105,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-66ed1f90",
      "setId": "capabilities",
      "value": "供应匹配",
      "label": "供应匹配",
      "order": 106,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-7e340e14",
      "setId": "capabilities",
      "value": "资金测算",
      "label": "资金测算",
      "order": 107,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-8aa71cde",
      "setId": "capabilities",
      "value": "合同解析",
      "label": "合同解析",
      "order": 108,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-9769b067",
      "setId": "capabilities",
      "value": "风险识别",
      "label": "风险识别",
      "order": 109,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-d98af542",
      "setId": "capabilities",
      "value": "竞争情报",
      "label": "竞争情报",
      "order": 110,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-724677ff",
      "setId": "capabilities",
      "value": "策略生成",
      "label": "策略生成",
      "order": 111,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-37947a6c",
      "setId": "capabilities",
      "value": "定价测算",
      "label": "定价测算",
      "order": 112,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-012909d6",
      "setId": "capabilities",
      "value": "概率评估",
      "label": "概率评估",
      "order": 113,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-a459e9ac",
      "setId": "capabilities",
      "value": "优化求解",
      "label": "优化求解",
      "order": 114,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-f43d59ba",
      "setId": "capabilities",
      "value": "价格趋势分析",
      "label": "价格趋势分析",
      "order": 115,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-7482e520",
      "setId": "capabilities",
      "value": "风险评估",
      "label": "风险评估",
      "order": 116,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-fcab2f0c",
      "setId": "capabilities",
      "value": "文档比对",
      "label": "文档比对",
      "order": 117,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-655dfdd5",
      "setId": "capabilities",
      "value": "文本生成",
      "label": "文本生成",
      "order": 118,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-a495c198",
      "setId": "capabilities",
      "value": "条款风险识别",
      "label": "条款风险识别",
      "order": 119,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-310954dd",
      "setId": "capabilities",
      "value": "实时监控",
      "label": "实时监控",
      "order": 120,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-c3e08982",
      "setId": "capabilities",
      "value": "偏差分析",
      "label": "偏差分析",
      "order": 121,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-f40ef3de",
      "setId": "capabilities",
      "value": "利润重算",
      "label": "利润重算",
      "order": 122,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-5fdfe863",
      "setId": "capabilities",
      "value": "合同审查",
      "label": "合同审查",
      "order": 123,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-3e947ed5",
      "setId": "capabilities",
      "value": "条款生成",
      "label": "条款生成",
      "order": 124,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-d9d6820e",
      "setId": "capabilities",
      "value": "行情监控",
      "label": "行情监控",
      "order": 125,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-69b76742",
      "setId": "capabilities",
      "value": "风险预警",
      "label": "风险预警",
      "order": 126,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-8f7bfcae",
      "setId": "capabilities",
      "value": "供应商评分",
      "label": "供应商评分",
      "order": 127,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-7456e054",
      "setId": "capabilities",
      "value": "多目标优化",
      "label": "多目标优化",
      "order": 128,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-06da1f3b",
      "setId": "capabilities",
      "value": "价格预测",
      "label": "价格预测",
      "order": 129,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-12566525",
      "setId": "capabilities",
      "value": "批次优化",
      "label": "批次优化",
      "order": 130,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-626f8828",
      "setId": "capabilities",
      "value": "市场比价",
      "label": "市场比价",
      "order": 131,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-055db890",
      "setId": "capabilities",
      "value": "议价辅助",
      "label": "议价辅助",
      "order": 132,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-31ba3110",
      "setId": "capabilities",
      "value": "路径规划",
      "label": "路径规划",
      "order": 133,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-c60d3789",
      "setId": "capabilities",
      "value": "计划生成",
      "label": "计划生成",
      "order": 134,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-f91524db",
      "setId": "capabilities",
      "value": "约束校验",
      "label": "约束校验",
      "order": 135,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-3fa62d4c",
      "setId": "capabilities",
      "value": "资源分配",
      "label": "资源分配",
      "order": 136,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-74cb3a7e",
      "setId": "capabilities",
      "value": "异常检测",
      "label": "异常检测",
      "order": 137,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-9006b2e0",
      "setId": "capabilities",
      "value": "快速寻源",
      "label": "快速寻源",
      "order": 138,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-fe92811c",
      "setId": "capabilities",
      "value": "利润预警",
      "label": "利润预警",
      "order": 139,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-e004f054",
      "setId": "capabilities",
      "value": "责任判断",
      "label": "责任判断",
      "order": 140,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-6e17e6dd",
      "setId": "capabilities",
      "value": "变更影响分析",
      "label": "变更影响分析",
      "order": 141,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-2ce98cfd",
      "setId": "capabilities",
      "value": "成本重算",
      "label": "成本重算",
      "order": 142,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-102ffd7a",
      "setId": "capabilities",
      "value": "单据核验",
      "label": "单据核验",
      "order": 143,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-845f81cc",
      "setId": "capabilities",
      "value": "差异检测",
      "label": "差异检测",
      "order": 144,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-9ad06571",
      "setId": "capabilities",
      "value": "付款优化",
      "label": "付款优化",
      "order": 145,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-120b623c",
      "setId": "capabilities",
      "value": "回款预测",
      "label": "回款预测",
      "order": 146,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-8fdf6921",
      "setId": "capabilities",
      "value": "任务编排",
      "label": "任务编排",
      "order": 147,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-e4d02b1b",
      "setId": "capabilities",
      "value": "资金预测",
      "label": "资金预测",
      "order": 148,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-dd8399f4",
      "setId": "capabilities",
      "value": "融资方案比较",
      "label": "融资方案比较",
      "order": 149,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-0cdd3e0c",
      "setId": "capabilities",
      "value": "信用监控",
      "label": "信用监控",
      "order": 150,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-63e1a843",
      "setId": "capabilities",
      "value": "风险分级",
      "label": "风险分级",
      "order": 151,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-493e5b37",
      "setId": "capabilities",
      "value": "处置建议",
      "label": "处置建议",
      "order": 152,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-709990fd",
      "setId": "capabilities",
      "value": "责任链分析",
      "label": "责任链分析",
      "order": 153,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-5da1212b",
      "setId": "capabilities",
      "value": "合同推理",
      "label": "合同推理",
      "order": 154,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-4a34bcb3",
      "setId": "capabilities",
      "value": "文书生成",
      "label": "文书生成",
      "order": 155,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-84674998",
      "setId": "capabilities",
      "value": "状态核验",
      "label": "状态核验",
      "order": 156,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-4f3a686a",
      "setId": "capabilities",
      "value": "闭环检查",
      "label": "闭环检查",
      "order": 157,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-adb18dd0",
      "setId": "capabilities",
      "value": "利润归因",
      "label": "利润归因",
      "order": 158,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-e0699831",
      "setId": "capabilities",
      "value": "供应商评价",
      "label": "供应商评价",
      "order": 159,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-8a999a43",
      "setId": "capabilities",
      "value": "客户价值评分",
      "label": "客户价值评分",
      "order": 160,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-d5371c64",
      "setId": "capabilities",
      "value": "信用更新",
      "label": "信用更新",
      "order": 161,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-e86c2d5d",
      "setId": "capabilities",
      "value": "归因分析",
      "label": "归因分析",
      "order": 162,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-28d88a5c",
      "setId": "capabilities",
      "value": "规则学习",
      "label": "规则学习",
      "order": 163,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-ea9f2f74",
      "setId": "capabilities",
      "value": "组合决策",
      "label": "组合决策",
      "order": 164,
      "active": true,
      "system": false
    },
    {
      "id": "CH-MIG-7bfc411d",
      "setId": "nodeLifecycleStatuses",
      "value": "active",
      "label": "生效",
      "order": 165,
      "active": true,
      "system": true
    },
    {
      "id": "CH-MIG-14ec3312",
      "setId": "nodeLifecycleStatuses",
      "value": "pending",
      "label": "待审核",
      "order": 166,
      "active": true,
      "system": true
    },
    {
      "id": "CH-MIG-ec5a8baa",
      "setId": "nodeLifecycleStatuses",
      "value": "inactive",
      "label": "已停用",
      "order": 167,
      "active": true,
      "system": true
    }
  ],
  "layouts": {}
};
