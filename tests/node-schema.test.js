'use strict';

const assert = require('assert');
const fs = require('fs');
const path = require('path');
const store = require('../assets/store.js');

function legacyProject() {
  return {
    schemaVersion: '4.0',
    meta: { title: '测试决策网', scope: '测试', updated: '2026-01-02' },
    stages: [{ id: 'S1', name: '阶段一', order: 1 }],
    scenes: [{ id: 'C1', name: '场景一', order: 1 }],
    nodes: [{
      id: 'N001',
      title: '选择供应商',
      stageId: 'S1',
      sceneId: 'C1',
      status: 'periodic',
      granularityTags: ['L1行业模板'],
      dataVersions: ['最小可行版'],
      industry: '基建',
      category: '钢材',
      enterpriseMode: '销售型供应链企业（无库存、以销定采、供应商直发）'
    }],
    relations: [],
    choices: [{ id: 'OLD-1', setId: 'nodeStatuses', value: 'periodic', label: '周期决策' }]
  };
}

function testLegacyMigration() {
  const migrated = store.normalizeProject(legacyProject());
  const node = migrated.nodes[0];
  assert.equal(migrated.schemaVersion, '4.1');
  assert.equal(node.name, '选择供应商');
  assert.equal(node.type, 'periodic');
  assert.equal(node.status, 'active');
  assert.deepEqual(node.location, { stageId: 'S1', sceneId: 'C1' });
  assert.deepEqual(node.metadata, {});
  assert.equal(node.created_at, '2026-01-02T00:00:00.000Z');
  assert.equal(node.updated_at, node.created_at);
  assert.equal(Object.prototype.hasOwnProperty.call(node, 'title'), false);
  assert.equal(Object.prototype.hasOwnProperty.call(node, 'stageId'), false);
  assert.equal(Object.prototype.hasOwnProperty.call(node, 'sceneId'), false);
  assert(migrated.choices.some((choice) => choice.setId === 'nodeTypes' && choice.value === 'periodic'));
  assert(!migrated.choices.some((choice) => choice.setId === 'nodeStatuses'));
  assert.equal(store.validateProject(migrated), true);
}

function testCreateAndUpdateTimestamps() {
  let project = store.normalizeProject(legacyProject());
  project.nodes = [];
  project.relations = [];
  project = store.createNode(project, {
    id: 'N002',
    name: '确定报价',
    type: 'normal',
    status: 'pending',
    location: { stageId: 'S1', sceneId: 'C1' },
    metadata: { source: 'test' },
    granularityTags: ['L1行业模板'],
    dataVersions: ['最小可行版'],
    industry: '基建',
    category: '钢材',
    enterpriseMode: '销售型供应链企业（无库存、以销定采、供应商直发）'
  });
  const created = project.nodes[0];
  assert.equal(created.metadata.source, 'test');
  assert(!Number.isNaN(new Date(created.created_at).getTime()));
  assert.equal(created.created_at, created.updated_at);

  project = store.updateNode(project, 'N002', { name: '确定最终报价' });
  const updated = project.nodes[0];
  assert.equal(updated.name, '确定最终报价');
  assert.equal(updated.created_at, created.created_at);
  assert(new Date(updated.updated_at).getTime() >= new Date(created.updated_at).getTime());
}

function testCanonicalSeed() {
  const seedPath = path.join(__dirname, '..', '初始基准版_v001.json');
  const seed = JSON.parse(fs.readFileSync(seedPath, 'utf8'));
  assert.equal(seed.schemaVersion, '4.1');
  assert.equal(store.validateProject(seed), true);
  seed.nodes.forEach((node) => {
    assert(node.name);
    assert(node.type);
    assert(node.status);
    assert(node.location && node.location.stageId && node.location.sceneId);
    assert(node.created_at && node.updated_at);
    assert.equal(Object.prototype.hasOwnProperty.call(node, 'title'), false);
    assert.equal(Object.prototype.hasOwnProperty.call(node, 'stageId'), false);
    assert.equal(Object.prototype.hasOwnProperty.call(node, 'sceneId'), false);
  });
}

testLegacyMigration();
testCreateAndUpdateTimestamps();
testCanonicalSeed();
console.log('node-schema tests passed');
