import { loadPlaySession } from './playStorage.js';
import { loadStats, saveStats, updateStatsAfterGame } from './statsStorage.js';

// A daily puzzle that was opened (its timer started) but not solved before its
// day ended counts as a loss and resets the streak. A day that was never
// opened is not a loss: the streak simply lapses, which getComputedStats
// already shows.
export function getUnfinishedDayLoss(session, stats, todayKey) {
  if (!session || session.gameMode !== 'daily' || !session.dateKey) return null;
  if (session.dateKey >= todayKey) return null;
  if (session.isSolved || session.isSubmitted || session.hasSavedResult) {
    return null;
  }

  const wasStarted =
    Boolean(session.startedAt) || (session.elapsedSeconds || 0) > 0;

  if (!wasStarted) return null;

  // Already counted, or a later day has been recorded since.
  if (stats.lastPlayedDate && stats.lastPlayedDate >= session.dateKey) {
    return null;
  }

  return {
    isWin: false,
    dateKey: session.dateKey,
    hintsUsed: Array.isArray(session.revealedHintLandmarkIds)
      ? session.revealedHintLandmarkIds.length
      : 0,
  };
}

export function recordUnfinishedDay(todayKey) {
  const stats = loadStats();
  const loss = getUnfinishedDayLoss(loadPlaySession('daily'), stats, todayKey);

  if (!loss) return false;

  saveStats(updateStatsAfterGame(stats, loss));
  return true;
}
