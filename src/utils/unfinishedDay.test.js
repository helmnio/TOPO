import test from 'node:test';
import assert from 'node:assert/strict';

import { getUnfinishedDayLoss } from './unfinishedDay.js';
import { getDefaultStats, updateStatsAfterGame } from './statsStorage.js';

const today = '2026-12-19';
const started = {
  gameMode: 'daily',
  dateKey: '2026-12-18',
  startedAt: 1,
  elapsedSeconds: 90,
  isSolved: false,
  revealedHintLandmarkIds: ['a'],
};

test('a started but unsolved past day is a loss that resets the streak', () => {
  const winning = updateStatsAfterGame(getDefaultStats(), {
    isWin: true,
    dateKey: '2026-12-17',
    timeSeconds: 60,
  });
  const loss = getUnfinishedDayLoss(started, winning, today);

  assert.deepEqual(loss, { isWin: false, dateKey: '2026-12-18', hintsUsed: 1 });

  const after = updateStatsAfterGame(winning, loss);
  assert.equal(after.played, 2);
  assert.equal(after.wins, 1);
  assert.equal(after.currentStreak, 0);
  assert.equal(after.maxStreak, 1);

  // Counted once only.
  assert.equal(getUnfinishedDayLoss(started, after, today), null);
});

test('no loss for today, a solved day, an unopened day or a test puzzle', () => {
  const stats = getDefaultStats();

  assert.equal(getUnfinishedDayLoss({ ...started, dateKey: today }, stats, today), null);
  assert.equal(getUnfinishedDayLoss({ ...started, isSolved: true }, stats, today), null);
  assert.equal(
    getUnfinishedDayLoss({ ...started, startedAt: null, elapsedSeconds: 0 }, stats, today),
    null
  );
  assert.equal(getUnfinishedDayLoss({ ...started, gameMode: 'random' }, stats, today), null);
  assert.equal(getUnfinishedDayLoss(null, stats, today), null);
});
