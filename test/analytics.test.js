'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const rows = require('../data/sales.json');
const { cleanSales, summarize } = require('../src/analytics');

test('cleaning rejects duplicate, invalid date, blank product, zero sale', () => {
  const { clean, rejected } = cleanSales(rows);
  assert.equal(rows.length, 23);
  assert.equal(clean.length, 19);
  assert.equal(rejected.length, 4);
});

test('cleaning normalizes product and city whitespace/case', () => {
  const { clean } = cleanSales(rows);
  const row = clean.find(r => r.id === 'S020');
  assert.equal(row.product, 'AI Video Reel');
  assert.equal(row.city, 'Jakarta');
});

test('KPI totals are exact', () => {
  const s = summarize(rows);
  assert.equal(s.revenue, 2224);
  assert.equal(s.orders, 19);
  assert.equal(s.quantity, 26);
  assert.ok(Math.abs(s.averageOrderValue - 117.05263157894737) < 1e-9);
});

test('aggregation by product, city, and month reconciles to revenue', () => {
  const s = summarize(rows);
  for (const group of [s.byProduct, s.byCity, s.byMonth]) {
    assert.equal(group.reduce((sum, x) => sum + x.revenue, 0), 2224);
    assert.equal(group.reduce((sum, x) => sum + x.orders, 0), 19);
  }
  assert.deepEqual(s.byMonth.map(x => [x.name, x.revenue]), [['2026-10', 474], ['2026-11', 750], ['2026-12', 1000]]);
});

test('top product and city are correct', () => {
  const s = summarize(rows);
  assert.equal(s.topProduct.name, 'WhatsApp Automation');
  assert.equal(s.topProduct.revenue, 745);
  assert.equal(s.topCity.name, 'Jakarta');
  assert.equal(s.topCity.revenue, 999);
});

test('dashboard is static with no external requests and fictional disclosure', () => {
  const html = fs.readFileSync(path.join(__dirname, '..', 'public', 'index.html'), 'utf8');
  assert.doesNotMatch(html, /https?:\/\//);
  assert.doesNotMatch(html, /<script[^>]+src=/i);
  assert.doesNotMatch(html, /<link[^>]+href=/i);
  assert.match(html, /fiktif/i);
  assert.match(html, /US\$2,224/);
});
