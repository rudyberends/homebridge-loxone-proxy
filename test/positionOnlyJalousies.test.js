const assert = require('node:assert/strict');
const { test } = require('node:test');
const { schema, layout } = require('../config.schema.json');

test('the position-only override is optional and appears once in the settings layout', () => {
  const advanced = schema.properties.Advanced;
  const field = advanced.properties.PositionOnlyJalousies;
  assert.equal(field.type, 'string');
  assert.ok(!field.default);
  assert.ok(!advanced.required?.includes('PositionOnlyJalousies'));
  const keys = layout.flatMap((section) => section.items || []);
  assert.equal(keys.filter((name) => name === 'Advanced.PositionOnlyJalousies').length, 1);
});
