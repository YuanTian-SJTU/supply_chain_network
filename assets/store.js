(function (root, factory) {
  var schema = root && root.DecisionSchema;
  if (!schema && typeof require === 'function') schema = require('./schema.js');
  var api = factory(root, schema);
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (root) root.DecisionStore = api;
})(typeof window !== 'undefined' ? window : null, function (root, schema) {
  'use strict';

  if (!schema) throw new Error('DecisionSchema 未加载。');

  var STORAGE_KEY = 'decision-network-project-v4';
  var BASELINE_KEY = 'decision-network-baseline-v4';
  var PROFILE_KEY = 'decision-network-profile-v4';
  var state = { current: null, seed: null, baseline: null, storage: null, profile: { name: '', role: 'editor' } };

  function clone(value) { return value === undefined ? undefined : JSON.parse(JSON.stringify(value)); }
  function asArray(value) {
    if (Array.isArray(value)) return value.slice();
    if (value == null || value === '') return [];
    return [String(value)];
  }
  function isPlainObject(value) { return value && typeof value === 'object' && !Array.isArray(value); }
  function deepEqual(a, b) { return stableStringify(a) === stableStringify(b); }
  function stableStringify(value) {
    if (value === null || typeof value !== 'object') return JSON.stringify(value);
    if (Array.isArray(value)) return '[' + value.map(stableStringify).join(',') + ']';
    return '{' + Object.keys(value).sort().map(function (key) { return JSON.stringify(key) + ':' + stableStringify(value[key]); }).join(',') + '}';
  }
  function simpleHash(text) {
    var hash = 2166136261;
    for (var i = 0; i < text.length; i += 1) { hash ^= text.charCodeAt(i); hash = Math.imul(hash, 16777619); }
    return ('00000000' + (hash >>> 0).toString(16)).slice(-8);
  }
  function randomSuffix() { return (Date.now().toString(36) + Math.random().toString(36).slice(2, 7)).slice(-8).toUpperCase(); }
  function deterministicProjectId(meta) { return 'P-' + simpleHash(String(meta.title || '') + '|' + String(meta.scope || '')); }
  function maxNumericId(items, prefix) {
    return (items || []).reduce(function (current, item) {
      var match = String(item.id || '').match(new RegExp('^' + prefix + '(\\d+)'));
      return match ? Math.max(current, Number(match[1])) : current;
    }, 0);
  }
  function nextId(data, collection, prefix, width, counterKey) {
    var max = maxNumericId(data[collection], prefix) + 1;
    var configured = Number(data.meta && data.meta.counters && data.meta.counters[counterKey]) || 1;
    var number = Math.max(max, configured);
    return prefix + String(number).padStart(width || 3, '0') + '-' + randomSuffix();
  }
  function nextNodeId(data) { return nextId(data, 'nodes', 'N', 3, 'node'); }
  function nextRelationId(data) { return nextId(data, 'relations', 'R', 3, 'relation'); }
  function nextChoiceId(data) { return nextId(data, 'choices', 'CH', 4, 'choice'); }
  function counterFromId(id, fallback) {
    var match = String(id || '').match(/^[A-Z]+-?(\d+)/);
    return match ? Number(match[1]) + 1 : fallback;
  }
  function slugValue(label) {
    var text = String(label || '').trim();
    if (/^[A-Za-z][A-Za-z0-9_-]*$/.test(text)) return text;
    return text;
  }
  function getPath(obj, path) {
    return String(path || '').split('.').reduce(function (value, key) { return value == null ? undefined : value[key]; }, obj);
  }
  function setDotPath(obj, path, value) {
    var parts = String(path || '').split('.');
    var target = obj;
    parts.slice(0, -1).forEach(function (key) { if (!isPlainObject(target[key])) target[key] = {}; target = target[key]; });
    target[parts[parts.length - 1]] = clone(value);
    return obj;
  }

  var NODE_LIFECYCLE_STATUSES = ['active','pending','inactive'];
  var DEFAULT_MIGRATION_TIMESTAMP = '1970-01-01T00:00:00.000Z';
  function normalizeTimestamp(value, fallback) {
    var parsed = value ? new Date(value) : null;
    if (parsed && !Number.isNaN(parsed.getTime())) return parsed.toISOString();
    return fallback || DEFAULT_MIGRATION_TIMESTAMP;
  }

  function normalizeNode(node, legacyTopicMap, fallbackTimestamp) {
    var source = clone(node || {});
    var tags = asArray(source.tags);
    if (source.topicId && legacyTopicMap && legacyTopicMap[source.topicId] && tags.indexOf(legacyTopicMap[source.topicId]) === -1) tags.push(legacyTopicMap[source.topicId]);
    var legacyStatus = String(source.status || '');
    var location = isPlainObject(source.location) ? Object.assign({}, source.location) : {};
    if (!location.stageId && source.stageId) location.stageId = source.stageId;
    if (!location.sceneId && source.sceneId) location.sceneId = source.sceneId;
    var nodeType = String(source.type || (legacyStatus && NODE_LIFECYCLE_STATUSES.indexOf(legacyStatus) === -1 ? legacyStatus : 'normal'));
    var lifecycleStatus = NODE_LIFECYCLE_STATUSES.indexOf(legacyStatus) !== -1 ? legacyStatus : 'active';
    var createdAt = normalizeTimestamp(source.created_at || source.createdAt, fallbackTimestamp);
    var updatedAt = normalizeTimestamp(source.updated_at || source.updatedAt, createdAt);
    source.name = String(source.name || source.title || '');
    source.type = nodeType;
    source.status = lifecycleStatus;
    source.location = location;
    source.metadata = isPlainObject(source.metadata) ? source.metadata : {};
    source.created_at = createdAt;
    source.updated_at = updatedAt;
    delete source.topicId;
    delete source.title;
    delete source.stageId;
    delete source.sceneId;
    delete source.createdAt;
    delete source.updatedAt;
    var normalized = Object.assign({
      id:'', name:'', type:'normal', status:'active', metadata:{}, location:{ stageId:'', sceneId:'' }, created_at:createdAt, updated_at:updatedAt, summary:'', tags:[],
      granularityTags:['L1行业模板'], dataVersions:['最小可行版'],
      objective:'', trigger:'', inputs:[], options:[], rules:'', constraints:'', output:'', exceptions:'', next:[], l2Slots:[], capabilities:[],
      industry:'基建', category:'钢材', enterpriseMode:'销售型供应链企业（无库存、以销定采、供应商直发）',
      dataMechanism:{ requiredData:[], minimumDataset:[], producer:[], holder:[], acquisition:[], sensitivity:'待评估', providerBenefit:'', privacy:'', updateFrequency:'待确定', verification:'', fallback:'' },
      opportunityScore:{ decisionValue:0, willingness:0, availability:0, verifiability:0, aiPotential:0, notes:'' }
    }, source);
    normalized.location = Object.assign({ stageId:'', sceneId:'' }, normalized.location || {});
    normalized.metadata = isPlainObject(normalized.metadata) ? normalized.metadata : {};
    normalized.tags = tags;
    ['tags','granularityTags','dataVersions','inputs','options','next','l2Slots','capabilities'].forEach(function (key) { normalized[key] = asArray(normalized[key]); });
    normalized.dataMechanism = Object.assign({ requiredData:[], minimumDataset:[], producer:[], holder:[], acquisition:[], sensitivity:'待评估', providerBenefit:'', privacy:'', updateFrequency:'待确定', verification:'', fallback:'' }, normalized.dataMechanism || {});
    ['requiredData','minimumDataset','producer','holder','acquisition'].forEach(function (key) { normalized.dataMechanism[key] = asArray(normalized.dataMechanism[key]); });
    normalized.opportunityScore = Object.assign({ decisionValue:0, willingness:0, availability:0, verifiability:0, aiPotential:0, notes:'' }, normalized.opportunityScore || {});
    ['decisionValue','willingness','availability','verifiability','aiPotential'].forEach(function (key) {
      var value = Number(normalized.opportunityScore[key]);
      normalized.opportunityScore[key] = Number.isFinite(value) ? Math.max(0, Math.min(5, value)) : 0;
    });
    return normalized;
  }

  function choiceSetIds() { return new Set(schema.choiceSets.map(function (set) { return set.id; })); }
  function addChoiceIfMissing(choices, setId, value, label, system) {
    if (value == null || value === '') return;
    var text = String(value);
    if (choices.some(function (choice) { return choice.setId === setId && choice.value === text; })) return;
    choices.push({ id:'CH-MIG-' + simpleHash(setId + '|' + text), setId:setId, value:text, label:String(label || text), order:choices.length + 1, active:true, system:!!system });
  }
  function ensureChoiceCatalog(data, migrateNodeValues) {
    var validSets = choiceSetIds();
    var choices = asArray(data.choices).filter(function (choice) { return choice && validSets.has(choice.setId); }).map(function (choice, index) {
      return Object.assign({ id:'CH-' + String(index + 1).padStart(4,'0'), setId:'', value:'', label:'', order:index + 1, active:true, system:false }, choice);
    });
    schema.defaultChoices.forEach(function (choice) { addChoiceIfMissing(choices, choice.setId, choice.value, choice.label, true); });
    if (migrateNodeValues) {
      schema.nodeFields.forEach(function (field) {
        if (!field.setId) return;
        (data.nodes || []).forEach(function (node) {
          var value = getPath(node, field.path);
          asArray(value).forEach(function (item) { addChoiceIfMissing(choices, field.setId, item, item, false); });
        });
      });
      (data.relations || []).forEach(function (relation) { addChoiceIfMissing(choices, 'relationTypes', relation.type || 'normal', relation.type || 'normal', false); });
    }
    var seen = {};
    choices.forEach(function (choice, index) {
      var baseId = choice.id || 'CH-' + String(index + 1).padStart(4,'0');
      if (seen[baseId]) baseId = 'CH-' + String(index + 1).padStart(4,'0') + '-' + randomSuffix();
      choice.id = baseId; seen[baseId] = true;
      choice.value = String(choice.value || choice.label || '').trim();
      choice.label = String(choice.label || choice.value).trim();
      choice.order = Number(choice.order) || index + 1;
      choice.active = choice.active !== false;
    });
    return choices;
  }

  function normalizeProject(project) {
    var data = clone(project || {});
    var migrateNodeValues = String(data.schemaVersion || '') !== schema.schemaVersion || !Array.isArray(data.choices);
    var legacyTopicMap = {};
    asArray(data.topics).forEach(function (topic) { if (topic && topic.id) legacyTopicMap[topic.id] = topic.name || topic.id; });
    delete data.topics;
    data.schemaVersion = schema.schemaVersion;
    data.meta = Object.assign({ title:'决策网', scope:'', appVersion:schema.appVersion, projectVersion:'v001', projectId:'', updated:'', counters:{} }, data.meta || {});
    if (!data.meta.projectVersion) data.meta.projectVersion = /^v\d+$/i.test(data.meta.version || '') ? data.meta.version : 'v001';
    data.meta.appVersion = schema.appVersion;
    data.meta.version = schema.appVersion;
    if (!data.meta.projectId) data.meta.projectId = deterministicProjectId(data.meta);
    data.stages = asArray(data.stages).map(function (item) { return Object.assign({}, item); });
    data.scenes = asArray(data.scenes).map(function (item) { return Object.assign({}, item); });
    var migrationTimestamp = normalizeTimestamp(data.meta.updated, DEFAULT_MIGRATION_TIMESTAMP);
    data.nodes = asArray(data.nodes).map(function (node) { return normalizeNode(node, legacyTopicMap, migrationTimestamp); });
    data.relations = asArray(data.relations).map(function (relation, index) { return Object.assign({ id:'R' + String(index + 1).padStart(3,'0'), from:'', to:'', type:'normal', label:'' }, relation || {}); });
    var relationSeen = {};
    data.relations.forEach(function (relation, index) { if (!relation.id || relationSeen[relation.id]) relation.id = 'R' + String(index + 1).padStart(3,'0') + '-' + randomSuffix(); relationSeen[relation.id] = true; });
    data.choices = asArray(data.choices).map(function (choice) {
      var migrated = Object.assign({}, choice);
      if (migrated.setId === 'nodeStatuses') migrated.setId = 'nodeTypes';
      return migrated;
    });
    data.choices = ensureChoiceCatalog(data, migrateNodeValues);
    data.meta.counters = Object.assign({ node:maxNumericId(data.nodes,'N') + 1, relation:maxNumericId(data.relations,'R') + 1, choice:maxNumericId(data.choices,'CH') + 1 }, data.meta.counters || {});
    data.meta.counters.node = Math.max(Number(data.meta.counters.node) || 1, maxNumericId(data.nodes,'N') + 1);
    data.meta.counters.relation = Math.max(Number(data.meta.counters.relation) || 1, maxNumericId(data.relations,'R') + 1);
    data.meta.counters.choice = Math.max(Number(data.meta.counters.choice) || 1, maxNumericId(data.choices,'CH') + 1);
    data.layouts = data.layouts || {};
    return data;
  }

  function choiceValues(data, setId, includeInactive) {
    return (data.choices || []).filter(function (choice) { return choice.setId === setId && (includeInactive || choice.active !== false); }).sort(function (a,b) { return (a.order || 0) - (b.order || 0) || String(a.label).localeCompare(String(b.label),'zh-CN'); });
  }
  function choiceLabel(data, setId, value) {
    var choice = (data.choices || []).find(function (item) { return item.setId === setId && item.value === value; });
    return choice ? choice.label : value;
  }
  function validateChoiceField(data, node, field) {
    if (!field.setId) return;
    var allowed = new Set(choiceValues(data, field.setId, true).map(function (choice) { return choice.value; }));
    var values = field.type === 'choiceMulti' ? asArray(getPath(node, field.path)) : [getPath(node, field.path)];
    values.filter(function (value) { return value != null && value !== ''; }).forEach(function (value) {
      if (!allowed.has(String(value))) throw new Error('节点“' + node.id + '”字段“' + field.label + '”包含不存在的选项：' + value);
    });
  }
  function validateProject(project) {
    var data = normalizeProject(project);
    if (!data.stages.length) throw new Error('项目至少需要一个时间阶段。');
    if (!data.scenes.length) throw new Error('项目至少需要一个决策场景。');
    var stageIds = new Set(data.stages.map(function (item) { return item.id; }));
    var sceneIds = new Set(data.scenes.map(function (item) { return item.id; }));
    var validSets = choiceSetIds();
    var choiceKeys = new Set();
    data.choices.forEach(function (choice) {
      if (!choice.id || !choice.setId || !choice.value) throw new Error('选择项缺少ID、目录或值。');
      if (!validSets.has(choice.setId)) throw new Error('选择项“' + choice.id + '”引用未知目录：' + choice.setId);
      var key = choice.setId + '|' + choice.value;
      if (choiceKeys.has(key)) throw new Error('选择目录“' + choice.setId + '”中存在重复值：' + choice.value);
      choiceKeys.add(key);
    });
    var nodeIds = new Set();
    data.nodes.forEach(function (node) {
      if (!node.id || nodeIds.has(node.id)) throw new Error('节点ID缺失或重复：' + node.id);
      nodeIds.add(node.id);
      if (!String(node.name || '').trim()) throw new Error('节点“' + node.id + '”缺少名称。');
      if (!isPlainObject(node.location)) throw new Error('节点“' + node.id + '”的 location 必须是对象。');
      if (!stageIds.has(node.location.stageId)) throw new Error('节点“' + node.id + '”引用了不存在的时间阶段。');
      if (!sceneIds.has(node.location.sceneId)) throw new Error('节点“' + node.id + '”引用了不存在的决策场景。');
      if (!isPlainObject(node.metadata)) throw new Error('节点“' + node.id + '”的 metadata 必须是对象。');
      if (!node.created_at || Number.isNaN(new Date(node.created_at).getTime())) throw new Error('节点“' + node.id + '”的 created_at 无效。');
      if (!node.updated_at || Number.isNaN(new Date(node.updated_at).getTime())) throw new Error('节点“' + node.id + '”的 updated_at 无效。');
      schema.nodeFields.forEach(function (field) {
        var value = getPath(node, field.path);
        if (field.required && (value == null || value === '' || (Array.isArray(value) && !value.length))) throw new Error('节点“' + node.id + '”缺少必填字段“' + field.label + '”。');
        validateChoiceField(data, node, field);
      });
    });
    var relationIds = new Set();
    var relationTypes = new Set(choiceValues(data,'relationTypes',true).map(function (choice) { return choice.value; }));
    data.relations.forEach(function (relation) {
      if (!relation.id || relationIds.has(relation.id)) throw new Error('关系ID缺失或重复：' + relation.id);
      relationIds.add(relation.id);
      if (!nodeIds.has(relation.from) || !nodeIds.has(relation.to)) throw new Error('关系“' + relation.id + '”存在悬空节点。');
      if (relation.from === relation.to) throw new Error('关系“' + relation.id + '”不能连接到自身。');
      if (!relationTypes.has(relation.type)) throw new Error('关系“' + relation.id + '”引用不存在的关系类型选项：' + relation.type);
    });
    return true;
  }

  function roleExists(role) { return schema.roles.some(function (item) { return item.value === role; }); }
  function canManageChoices(role) { return role === 'optionAdmin' || role === 'chiefEditor'; }
  function canMerge(role) { return role === 'chiefEditor'; }
  function addChoice(project, payload, role) {
    if (!canManageChoices(role)) throw new Error('当前角色没有新增选择项的权限。请由选项管理员或主编操作。');
    var data = normalizeProject(project);
    var setId = String(payload && payload.setId || '');
    var definition = schema.choiceSets.find(function (set) { return set.id === setId; });
    if (!definition || !definition.editable) throw new Error('该选择目录不允许扩展。');
    var label = String(payload && payload.label || '').trim();
    var value = slugValue(payload && payload.value != null ? payload.value : label);
    if (!label || !value) throw new Error('选择项名称不能为空。');
    if (data.choices.some(function (choice) { return choice.setId === setId && (choice.value === value || choice.label.toLowerCase() === label.toLowerCase()); })) throw new Error('该选择目录中已存在同名或同值选项。');
    var id = payload && payload.id ? payload.id : nextChoiceId(data);
    data.choices.push({ id:id, setId:setId, value:value, label:label, order:Number(payload && payload.order) || choiceValues(data,setId,true).length + 1, active:true, system:false, createdBy:String(payload && payload.createdBy || '') });
    data.meta.counters.choice = Math.max(data.meta.counters.choice, counterFromId(id, data.meta.counters.choice + 1));
    validateProject(data);
    return data;
  }
  function setChoiceActive(project, choiceId, active, role) {
    if (!canManageChoices(role)) throw new Error('当前角色没有维护选择项的权限。');
    var data = normalizeProject(project);
    var choice = data.choices.find(function (item) { return item.id === choiceId; });
    if (!choice) throw new Error('未找到选择项：' + choiceId);
    if (choice.system && active === false && data.nodes.some(function (node) {
      return schema.nodeFields.some(function (field) { return field.setId === choice.setId && asArray(getPath(node,field.path)).indexOf(choice.value) !== -1; });
    })) throw new Error('系统选项正在被节点使用，不能停用。');
    choice.active = active !== false;
    return data;
  }

  function createNode(project, payload) {
    var data = normalizeProject(project);
    var id = payload && payload.id ? payload.id : nextNodeId(data);
    var now = new Date().toISOString();
    var node = normalizeNode(Object.assign({}, payload || {}, { id:id, created_at:now, updated_at:now }), {}, now);
    if (!node.name.trim()) throw new Error('节点名称不能为空。');
    data.nodes.push(node); data.meta.counters.node = Math.max(data.meta.counters.node, counterFromId(id, data.meta.counters.node + 1));
    validateProject(data); return data;
  }
  function updateNode(project, nodeId, changes) {
    var data = normalizeProject(project);
    var index = data.nodes.findIndex(function (node) { return node.id === nodeId; });
    if (index === -1) throw new Error('未找到节点：' + nodeId);
    var createdAt = data.nodes[index].created_at;
    data.nodes[index] = normalizeNode(Object.assign({}, data.nodes[index], changes || {}, { id:nodeId, created_at:createdAt, updated_at:new Date().toISOString() }), {}, createdAt);
    validateProject(data); return data;
  }
  function deleteNode(project, nodeId) {
    var data = normalizeProject(project);
    if (!data.nodes.some(function (node) { return node.id === nodeId; })) throw new Error('未找到节点：' + nodeId);
    data.nodes = data.nodes.filter(function (node) { return node.id !== nodeId; });
    data.relations = data.relations.filter(function (relation) { return relation.from !== nodeId && relation.to !== nodeId; });
    validateProject(data); return data;
  }
  function createRelation(project, payload) {
    var data = normalizeProject(project);
    var from = String(payload && payload.from || ''), to = String(payload && payload.to || ''), type = String(payload && payload.type || 'normal');
    if (from === to) throw new Error('节点不能连接到自身。');
    var nodeIds = new Set(data.nodes.map(function (node) { return node.id; }));
    if (!nodeIds.has(from) || !nodeIds.has(to)) throw new Error('关系两端必须选择有效节点。');
    if (data.relations.some(function (relation) { return relation.from === from && relation.to === to && relation.type === type; })) throw new Error('已存在相同起点、终点和类型的重复关系。');
    var id = payload && payload.id ? payload.id : nextRelationId(data);
    data.relations.push({ id:id, from:from, to:to, type:type, label:String(payload && payload.label || '') });
    data.meta.counters.relation = Math.max(data.meta.counters.relation, counterFromId(id, data.meta.counters.relation + 1));
    validateProject(data); return data;
  }
  function deleteRelation(project, relationId) {
    var data = normalizeProject(project), before = data.relations.length;
    data.relations = data.relations.filter(function (relation) { return relation.id !== relationId; });
    if (data.relations.length === before) throw new Error('未找到关系：' + relationId);
    validateProject(data); return data;
  }

  function exportProject(project) { var data = normalizeProject(project); validateProject(data); data.meta.updated = new Date().toISOString(); return JSON.stringify(data,null,2); }
  function importProject(text) { var parsed; try { parsed = JSON.parse(text); } catch (error) { throw new Error('JSON文件格式不正确。'); } var data = normalizeProject(parsed); validateProject(data); return data; }
  function resolveStorage(customStorage) {
    if (customStorage) return customStorage;
    if (!root) return null;
    try { var storage = root.localStorage, probe='__decision_network_probe__'; storage.setItem(probe,'1'); storage.removeItem(probe); return storage; } catch (error) { return null; }
  }
  function saveKey(key,value) { if (state.storage) state.storage.setItem(key,JSON.stringify(value)); }
  function loadKey(key) { if (!state.storage) return null; var raw=state.storage.getItem(key); if (!raw) return null; try { return JSON.parse(raw); } catch (error) { return null; } }
  function bootstrap(seedProject, customStorage) {
    state.seed = normalizeProject(seedProject); state.storage = resolveStorage(customStorage);
    var storedCurrent=loadKey(STORAGE_KEY), storedBaseline=loadKey(BASELINE_KEY), storedProfile=loadKey(PROFILE_KEY);
    try { state.current=storedCurrent?normalizeProject(storedCurrent):clone(state.seed); validateProject(state.current); } catch (error) { state.current=clone(state.seed); }
    try { state.baseline=storedBaseline?normalizeProject(storedBaseline):clone(state.current); validateProject(state.baseline); } catch (error2) { state.baseline=clone(state.current); }
    if (storedProfile && storedProfile.name && roleExists(storedProfile.role)) state.profile={name:String(storedProfile.name),role:storedProfile.role};
    if (root) root.DecisionData=state.current;
    return clone(state.current);
  }
  function getCurrent(){return clone(state.current||state.seed||{});} function getBaseline(){return clone(state.baseline||state.current||state.seed||{});}
  function saveCurrent(project){var data=normalizeProject(project);validateProject(data);data.meta.updated=new Date().toISOString();state.current=data;if(root)root.DecisionData=state.current;saveKey(STORAGE_KEY,state.current);return clone(state.current);}
  function setBaseline(project){var data=normalizeProject(project);validateProject(data);state.baseline=clone(data);state.current=clone(data);saveKey(BASELINE_KEY,state.baseline);saveKey(STORAGE_KEY,state.current);if(root)root.DecisionData=state.current;return clone(state.current);}
  function resetToBaseline(){if(!state.baseline)throw new Error('尚未导入基准版。');return saveCurrent(state.baseline);} function resetCurrent(){if(!state.seed)throw new Error('尚未初始化默认项目。');state.baseline=clone(state.seed);saveKey(BASELINE_KEY,state.baseline);return saveCurrent(state.seed);}
  function setProfile(profile){profile=profile||{};var name=String(profile.name||'').trim(),role=String(profile.role||'editor');if(!name)throw new Error('请填写编辑者姓名。');if(!roleExists(role))throw new Error('未知编辑角色。');state.profile={name:name,role:role};saveKey(PROFILE_KEY,state.profile);return clone(state.profile);}
  function getProfile(){return clone(state.profile);} function setEditor(name){return setProfile({name:name,role:state.profile.role||'editor'}).name;} function getEditor(){return state.profile.name||'';}

  function projectFingerprint(project){var data=clone(project||{});if(data.meta){delete data.meta.updated;delete data.meta.mergedAt;delete data.meta.mergeEditors;}return simpleHash(stableStringify(data));}
  function escapePathSegment(segment){return String(segment).replace(/~/g,'~0').replace(/\//g,'~1');} function unescapePathSegment(segment){return String(segment).replace(/~1/g,'/').replace(/~0/g,'~');}
  function diffLeaves(base,after,path,output){path=path||'';output=output||[];if(deepEqual(base,after))return output;if(isPlainObject(base)&&isPlainObject(after)){Array.from(new Set(Object.keys(base).concat(Object.keys(after)))).sort().forEach(function(key){diffLeaves(base[key],after[key],path+'/'+escapePathSegment(key),output);});return output;}output.push({path:path||'/',baseValue:clone(base===undefined?null:base),value:clone(after===undefined?null:after)});return output;}
  function entityMap(items){var map=new Map();(items||[]).forEach(function(item){map.set(item.id,item);});return map;}
  var COLLECTION_TYPES={stages:'stage',scenes:'scene',nodes:'node',relations:'relation',choices:'choice'};
  function computeChanges(baseline,current){var changes=[];Object.keys(COLLECTION_TYPES).forEach(function(collection){var baseMap=entityMap(baseline[collection]),currentMap=entityMap(current[collection]);Array.from(new Set(Array.from(baseMap.keys()).concat(Array.from(currentMap.keys())))).sort().forEach(function(id){var before=baseMap.get(id),after=currentMap.get(id);if(!before&&after)changes.push({collection:collection,entityType:COLLECTION_TYPES[collection],entityId:id,action:'create',base:null,after:clone(after),patch:[]});else if(before&&!after)changes.push({collection:collection,entityType:COLLECTION_TYPES[collection],entityId:id,action:'delete',base:clone(before),after:null,patch:[]});else if(!deepEqual(before,after))changes.push({collection:collection,entityType:COLLECTION_TYPES[collection],entityId:id,action:'update',base:clone(before),after:clone(after),patch:diffLeaves(before,after)});});});return changes;}
  function createChangePackage(baseline,current,editor){baseline=normalizeProject(baseline);current=normalizeProject(current);validateProject(baseline);validateProject(current);editor=String(editor||'').trim();if(!editor)throw new Error('请先填写编辑者姓名。');if(baseline.meta.projectId!==current.meta.projectId)throw new Error('当前项目与基准版不是同一个项目。');return{packageType:'decision-network-change-package',schemaVersion:'2.0',packageId:'C-'+randomSuffix(),projectId:baseline.meta.projectId,baseVersion:baseline.meta.projectVersion||'v001',baseFingerprint:projectFingerprint(baseline),editor:editor,exportedAt:new Date().toISOString(),changes:computeChanges(baseline,current)};}
  function exportChangePackage(baseline,current,editor){return JSON.stringify(createChangePackage(baseline,current,editor),null,2);} function importChangePackage(text){var pkg;try{pkg=JSON.parse(text);}catch(error){throw new Error('修改包不是有效JSON。');}if(!pkg||pkg.packageType!=='decision-network-change-package'||!Array.isArray(pkg.changes))throw new Error('文件不是有效的决策网修改包。');return pkg;}
  function changeSummary(pkg){var summary={create:0,update:0,delete:0,nodes:0,relations:0,choices:0,total:0};(pkg.changes||[]).forEach(function(change){summary[change.action]+=1;summary.total+=1;if(change.collection==='nodes')summary.nodes+=1;if(change.collection==='relations')summary.relations+=1;if(change.collection==='choices')summary.choices+=1;});return summary;}

  function getJsonPath(obj,path){if(path==='/'||!path)return obj;return path.split('/').slice(1).map(unescapePathSegment).reduce(function(value,key){return value==null?undefined:value[key];},obj);} function setJsonPath(obj,path,value){if(path==='/'||!path)return clone(value);var parts=path.split('/').slice(1).map(unescapePathSegment),target=obj;parts.slice(0,-1).forEach(function(key){if(!isPlainObject(target[key]))target[key]={};target=target[key];});var last=parts[parts.length-1];if(value===null)delete target[last];else target[last]=clone(value);return obj;}
  function getEntity(project,collection,id){return(project[collection]||[]).find(function(item){return item.id===id;});} function replaceEntity(project,collection,entity){var list=project[collection]||(project[collection]=[]),index=list.findIndex(function(item){return item.id===entity.id;});if(index===-1)list.push(clone(entity));else list[index]=clone(entity);} function removeEntity(project,collection,id){project[collection]=(project[collection]||[]).filter(function(item){return item.id!==id;});}
  function conflictId(packageIndex,changeIndex,path){return'CF-'+packageIndex+'-'+changeIndex+'-'+simpleHash(path||'/');} function normalizeResolution(value){if(!value)return null;if(typeof value==='string')return{choice:value};return value;}
  function applyConflictResolution(merged,conflict,resolution){resolution=normalizeResolution(resolution);if(!resolution||resolution.choice==='current')return;if(conflict.kind==='delete-modified'){if(resolution.choice==='incoming')removeEntity(merged,conflict.collection,conflict.entityId);return;}if(conflict.kind==='create-collision'){if(resolution.choice==='incoming')replaceEntity(merged,conflict.collection,conflict.incomingValue);if(resolution.choice==='manual')replaceEntity(merged,conflict.collection,resolution.value);return;}var entity=getEntity(merged,conflict.collection,conflict.entityId);if(!entity)return;if(resolution.choice==='incoming')setJsonPath(entity,conflict.path,conflict.incomingValue);if(resolution.choice==='manual')setJsonPath(entity,conflict.path,resolution.value);}
  function mergeChangePackages(baseline,packages,resolutions){baseline=normalizeProject(baseline);validateProject(baseline);packages=packages||[];resolutions=resolutions||{};var merged=clone(baseline),conflicts=[],rejected=[],applied=[];packages.forEach(function(pkg,packageIndex){var reason='';if(pkg.projectId!==baseline.meta.projectId)reason='项目ID不一致';else if(pkg.baseVersion!==baseline.meta.projectVersion)reason='基准版本不一致';else if(pkg.baseFingerprint!==projectFingerprint(baseline))reason='基准内容指纹不一致';if(reason){rejected.push({packageId:pkg.packageId,editor:pkg.editor,reason:reason});return;}(pkg.changes||[]).forEach(function(change,changeIndex){var id=change.entityId,collection=change.collection,currentEntity=getEntity(merged,collection,id);if(!COLLECTION_TYPES[collection]){rejected.push({packageId:pkg.packageId,editor:pkg.editor,reason:'未知数据集合：'+collection});return;}if(change.action==='create'){if(!currentEntity){replaceEntity(merged,collection,change.after);applied.push({editor:pkg.editor,change:change});return;}if(deepEqual(currentEntity,change.after))return;var cc={id:conflictId(packageIndex,changeIndex,'/create'),kind:'create-collision',editor:pkg.editor,packageId:pkg.packageId,collection:collection,entityType:change.entityType,entityId:id,action:'create',path:'/',baseValue:null,currentValue:clone(currentEntity),incomingValue:clone(change.after)};if(resolutions[cc.id])applyConflictResolution(merged,cc,resolutions[cc.id]);else conflicts.push(cc);return;}if(change.action==='delete'){if(!currentEntity)return;if(deepEqual(currentEntity,change.base)){removeEntity(merged,collection,id);applied.push({editor:pkg.editor,change:change});return;}var dc={id:conflictId(packageIndex,changeIndex,'/delete'),kind:'delete-modified',editor:pkg.editor,packageId:pkg.packageId,collection:collection,entityType:change.entityType,entityId:id,action:'delete',path:'/',baseValue:clone(change.base),currentValue:clone(currentEntity),incomingValue:null};if(resolutions[dc.id])applyConflictResolution(merged,dc,resolutions[dc.id]);else conflicts.push(dc);return;}if(!currentEntity){var mc={id:conflictId(packageIndex,changeIndex,'/missing'),kind:'update-missing',editor:pkg.editor,packageId:pkg.packageId,collection:collection,entityType:change.entityType,entityId:id,action:'update',path:'/',baseValue:clone(change.base),currentValue:null,incomingValue:clone(change.after)};var mr=resolutions[mc.id];if(mr&&(mr.choice==='incoming'||mr.choice==='manual'))replaceEntity(merged,collection,mr.choice==='manual'?mr.value:change.after);else if(!mr)conflicts.push(mc);return;}(change.patch||[]).forEach(function(patch,patchIndex){var currentValue=getJsonPath(currentEntity,patch.path);if(deepEqual(currentValue,patch.baseValue)){setJsonPath(currentEntity,patch.path,patch.value);applied.push({editor:pkg.editor,change:change,path:patch.path});return;}if(deepEqual(currentValue,patch.value))return;var fc={id:conflictId(packageIndex,changeIndex,patch.path+'-'+patchIndex),kind:'field',editor:pkg.editor,packageId:pkg.packageId,collection:collection,entityType:change.entityType,entityId:id,action:'update',path:patch.path,baseValue:clone(patch.baseValue),currentValue:clone(currentValue),incomingValue:clone(patch.value)};if(resolutions[fc.id])applyConflictResolution(merged,fc,resolutions[fc.id]);else conflicts.push(fc);});});});try{validateProject(merged);}catch(error){rejected.push({packageId:'MERGED',editor:'',reason:'合并后数据校验失败：'+error.message});}return{merged:normalizeProject(merged),conflicts:conflicts,rejected:rejected,applied:applied};}
  function nextProjectVersion(version){var match=String(version||'v001').match(/^v(\d+)$/i),next=match?Number(match[1])+1:2;return'v'+String(next).padStart(3,'0');}
  function finalizeMergedProject(project,packages){var data=normalizeProject(project);data.meta.previousVersion=data.meta.projectVersion;data.meta.projectVersion=nextProjectVersion(data.meta.projectVersion);data.meta.mergedAt=new Date().toISOString();data.meta.mergeEditors=Array.from(new Set((packages||[]).map(function(pkg){return pkg.editor;}).filter(Boolean)));data.meta.updated=data.meta.mergedAt;validateProject(data);return data;}

  return {
    STORAGE_KEY:STORAGE_KEY,BASELINE_KEY:BASELINE_KEY,PROFILE_KEY:PROFILE_KEY,
    normalizeProject:normalizeProject,validateProject:validateProject,choiceValues:choiceValues,choiceLabel:choiceLabel,
    nextNodeId:nextNodeId,nextRelationId:nextRelationId,nextChoiceId:nextChoiceId,
    addChoice:addChoice,setChoiceActive:setChoiceActive,canManageChoices:canManageChoices,canMerge:canMerge,
    createNode:createNode,updateNode:updateNode,deleteNode:deleteNode,createRelation:createRelation,deleteRelation:deleteRelation,
    exportProject:exportProject,importProject:importProject,bootstrap:bootstrap,getCurrent:getCurrent,getBaseline:getBaseline,saveCurrent:saveCurrent,setBaseline:setBaseline,resetToBaseline:resetToBaseline,resetCurrent:resetCurrent,
    setProfile:setProfile,getProfile:getProfile,setEditor:setEditor,getEditor:getEditor,
    projectFingerprint:projectFingerprint,computeChanges:computeChanges,createChangePackage:createChangePackage,exportChangePackage:exportChangePackage,importChangePackage:importChangePackage,changeSummary:changeSummary,mergeChangePackages:mergeChangePackages,nextProjectVersion:nextProjectVersion,finalizeMergedProject:finalizeMergedProject,stableStringify:stableStringify,deepEqual:deepEqual,getPath:getPath,setDotPath:setDotPath
  };
});
