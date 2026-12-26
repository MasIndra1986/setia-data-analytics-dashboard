'use strict';
const rows = require('./data/sales.json');
const { summarize } = require('./src/analytics');
const s = summarize(rows);
console.log(JSON.stringify({
  fictionalData: true,
  inputRows: s.inputRows,
  cleanRows: s.cleanRows,
  rejectedRows: s.rejectedRows,
  revenue: s.revenue,
  orders: s.orders,
  quantity: s.quantity,
  averageOrderValue: Number(s.averageOrderValue.toFixed(2)),
  topProduct: s.topProduct,
  topCity: s.topCity,
  byMonth: s.byMonth
}, null, 2));
