import assert from 'node:assert/strict';
import test from 'node:test';
import { RACES_2026, getSeasonStats } from '../lib/race-data';
import { daysToTokyo, tokyoCountdownLabel } from '../lib/tokyo-campaign';

test('the season includes eight events but only seven finishes', () => {
  assert.equal(RACES_2026.length, 8);
  assert.equal(RACES_2026.find(race => race.cityCode === 'SDG')?.result, 'DNS');
  assert.deepEqual(getSeasonStats(), { finishes: 7, states: 4, podiums: 5 });
});

test('Tokyo counts down across the year and retires after local race day', () => {
  assert.equal(daysToTokyo(new Date(2026, 11, 15)), 82);
  assert.equal(daysToTokyo(new Date(2027, 2, 6, 23, 59)), 1);
  assert.equal(daysToTokyo(new Date(2027, 2, 7, 12)), 0);
  assert.equal(daysToTokyo(new Date(2027, 2, 8)), null);
  assert.equal(tokyoCountdownLabel(1), '1 day to the start line');
  assert.equal(tokyoCountdownLabel(0), 'Race day');
  assert.equal(tokyoCountdownLabel(null).trim(), '');
});
