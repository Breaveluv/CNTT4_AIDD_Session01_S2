const test = require('node:test');
const assert = require('node:assert');
const { tasks, markDone } = require('../src/tasks');
const { countDone } = require('../src/filters');

test('đếm việc đã xong: T1-T3 có 1 việc xong, mảng rỗng là 0, không đổi danh sách gốc', () => {
  const before = JSON.stringify(tasks);
  assert.strictEqual(countDone(tasks), 1);
  assert.strictEqual(countDone([]), 0);
  assert.strictEqual(countDone(markDone(tasks, 'T2')), 2);
  assert.strictEqual(JSON.stringify(tasks), before);
});
