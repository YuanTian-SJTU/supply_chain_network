#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');
const store = require('../assets/store.js');

function usage() {
  console.error('Usage: node scripts/migrate-node-schema.js <input.json> <output> [--window-var DecisionData]');
  process.exitCode = 1;
}

const args = process.argv.slice(2);
if (args.length < 2) {
  usage();
  return;
}

const inputPath = path.resolve(args[0]);
const outputPath = path.resolve(args[1]);
const windowVarIndex = args.indexOf('--window-var');
const windowVar = windowVarIndex === -1 ? '' : String(args[windowVarIndex + 1] || '').trim();

if (windowVarIndex !== -1 && !/^[A-Za-z_$][A-Za-z0-9_$]*$/.test(windowVar)) {
  throw new Error('--window-var must be a valid JavaScript identifier.');
}

const source = JSON.parse(fs.readFileSync(inputPath, 'utf8'));
const migrated = store.normalizeProject(source);
store.validateProject(migrated);
const json = JSON.stringify(migrated, null, 2);
const output = windowVar ? `window.${windowVar} = ${json};\n` : `${json}\n`;

fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, output, 'utf8');
console.log(`Migrated ${migrated.nodes.length} nodes to schema ${migrated.schemaVersion}: ${outputPath}`);
