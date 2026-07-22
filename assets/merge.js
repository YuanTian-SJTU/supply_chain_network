(function (root, factory) {
  var api = factory(root);
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (root) root.DecisionMerge = api;
})(typeof window !== 'undefined' ? window : null, function (root) {
  'use strict';

  var state = {
    baseline: null,
    packages: [],
    result: null,
    resolutions: {},
    finalized: null,
    report: null
  };

  function h(value) { return root.DecisionApp.escapeHtml(value == null ? '' : value); }
  function clone(value) { return JSON.parse(JSON.stringify(value)); }
  function safeFilename(value) { return String(value || '决策网').replace(/[\\/:*?"<>|]/g, '_'); }
  function download(text, filename, mime) {
    var blob = new Blob([text], { type: mime || 'application/json;charset=utf-8' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = filename; document.body.appendChild(a); a.click();
    var href = a.href; a.remove(); setTimeout(function () { URL.revokeObjectURL(href); }, 500);
  }
  function readFile(file) {
    return new Promise(function (resolve, reject) {
      var reader = new FileReader();
      reader.onload = function () { resolve(String(reader.result || '')); };
      reader.onerror = function () { reject(new Error('读取文件失败：' + file.name)); };
      reader.readAsText(file, 'utf-8');
    });
  }
  function valueText(value) {
    if (value === null || value === undefined || value === '') return '（空）';
    if (typeof value === 'string') return value;
    return JSON.stringify(value, null, 2);
  }
  function entityLabel(conflict) {
    var entity = (state.baseline && (state.baseline[conflict.collection] || []).find(function (item) { return item.id === conflict.entityId; })) || {};
    return entity.title || entity.name || entity.label || conflict.entityId;
  }
  function header(data) {
    return root.DecisionApp.renderHeader ? root.DecisionApp.renderHeader(data, '', '') : '';
  }
  function render(data) {
    if (!state.baseline) state.baseline = root.DecisionStore.getBaseline();
    var app = document.getElementById('app');
    app.innerHTML = [
      '<header class="app-header"><div class="brand-block"><a class="brand" href="index.html"><span class="brand-mark">决</span><span><strong>', h(data.meta.title), '</strong><small>离线修改包合并中心</small></span></a></div><nav class="top-nav"><a href="index.html">总网</a><a class="active" href="index.html#page=merge">合并中心</a><a href="编辑与合并手册.html">编辑手册</a></nav><div class="version-pill">应用 v', h(data.meta.appVersion || data.meta.version), ' · 基准 ', h((state.baseline.meta || {}).projectVersion || 'v001'), '</div></header>',
      '<main class="page-shell merge-page">',
      (root.DecisionStore.getProfile().role !== 'chiefEditor' ? '<section class="merge-warning"><h2>当前不是主编角色</h2><p>离线流程规定只有主编执行基准导入与修改包合并。请点击下方按钮，将本机角色设置为主编。</p><button type="button" class="primary-button" data-editor-action="set-editor">设置编辑者与权限</button></section>' : ''),
      '<section class="detail-hero merge-hero"><div><span class="eyebrow">主电脑使用</span><h1>离线修改包合并中心</h1><p>导入统一基准版和多人修改包，自动合并不同节点或不同字段的修改；同一字段冲突时由主编选择。</p></div><div class="merge-step-pills"><span>1 导入基准</span><span>2 导入修改包</span><span>3 自动合并</span><span>4 处理冲突</span><span>5 导出新基准</span></div></section>',
      '<section class="merge-control-grid">',
      '<article class="merge-control-card"><span class="step-no">01</span><h2>基准项目</h2><p id="merge-baseline-info"></p><button type="button" class="primary-button" data-merge-action="import-baseline">导入基准版JSON</button></article>',
      '<article class="merge-control-card"><span class="step-no">02</span><h2>个人修改包</h2><p id="merge-package-info"></p><div><button type="button" class="primary-button" data-merge-action="import-packages">导入多个 .dnchange</button><button type="button" class="secondary-button" data-merge-action="clear-packages">清空</button></div></article>',
      '<article class="merge-control-card"><span class="step-no">03</span><h2>执行合并</h2><p>先自动处理无冲突修改，再列出必须人工选择的冲突。</p><button type="button" class="primary-button" data-merge-action="run-merge">开始自动合并</button></article>',
      '</section>',
      '<section id="merge-package-list" class="merge-package-list"></section>',
      '<section id="merge-results" class="merge-results"></section>',
      '</main>'
    ].join('');
    refreshSummary();
    if (state.result) renderResult();
  }
  function refreshSummary() {
    var baselineInfo = document.getElementById('merge-baseline-info');
    var packageInfo = document.getElementById('merge-package-info');
    if (baselineInfo) baselineInfo.innerHTML = '<strong>' + h(state.baseline.meta.title) + '</strong><br>版本 ' + h(state.baseline.meta.projectVersion || 'v001') + ' · ' + state.baseline.nodes.length + ' 个节点';
    if (packageInfo) packageInfo.innerHTML = state.packages.length ? '<strong>' + state.packages.length + ' 个修改包</strong><br>来自 ' + h(Array.from(new Set(state.packages.map(function (item) { return item.pkg.editor; }))).join('、')) : '尚未导入修改包';
    var list = document.getElementById('merge-package-list');
    if (!list) return;
    if (!state.packages.length) { list.innerHTML = ''; return; }
    list.innerHTML = '<div class="section-heading"><span>包</span><div><h2>待合并修改包</h2><p>所有修改包必须来自同一份基准版。</p></div></div><div class="package-cards">' + state.packages.map(function (item, index) {
      var sum = root.DecisionStore.changeSummary(item.pkg);
      return '<article class="package-card"><header><strong>' + h(item.pkg.editor) + '</strong><button type="button" data-merge-action="remove-package" data-index="' + index + '">移除</button></header><p>' + h(item.fileName) + '</p><div><span>基准 ' + h(item.pkg.baseVersion) + '</span><span>新增 ' + sum.create + '</span><span>修改 ' + sum.update + '</span><span>删除 ' + sum.delete + '</span><span>选择项 ' + (sum.choices || 0) + '</span></div></article>';
    }).join('') + '</div>';
  }
  function runMerge() {
    if (!state.baseline) return alert('请先导入基准版。');
    if (!state.packages.length) return alert('请先导入至少一个修改包。');
    state.result = root.DecisionStore.mergeChangePackages(state.baseline, state.packages.map(function (item) { return item.pkg; }), state.resolutions);
    state.finalized = null;
    renderResult();
  }
  function renderResult() {
    var box = document.getElementById('merge-results');
    if (!box || !state.result) return;
    var result = state.result;
    var rejectedHtml = result.rejected.length ? '<section class="merge-warning"><h2>未纳入合并的文件</h2>' + result.rejected.map(function (item) { return '<p><strong>' + h(item.editor || item.packageId) + '</strong>：' + h(item.reason) + '</p>'; }).join('') + '</section>' : '';
    var conflictsHtml = result.conflicts.length ? '<section class="conflict-section"><div class="section-heading"><span>!</span><div><h2>待处理冲突（' + result.conflicts.length + '）</h2><p>请选择保留主电脑当前值、采用修改包值，或手工填写合并值。</p></div></div><div class="conflict-list">' + result.conflicts.map(renderConflict).join('') + '</div><div class="merge-action-bar"><button type="button" class="primary-button" data-merge-action="apply-resolutions">应用选择并重新合并</button></div></section>' : '';
    var ready = !result.conflicts.length && !result.rejected.length;
    var readyHtml = ready ? '<section class="merge-success"><div><span>✓</span><div><h2>合并结果已就绪</h2><p>自动应用 ' + result.applied.length + ' 项字段或记录变更。导出时将基准版本从 ' + h(state.baseline.meta.projectVersion) + ' 升级为 ' + h(root.DecisionStore.nextProjectVersion(state.baseline.meta.projectVersion)) + '。</p></div></div><div class="merge-success-actions"><button type="button" class="primary-button" data-merge-action="export-merged">导出新基准版</button><button type="button" class="secondary-button" data-merge-action="set-local-baseline">设为本机基准版</button><button type="button" class="secondary-button" data-merge-action="export-report">导出合并报告</button></div></section>' : '';
    var partialHtml = !ready && !result.conflicts.length && result.rejected.length ? '<section class="merge-warning"><p>存在未纳入的修改包。请移除或更换文件后重新合并。</p></section>' : '';
    box.innerHTML = '<section class="merge-summary-bar"><span>已应用 <strong>' + result.applied.length + '</strong></span><span>冲突 <strong>' + result.conflicts.length + '</strong></span><span>拒绝 <strong>' + result.rejected.length + '</strong></span></section>' + rejectedHtml + conflictsHtml + readyHtml + partialHtml;
  }
  function renderConflict(conflict) {
    var label = entityLabel(conflict);
    var incomingLabel = conflict.kind === 'delete-modified' ? '删除该记录' : valueText(conflict.incomingValue);
    var currentLabel = valueText(conflict.currentValue);
    var manualDefault = conflict.kind === 'delete-modified' ? '' : incomingLabel;
    return '<article class="conflict-card" data-conflict-id="' + h(conflict.id) + '"><header><div><span>' + h(conflict.entityType) + '</span><strong>' + h(label) + '</strong><small>' + h(conflict.entityId + ' · ' + conflict.path) + '</small></div><em>来自 ' + h(conflict.editor) + '</em></header><div class="conflict-base"><span>共同基准值</span><pre>' + h(valueText(conflict.baseValue)) + '</pre></div><div class="conflict-options"><label><input type="radio" name="' + h(conflict.id) + '" value="current" checked><span><b>保留主电脑当前值</b><pre>' + h(currentLabel) + '</pre></span></label><label><input type="radio" name="' + h(conflict.id) + '" value="incoming"><span><b>采用 ' + h(conflict.editor) + ' 的值</b><pre>' + h(incomingLabel) + '</pre></span></label>' + (conflict.kind === 'delete-modified' ? '' : '<label class="manual-option"><input type="radio" name="' + h(conflict.id) + '" value="manual"><span><b>手工合并</b><textarea data-manual-value rows="5">' + h(manualDefault) + '</textarea><small>字符串可直接填写；数组或对象请填写有效JSON。</small></span></label>') + '</div></article>';
  }
  function parseManual(text) {
    var trimmed = String(text || '').trim();
    if (!trimmed) return '';
    try { return JSON.parse(trimmed); } catch (error) { return trimmed; }
  }
  function collectResolutions() {
    document.querySelectorAll('.conflict-card').forEach(function (card) {
      var id = card.getAttribute('data-conflict-id');
      var checked = card.querySelector('input[type="radio"]:checked');
      var choice = checked ? checked.value : 'current';
      var resolution = { choice: choice };
      if (choice === 'manual') resolution.value = parseManual((card.querySelector('[data-manual-value]') || {}).value);
      state.resolutions[id] = resolution;
    });
  }
  function finalizedProject() {
    if (!state.result || state.result.conflicts.length || state.result.rejected.length) throw new Error('合并结果尚未就绪。');
    if (!state.finalized) state.finalized = root.DecisionStore.finalizeMergedProject(state.result.merged, state.packages.map(function (item) { return item.pkg; }));
    return state.finalized;
  }
  function buildReportHtml(project) {
    var packageRows = state.packages.map(function (item) {
      var sum = root.DecisionStore.changeSummary(item.pkg);
      return '<tr><td>' + h(item.pkg.editor) + '</td><td>' + h(item.fileName) + '</td><td>' + sum.create + '</td><td>' + sum.update + '</td><td>' + sum.delete + '</td></tr>';
    }).join('');
    return '<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><title>决策网合并报告</title><style>body{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","Microsoft YaHei",sans-serif;margin:40px;color:#24304a}h1{margin-bottom:6px}p{color:#5d6780}table{border-collapse:collapse;width:100%;margin-top:24px}th,td{border:1px solid #d8deea;padding:10px;text-align:left}th{background:#f4f6fa}.summary{display:flex;gap:16px;margin:24px 0}.summary span{padding:12px 18px;background:#f4f6fa;border-radius:10px}</style></head><body><h1>决策网合并报告</h1><p>项目：' + h(project.meta.title) + '</p><div class="summary"><span>原基准：' + h(project.meta.previousVersion) + '</span><span>新基准：' + h(project.meta.projectVersion) + '</span><span>合并时间：' + h(project.meta.mergedAt) + '</span><span>参与者：' + h((project.meta.mergeEditors || []).join('、')) + '</span></div><h2>修改包明细</h2><table><thead><tr><th>编辑者</th><th>文件</th><th>新增</th><th>修改</th><th>删除</th></tr></thead><tbody>' + packageRows + '</tbody></table><h2>合并结果</h2><p>自动应用字段/记录变更：' + state.result.applied.length + ' 项；冲突均已处理；拒绝文件：0。</p></body></html>';
  }
  async function importBaseline(files) {
    var file = files && files[0]; if (!file) return;
    try {
      state.baseline = root.DecisionStore.importProject(await readFile(file));
      state.packages = []; state.result = null; state.resolutions = {}; state.finalized = null;
      render(root.DecisionStore.getCurrent());
    } catch (error) { alert(error.message); }
  }
  async function importPackages(files) {
    for (var i = 0; i < files.length; i += 1) {
      try {
        var pkg = root.DecisionStore.importChangePackage(await readFile(files[i]));
        state.packages.push({ fileName: files[i].name, pkg: pkg });
      } catch (error) { alert(files[i].name + '：' + error.message); }
    }
    state.result = null; state.resolutions = {}; state.finalized = null; refreshSummary();
  }
  function pickFiles(accept, multiple, callback) {
    var input = document.createElement('input'); input.type = 'file'; input.accept = accept; input.multiple = !!multiple;
    input.addEventListener('change', function () { callback(Array.from(input.files || [])); }); input.click();
  }
  function handleClick(event) {
    var button = event.target.closest('[data-merge-action]'); if (!button) return;
    var action = button.getAttribute('data-merge-action'); event.preventDefault();
    if (root.DecisionStore.getProfile().role !== 'chiefEditor') { alert('只有主编角色可以执行离线修改包合并。请先在编辑器中设置本机角色。'); return; }
    if (action === 'import-baseline') pickFiles('.json,application/json', false, importBaseline);
    else if (action === 'import-packages') pickFiles('.dnchange,.json,application/json', true, importPackages);
    else if (action === 'clear-packages') { state.packages = []; state.result = null; state.resolutions = {}; state.finalized = null; refreshSummary(); document.getElementById('merge-results').innerHTML = ''; }
    else if (action === 'remove-package') { state.packages.splice(Number(button.getAttribute('data-index')), 1); state.result = null; refreshSummary(); document.getElementById('merge-results').innerHTML = ''; }
    else if (action === 'run-merge') runMerge();
    else if (action === 'apply-resolutions') { collectResolutions(); runMerge(); }
    else if (action === 'export-merged') {
      try { var project = finalizedProject(); download(root.DecisionStore.exportProject(project), safeFilename(project.meta.title) + '_' + project.meta.projectVersion + '_基准版.json'); } catch (error) { alert(error.message); }
    }
    else if (action === 'set-local-baseline') {
      try { var local = root.DecisionStore.setBaseline(finalizedProject()); root.DecisionApp.renderPage(local); root.location.hash = ''; } catch (error) { alert(error.message); }
    }
    else if (action === 'export-report') {
      try { var reportProject = finalizedProject(); download(buildReportHtml(reportProject), safeFilename(reportProject.meta.title) + '_' + reportProject.meta.previousVersion + '到' + reportProject.meta.projectVersion + '_合并报告.html', 'text/html;charset=utf-8'); } catch (error) { alert(error.message); }
    }
  }
  if (typeof document !== 'undefined') document.addEventListener('click', handleClick);
  return { render: render, runMerge: runMerge };
});
