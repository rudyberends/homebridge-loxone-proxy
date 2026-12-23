const assert = require('node:assert/strict');
const { test } = require('node:test');
const { jalousieBindings } = require('loxone-homekit/dist/binding/tables/coveringBindings');

const { schema, layout } = require('../config.schema.json');
const { tiltableBlinds } = require('../homebridge-ui/blinds');

const jalousie = (uuid, name, roomName, animation) =>
  ({ uuid, name, roomName, type: 'Jalousie', control: { details: { animation } } });

test('the config UI lists the blinds that get a tilt, by room and name', () => {
  const items = [
    jalousie('u-3', 'Screen zuid', 'Woonkamer', 0),
    jalousie('u-2', 'Screen noord', 'Woonkamer', 0),
    jalousie('u-1', 'Jaloezie', 'Keuken', 0),
    jalousie('u-4', 'Los', undefined, 0),
    jalousie('u-5', 'Rolluik', 'Keuken', 1),
    jalousie('u-6', 'Zonnescherm', 'Tuin', 6),
    { uuid: 'u-7', name: 'Lamp', roomName: 'Keuken', type: 'Switch', control: { details: {} } },
  ];
  assert.deepEqual(tiltableBlinds(items), [
    { uuid: 'u-4', name: 'Los', room: '' },
    { uuid: 'u-1', name: 'Jaloezie', room: 'Keuken' },
    { uuid: 'u-2', name: 'Screen noord', room: 'Woonkamer' },
    { uuid: 'u-3', name: 'Screen zuid', room: 'Woonkamer' },
  ]);
});

test('that list and loxone-homekit agree on which animations have a tilt', () => {
  for (const animation of [0, 1, 2, 3, 4, 5, 6, undefined]) {
    const listed = tiltableBlinds([jalousie('u', 'x', 'y', animation)]).length === 1;
    const tilts = jalousieBindings(animation).some((row) => row.char === 'TargetHorizontalTiltAngle');
    assert.equal(listed, tilts, `animation ${animation}`);
  }
});

test('the per-control settings are optional and not a form field', () => {
  assert.equal(schema.properties.controls.type, 'object');
  assert.ok(!schema.properties.controls.required);
  assert.ok(!layout.flatMap((section) => section.items || []).some((name) => name.startsWith('controls')));
});
