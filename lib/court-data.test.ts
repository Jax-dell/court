import test from 'node:test';
import assert from 'node:assert/strict';
import {
  TENNIS_PROGRAMS,
  INITIAL_COURT_SLOTS,
  filterPrograms,
  filterCourtSlots,
  getAvailableSlotCount,
  calculateScrollVideoTime,
  validateBookingRequest,
  validateClubEmail,
} from './court-data';
import {applyCheckerboardKey, isNeutralBackgroundPixel} from './video-keyer';

test('filterPrograms returns all 3 programs when category is all, and filters specific categories', () => {
  assert.equal(filterPrograms(TENNIS_PROGRAMS, 'all').length, 3);
  const proOnly = filterPrograms(TENNIS_PROGRAMS, 'pro');
  assert.equal(proOnly.length, 1);
  assert.equal(proOnly[0].id, 'pro-matchplay-telemetry');
});

test('filterCourtSlots filters accurately by court surface and time period', () => {
  const clayAll = filterCourtSlots(INITIAL_COURT_SLOTS, 'clay', 'all');
  assert.equal(clayAll.length, 4);

  const hardEvening = filterCourtSlots(INITIAL_COURT_SLOTS, 'hard', 'evening');
  assert.equal(hardEvening.length, 2);
  assert.equal(hardEvening[0].surfaceId, 'hard');
});

test('getAvailableSlotCount counts open slots across all or specific surfaces', () => {
  const totalOpen = getAvailableSlotCount(INITIAL_COURT_SLOTS);
  assert.equal(totalOpen, 9);
  assert.equal(getAvailableSlotCount(INITIAL_COURT_SLOTS, 'glass'), 3);
});

test('calculateScrollVideoTime clamps scrollProgress between 0 and 1 and maps to duration', () => {
  assert.equal(calculateScrollVideoTime(0, 4.5), 0);
  assert.equal(calculateScrollVideoTime(0.5, 4.0), 2.0);
  assert.equal(calculateScrollVideoTime(1.25, 3.2), 3.2);
  assert.equal(calculateScrollVideoTime(-0.5, 3.2), 0);
  assert.equal(calculateScrollVideoTime(0.5, Number.NaN), 0);
});

test('validateBookingRequest and validateClubEmail reject invalid inputs and accept valid ones', () => {
  const badName = validateBookingRequest({
    fullName: 'A',
    email: 'athlete@courtaction.com',
    surfaceId: 'clay',
  });
  assert.equal(badName.valid, false);

  const validRes = validateBookingRequest({
    fullName: 'Carlos Alcaraz',
    email: 'carlos@courtaction.com',
    surfaceId: 'clay',
  });
  assert.equal(validRes.valid, true);
  assert.equal(validRes.confirmationCode, 'CA-CLA-CAR-2026');

  assert.equal(validateClubEmail('bad-email').valid, false);
  assert.equal(validateClubEmail('member@courtaction.club').valid, true);
});

test('applyCheckerboardKey removes neutral background pixels while keeping yellow tennis ball and navy outfit opaque', () => {
  assert.equal(isNeutralBackgroundPixel(252, 252, 252), true);
  assert.equal(isNeutralBackgroundPixel(204, 204, 204), true);
  assert.equal(isNeutralBackgroundPixel(215, 228, 58), false);

  const buffer = new Uint8ClampedArray(4 * 4 * 4);
  buffer[0] = 250;
  buffer[1] = 250;
  buffer[2] = 250;
  buffer[3] = 255;

  buffer[4] = 215;
  buffer[5] = 228;
  buffer[6] = 58;
  buffer[7] = 255;

  applyCheckerboardKey(buffer, 4, 4);
  assert.equal(buffer[3], 0);
  assert.equal(buffer[7], 255);
});
