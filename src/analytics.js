'use strict';

function titleCase(value) {
  return String(value || '').trim().toLowerCase().replace(/\b\w/g, c => c.toUpperCase());
}

function cleanSales(rows) {
  const seen = new Set();
  const clean = [];
  const rejected = [];
  for (const row of rows) {
    const id = String(row.id || '').trim();
    const product = String(row.product || '').trim();
    const city = titleCase(row.city);
    const date = String(row.date || '').trim();
    const quantity = Number(row.quantity);
    const amount = Number(row.amount);
    const validDate = /^\d{4}-\d{2}-\d{2}$/.test(date) && !Number.isNaN(Date.parse(date + 'T00:00:00Z'));
    if (!id || seen.has(id) || !product || !city || !validDate || !Number.isInteger(quantity) || quantity <= 0 || !Number.isFinite(amount) || amount <= 0) {
      rejected.push(row);
      continue;
    }
    seen.add(id);
    clean.push({ id, date, month: date.slice(0, 7), product, city, quantity, amount });
  }
  return { clean, rejected };
}

function aggregate(rows, key) {
  const map = new Map();
  for (const row of rows) {
    const name = row[key];
    const current = map.get(name) || { name, orders: 0, quantity: 0, revenue: 0 };
    current.orders += 1;
    current.quantity += row.quantity;
    current.revenue += row.amount;
    map.set(name, current);
  }
  return [...map.values()].sort((a, b) => b.revenue - a.revenue || a.name.localeCompare(b.name));
}

function summarize(rows) {
  const { clean, rejected } = cleanSales(rows);
  const revenue = clean.reduce((sum, r) => sum + r.amount, 0);
  const quantity = clean.reduce((sum, r) => sum + r.quantity, 0);
  const byProduct = aggregate(clean, 'product');
  const byCity = aggregate(clean, 'city');
  const byMonth = aggregate(clean, 'month').sort((a, b) => a.name.localeCompare(b.name));
  return {
    inputRows: rows.length,
    cleanRows: clean.length,
    rejectedRows: rejected.length,
    revenue,
    orders: clean.length,
    quantity,
    averageOrderValue: clean.length ? revenue / clean.length : 0,
    topProduct: byProduct[0] || null,
    topCity: byCity[0] || null,
    byProduct,
    byCity,
    byMonth,
    clean
  };
}

module.exports = { cleanSales, aggregate, summarize, titleCase };
