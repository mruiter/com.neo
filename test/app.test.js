'use strict';

const test = require('node:test');
const assert = require('node:assert');
const appJson = require('../app.json');
const { reportParser } = require('../lib/luminance');

test('uses Homey SDK v3', () => {
  assert.strictEqual(appJson.sdk, 3);
});

test('luminance is read unsigned (no negative lux)', () => {
  const report = (value) => ({ 'Sensor Type': 'Luminance (version 1)', 'Sensor Value': Buffer.from(value), Level: { Size: 2, Precision: 0 } });
  assert.strictEqual(reportParser(report([0x80, 0x00])), 32768);
  assert.strictEqual(reportParser(report([2, 215])), 727);
  assert.strictEqual(reportParser({ 'Sensor Type': 'Temperature (version 1)' }), null);
});
