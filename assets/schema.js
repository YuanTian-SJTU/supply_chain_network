(function (root, factory) {
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (root) root.DecisionSchema = api;
})(typeof window !== 'undefined' ? window : null, function () {
  'use strict';

  var roles = [
    { value: 'editor', label: '普通编辑者', description: '可新增、编辑、删除节点与连边，使用已有选择项。' },
    { value: 'optionAdmin', label: '选项管理员', description: '拥有普通编辑权限，并可新增和停用选择项。' },
    { value: 'chiefEditor', label: '主编', description: '拥有全部本地功能，可维护选择项、导入基准版和集中合并修改包。' }
  ];

  var choiceSets = [
    { id: 'nodeTypes', name: '节点类型', description: '标识决策节点在业务网络中的语义类型。', multiple: false, editable: true },
    { id: 'nodeLifecycleStatuses', name: '节点生命周期状态', description: '标识节点当前是否生效、待审核或已停用。', multiple: false, editable: true },
    { id: 'nodeTags', name: '节点标签', description: '用于搜索与灵活聚合，不构成固定业务层级。', multiple: true, editable: true },
    { id: 'granularities', name: '颗粒度', description: '标识节点属于通用、行业、企业配置或专属扩展层。', multiple: true, editable: true },
    { id: 'dataVersions', name: '数据版本', description: '标识节点可在何种数据条件下运行。', multiple: true, editable: true },
    { id: 'capabilities', name: '候选AI能力', description: '完成该决策可能需要的大模型、算法或工具能力。', multiple: true, editable: true },
    { id: 'industries', name: '行业', description: '决策节点适用的下游行业。', multiple: false, editable: true },
    { id: 'categories', name: '品类', description: '决策节点适用的商品或服务品类。', multiple: false, editable: true },
    { id: 'enterpriseModes', name: '企业模式', description: '决策节点适用的供应链经营模式。', multiple: false, editable: true },
    { id: 'dataProducers', name: '数据产生方', description: '在业务过程中产生数据的主体。', multiple: true, editable: true },
    { id: 'dataHolders', name: '数据持有方', description: '实际控制、保存或有权授权数据的主体。', multiple: true, editable: true },
    { id: 'acquisitionMethods', name: '数据获取方式', description: '产品取得数据的机制。', multiple: true, editable: true },
    { id: 'sensitivityLevels', name: '敏感程度', description: '数据披露和使用的敏感等级。', multiple: false, editable: true },
    { id: 'updateFrequencies', name: '更新频率', description: '数据需要刷新的周期或触发机制。', multiple: false, editable: true },
    { id: 'relationTypes', name: '连边关系类型', description: '节点之间的有向语义关系。', multiple: false, editable: true }
  ];

  var defaultChoices = [
    ['nodeTypes','normal','正常决策'],['nodeTypes','periodic','周期决策'],['nodeTypes','exception','异常决策'],['nodeTypes','feedback','反馈决策'],
    ['nodeLifecycleStatuses','active','生效'],['nodeLifecycleStatuses','pending','待审核'],['nodeLifecycleStatuses','inactive','已停用'],
    ['nodeTags','年度经营边界','年度经营边界'],['nodeTags','客户年度准入','客户年度准入'],['nodeTags','项目机会筛选','项目机会筛选'],['nodeTags','项目参投决策','项目参投决策'],['nodeTags','投标定价决策','投标定价决策'],['nodeTags','中标与合同决策','中标与合同决策'],['nodeTags','采购组织决策','采购组织决策'],['nodeTags','直发履约与异常','直发履约与异常'],['nodeTags','结算回款决策','结算回款决策'],['nodeTags','复盘与续约决策','复盘与续约决策'],
    ['granularities','L0通用模式','L0通用模式'],['granularities','L1行业模板','L1行业模板'],['granularities','L2参数槽位','L2参数槽位'],['granularities','L3专属扩展','L3专属扩展'],
    ['dataVersions','最小可行版','最小可行版'],['dataVersions','完整数据版','完整数据版'],
    ['industries','基建','基建'],['categories','钢材','钢材'],
    ['enterpriseModes','销售型供应链企业（无库存、以销定采、供应商直发）','销售型供应链企业（无库存、以销定采、供应商直发）'],['enterpriseModes','采购型供应链企业','采购型供应链企业'],['enterpriseModes','加工型供应链企业','加工型供应链企业'],
    ['dataProducers','企业自身','企业自身'],['dataProducers','客户','客户'],['dataProducers','供应商','供应商'],['dataProducers','物流商','物流商'],['dataProducers','金融机构','金融机构'],['dataProducers','公共机构','公共机构'],
    ['dataHolders','企业自身','企业自身'],['dataHolders','客户','客户'],['dataHolders','供应商','供应商'],['dataHolders','物流商','物流商'],['dataHolders','金融机构','金融机构'],['dataHolders','第三方数据平台','第三方数据平台'],
    ['acquisitionMethods','公开信息获取','公开信息获取'],['acquisitionMethods','用户填写','用户填写'],['acquisitionMethods','文件导入','文件导入'],['acquisitionMethods','系统接口接入','系统接口接入'],['acquisitionMethods','业务过程自动沉淀','业务过程自动沉淀'],['acquisitionMethods','合作方授权','合作方授权'],['acquisitionMethods','人工访谈确认','人工访谈确认'],
    ['sensitivityLevels','待评估','待评估'],['sensitivityLevels','公开','公开'],['sensitivityLevels','内部','内部'],['sensitivityLevels','低敏','低敏'],['sensitivityLevels','商业敏感','商业敏感'],['sensitivityLevels','高敏','高敏'],
    ['updateFrequencies','待确定','待确定'],['updateFrequencies','实时','实时'],['updateFrequencies','每日','每日'],['updateFrequencies','每周','每周'],['updateFrequencies','每月','每月'],['updateFrequencies','事件触发','事件触发'],['updateFrequencies','项目结束后','项目结束后'],['updateFrequencies','一次性','一次性'],
    ['relationTypes','normal','正常推进'],['relationTypes','dependency','依赖输入'],['relationTypes','trigger','触发'],['relationTypes','exception','异常分支'],['relationTypes','feedback','反馈回路'],['relationTypes','refines','细化'],
    ['capabilities','知识检索','知识检索'],['capabilities','信息抽取','信息抽取'],['capabilities','规则判断','规则判断'],['capabilities','成本测算','成本测算'],['capabilities','评分','评分'],['capabilities','预测','预测'],['capabilities','优化','优化'],['capabilities','情景模拟','情景模拟'],['capabilities','方案生成','方案生成'],['capabilities','异常预警','异常预警'],['capabilities','证据归集','证据归集'],['capabilities','决策解释','决策解释']
  ].map(function (item, index) {
    return { id: 'CH-' + String(index + 1).padStart(4, '0'), setId: item[0], value: item[1], label: item[2], order: index + 1, active: true, system: true };
  });

  var sections = [
    { id: 'location', name: '基础定位', description: '确定节点在总网中的坐标和基本分类。' },
    { id: 'decisionCard', name: '标准决策卡', description: '描述这项决策为什么发生、如何判断、产出什么。' },
    { id: 'dataMechanism', name: '数据来源机制', description: '描述数据从哪里来、为什么愿意提供以及如何持续获得。' },
    { id: 'opportunity', name: '场景机会评价', description: '对决策价值和数据合作可行性进行统一评分。' },
    { id: 'scope', name: '适用范围', description: '标识行业、品类和企业模式。' }
  ];

  var nodeFields = [
    { id:'name', path:'name', section:'location', label:'节点名称', type:'text', required:true, definition:'用决策动词描述企业在该时点必须作出的选择。', rule:'使用“判断、选择、确定、调整、接受、拒绝、退出”等动词，避免只写业务动作。', example:'确定最终投标报价' },
    { id:'stageId', path:'location.stageId', section:'location', label:'时间阶段', type:'entitySelect', source:'stages', required:true, definition:'节点发生在端到端业务时间线中的主要阶段。', rule:'选择决策被正式触发和完成的主要阶段；跨阶段影响通过连边表达。', example:'投标准备与报价' },
    { id:'sceneId', path:'location.sceneId', section:'location', label:'决策场景', type:'entitySelect', source:'scenes', required:true, definition:'节点所属的经营问题类别，也是总网纵坐标。', rule:'按决策本身要优化的对象选择，不按企业部门归属选择。', example:'定价与利润' },
    { id:'type', path:'type', section:'location', label:'节点类型', type:'choiceSelect', setId:'nodeTypes', required:true, definition:'区分正常、周期、异常和反馈类决策。', rule:'正常路径选正常；按固定周期重复选周期；异常事件触发选异常；用于更新前序规则选反馈。', example:'正常决策' },
    { id:'status', path:'status', section:'location', label:'生命周期状态', type:'choiceSelect', setId:'nodeLifecycleStatuses', required:true, definition:'标识节点当前是生效、待审核还是已停用。', rule:'新建节点默认生效；尚未完成审核时选待审核；不再使用但需保留历史时选已停用。', example:'生效' },
    { id:'metadata', path:'metadata', section:'location', label:'扩展元数据', type:'json', required:false, definition:'保存不适合成为固定字段的结构化扩展信息，必须是 JSON 对象。', rule:'优先使用已定义字段；只将实验性、外部系统或特殊业务属性放入 metadata。', example:'{"source":"erp"}' },
    { id:'summary', path:'summary', section:'location', label:'摘要', type:'textarea', required:false, definition:'一句话说明该节点解决的核心问题。', rule:'控制在80字以内，避免重复节点名称。', example:'综合成本、竞争和风险形成最终投标价格。' },
    { id:'tags', path:'tags', section:'location', label:'节点标签', type:'choiceMulti', setId:'nodeTags', required:false, definition:'用于搜索和灵活聚合的辅助标签，不形成固定三级层级。', rule:'只在确有检索或聚合价值时选择；选项管理员可新增标签。', example:'投标定价决策' },
    { id:'granularityTags', path:'granularityTags', section:'location', label:'颗粒度', type:'choiceMulti', setId:'granularities', required:true, definition:'节点内容在通用核心、行业模板、企业配置或专属扩展中的归属。', rule:'至少选择一个；通用模式选L0，基建钢材模板选L1，企业参数槽位选L2，无法配置的特殊扩展选L3。', example:'L1行业模板' },
    { id:'dataVersions', path:'dataVersions', section:'location', label:'数据版本', type:'choiceMulti', setId:'dataVersions', required:true, definition:'节点可支持的最低和完整数据条件。', rule:'存在简化规则版本时选择最小可行版；有企业完整数据可升级时同时选择完整数据版。', example:'最小可行版、完整数据版' },

    { id:'objective', path:'objective', section:'decisionCard', label:'决策目标', type:'textarea', required:false, definition:'该决策希望改善的业务结果。', rule:'说明优化方向，如提高、降低、控制、平衡，不只写抽象口号。', example:'提高中标概率，同时保证项目预期毛利不低于底线。' },
    { id:'trigger', path:'trigger', section:'decisionCard', label:'触发条件', type:'textarea', required:false, definition:'什么事件、状态或时间点出现后必须启动该决策。', rule:'写成可识别的事件或条件，便于未来Agent自动触发。', example:'收到客户正式招标文件且报价截止时间已明确。' },
    { id:'inputs', path:'inputs', section:'decisionCard', label:'决策输入', type:'lines', required:false, definition:'作出判断前必须掌握的事实、数据、文件或前序结论。', rule:'每行一项，写业务含义，不写系统字段名。', example:'预计采购成本\n客户评标规则\n交付地点与运费' },
    { id:'options', path:'options', section:'decisionCard', label:'可选方案', type:'lines', required:false, definition:'该决策允许选择的行动或结论。', rule:'每行一个互相可区分的方案，至少包含退出或不执行选项（如适用）。', example:'按建议价投标\n调整供应方案后报价\n放弃投标' },
    { id:'rules', path:'rules', section:'decisionCard', label:'决策规则', type:'textarea', required:false, definition:'从输入、目标和约束推导方案的主要判断逻辑。', rule:'描述逻辑框架，不填写单个企业的具体阈值；阈值放入L2配置槽位。', example:'完全成本加风险溢价形成底价，再结合中标概率确定报价区间。' },
    { id:'constraints', path:'constraints', section:'decisionCard', label:'约束条件', type:'textarea', required:false, definition:'限制可选方案的合同、资金、时间、资源、合规或风险边界。', rule:'区分硬约束和可权衡约束；具体企业数值放L2槽位。', example:'最低毛利、报价截止时间、授信额度、可供货数量。' },
    { id:'output', path:'output', section:'decisionCard', label:'决策输出', type:'textarea', required:false, definition:'节点完成后形成的结论、方案、指令或业务对象。', rule:'输出应能被后续节点或执行动作直接使用。', example:'最终投标价格、报价有效期和关键假设说明。' },
    { id:'exceptions', path:'exceptions', section:'decisionCard', label:'异常分支', type:'textarea', required:false, definition:'正常判断无法继续或关键假设失效时的重新决策路径。', rule:'说明触发异常的条件以及转入哪些处置动作。', example:'货源无法确认时重新寻源；利润低于底线时调整方案或退出。' },
    { id:'next', path:'next', section:'decisionCard', label:'后续决策说明', type:'lines', required:false, definition:'用自然语言补充当前节点通常会触发的后续决策。', rule:'实际网络关系以连边为准；该字段只用于解释，不替代连边。', example:'提交投标文件\n中标结果评估' },
    { id:'l2Slots', path:'l2Slots', section:'decisionCard', label:'L2企业配置槽位', type:'lines', required:false, definition:'不同企业需要填写的参数类型，而不是具体参数值。', rule:'填写“槽位名称”，如最低毛利阈值，不填写某企业的真实数值。', example:'最低毛利阈值\n区域运费参数\n客户账期上限' },
    { id:'capabilities', path:'capabilities', section:'decisionCard', label:'候选AI能力', type:'choiceMulti', setId:'capabilities', required:false, definition:'未来Agent完成该节点可能调用的能力。', rule:'只选与节点直接相关的能力；选项管理员可补充新的能力类型。', example:'成本测算、预测、情景模拟、决策解释' },

    { id:'requiredData', path:'dataMechanism.requiredData', section:'dataMechanism', label:'所需数据', type:'lines', required:false, definition:'实现该决策建议需要的数据项全集。', rule:'每行一项，包含公开数据、企业数据和过程数据。', example:'供应商有效报价\n市场价格\n客户账期' },
    { id:'minimumDataset', path:'dataMechanism.minimumDataset', section:'dataMechanism', label:'最小数据集', type:'lines', required:false, definition:'在不获得完整数据时仍能运行最小可行版本的必要字段。', rule:'尽量使用状态、区间或少量关键字段，降低提供门槛。', example:'规格、数量、交付地、报价区间、有效期' },
    { id:'producer', path:'dataMechanism.producer', section:'dataMechanism', label:'数据产生方', type:'choiceMulti', setId:'dataProducers', required:false, definition:'在业务活动中产生这些数据的主体。', rule:'可多选；产生方不一定等于持有方。', example:'供应商、企业自身' },
    { id:'holder', path:'dataMechanism.holder', section:'dataMechanism', label:'数据持有方', type:'choiceMulti', setId:'dataHolders', required:false, definition:'实际保存、控制或有权授权数据使用的主体。', rule:'可多选；用于判断数据合作对象。', example:'供应商、企业自身' },
    { id:'acquisition', path:'dataMechanism.acquisition', section:'dataMechanism', label:'获取方式', type:'choiceMulti', setId:'acquisitionMethods', required:false, definition:'产品获得数据的具体机制。', rule:'优先选择业务过程自动沉淀和最小范围授权，避免长期人工重复填报。', example:'公开信息获取、合作方授权、业务过程自动沉淀' },
    { id:'sensitivity', path:'dataMechanism.sensitivity', section:'dataMechanism', label:'敏感程度', type:'choiceSelect', setId:'sensitivityLevels', required:false, definition:'数据公开和使用的风险等级。', rule:'按最敏感的数据项确定本节点等级；不确定时选择待评估。', example:'商业敏感' },
    { id:'providerBenefit', path:'dataMechanism.providerBenefit', section:'dataMechanism', label:'提供方收益', type:'textarea', required:false, definition:'数据持有方提供数据后能够获得的直接业务价值。', rule:'写清对提供方的收益，不只写平台或本企业收益。', example:'减少重复询价并提高获得真实订单的概率。' },
    { id:'privacy', path:'dataMechanism.privacy', section:'dataMechanism', label:'授权与脱敏', type:'textarea', required:false, definition:'数据用途、范围、期限、权限及脱敏处理方式。', rule:'说明是否使用区间、汇总、匿名或只返回计算结果。', example:'仅用于本次项目报价，数量按区间展示，项目结束后停止使用。' },
    { id:'updateFrequency', path:'dataMechanism.updateFrequency', section:'dataMechanism', label:'更新频率', type:'choiceSelect', setId:'updateFrequencies', required:false, definition:'数据需要多久刷新一次，或由什么事件触发刷新。', rule:'按决策时效选择，不追求无必要的实时化。', example:'事件触发' },
    { id:'verification', path:'dataMechanism.verification', section:'dataMechanism', label:'可验证方式', type:'textarea', required:false, definition:'如何用后续事实或其他来源验证数据真实性和决策效果。', rule:'优先写可落地的交叉验证证据。', example:'与合同、发运单、验收单和最终结算结果交叉核对。' },
    { id:'fallback', path:'dataMechanism.fallback', section:'dataMechanism', label:'缺失数据替代', type:'textarea', required:false, definition:'关键数据暂时无法获得时采用的代理数据、规则或人工确认方式。', rule:'替代方案需标明不确定性，不能伪装成真实数据。', example:'用公开市场价格和区域运费基准估算，并要求业务人员确认。' },

    { id:'decisionValue', path:'opportunityScore.decisionValue', section:'opportunity', label:'决策价值', type:'scoreSelect', required:false, definition:'该节点对利润、成交、履约、资金或风险结果的影响程度。', rule:'1表示影响很低，5表示核心经营结果会显著改变。', example:'5' },
    { id:'willingness', path:'opportunityScore.willingness', section:'opportunity', label:'数据提供意愿', type:'scoreSelect', required:false, definition:'数据持有方在明确收益和权限下愿意提供所需数据的程度。', rule:'以真实授权或提交行为为准，访谈口头意愿只能作为暂定分。', example:'3' },
    { id:'availability', path:'opportunityScore.availability', section:'opportunity', label:'数据可得性', type:'scoreSelect', required:false, definition:'数据是否已经存在、可连接、可持续更新且成本可控。', rule:'1表示需重新生产且难持续，5表示已结构化并可稳定取得。', example:'4' },
    { id:'verifiability', path:'opportunityScore.verifiability', section:'opportunity', label:'结果可验证性', type:'scoreSelect', required:false, definition:'能否在合理周期内用客观结果评价建议是否有效。', rule:'结果越快、越客观、越可归因，分数越高。', example:'4' },
    { id:'aiPotential', path:'opportunityScore.aiPotential', section:'opportunity', label:'AI改善空间', type:'scoreSelect', required:false, definition:'AI相对当前人工方式在信息处理、预测、优化或解释上的提升空间。', rule:'没有明确可改善机制时不应给高分。', example:'4' },
    { id:'scoreNotes', path:'opportunityScore.notes', section:'opportunity', label:'评价依据', type:'textarea', required:false, definition:'记录各项评分的证据、假设和待验证问题。', rule:'至少说明高分或低分的主要原因。', example:'数据已在询价流程产生，但供应商只愿提供数量区间。' },

    { id:'industry', path:'industry', section:'scope', label:'行业', type:'choiceSelect', setId:'industries', required:true, definition:'节点所服务的下游行业。', rule:'第一版选择基建；扩展其他行业时由选项管理员新增。', example:'基建' },
    { id:'category', path:'category', section:'scope', label:'品类', type:'choiceSelect', setId:'categories', required:true, definition:'节点所处理的商品或服务品类。', rule:'第一版选择钢材；跨品类通用节点也应先选择当前模板品类。', example:'钢材' },
    { id:'enterpriseMode', path:'enterpriseMode', section:'scope', label:'企业模式', type:'choiceSelect', setId:'enterpriseModes', required:true, definition:'节点适用的供应链企业经营模式。', rule:'按决策责任和业务模式选择，不按企业名称选择。', example:'销售型供应链企业（无库存、以销定采、供应商直发）' }
  ];

  var relationFields = [
    { id:'from', label:'起点节点', type:'nodeSelect', required:true, definition:'关系箭头的起点，即产生前序结果或触发条件的节点。', example:'形成可报价区间' },
    { id:'to', label:'终点节点', type:'nodeSelect', required:true, definition:'关系箭头的终点，即接收输入或被触发的节点。', example:'确定最终投标报价' },
    { id:'type', label:'关系类型', type:'choiceSelect', setId:'relationTypes', required:true, definition:'说明两个节点之间为何相连。', example:'依赖输入' },
    { id:'label', label:'关系说明', type:'text', required:false, definition:'补充关系成立的条件或传递的结果。', example:'供应方案可行且成本测算完成后进入报价。' }
  ];

  var axisFields = [
    { id:'stage', label:'时间阶段', definition:'端到端业务时间线上的主要阶段，是总网横坐标。' },
    { id:'scene', label:'决策场景', definition:'供应链经营问题类别，是总网纵坐标。' }
  ];

  var scoreOptions = [
    { value:'0', label:'未评分' }, { value:'1', label:'1 · 很低' }, { value:'2', label:'2 · 较低' },
    { value:'3', label:'3 · 中等' }, { value:'4', label:'4 · 较高' }, { value:'5', label:'5 · 很高' }
  ];

  return {
    appVersion: '4.1.0', schemaVersion: '4.1', roles: roles,
    choiceSets: choiceSets, defaultChoices: defaultChoices,
    sections: sections, nodeFields: nodeFields, relationFields: relationFields,
    axisFields: axisFields, scoreOptions: scoreOptions
  };
});
