export function formatShareDate(date = new Date()) {
  return date.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

export function getWinShareText({
  date = new Date(),
  time,
  streak,
  averageTime,
}) {
  return `TOPO Daily ${formatShareDate(date)}
🟩🟩
🟩🟩

Mapped in ${time}
Streak: ${streak}
Avg: ${averageTime}`;
}

export function getFailShareText({
  date = new Date(),
  streakLost,
  averageTime,
}) {
  return `TOPO Daily ${formatShareDate(date)}
🟥🟥
🟥🟥

Not solved
Streak lost: ${streakLost}
Avg: ${averageTime}`;
}

export function getStatsShareText({
  mapsBuilt,
  bestStreak,
  averageTime,
}) {
  return `TOPO Daily Stats
🟦🟩
🟩🟫

Maps built: ${mapsBuilt}
Best streak: ${bestStreak}
Avg: ${averageTime}`;
}

export async function copyShareText(text) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return true;
  }

  const textarea = document.createElement('textarea');

  textarea.value = text;
  textarea.setAttribute('readonly', '');

  textarea.style.position = 'fixed';
  textarea.style.top = '-9999px';
  textarea.style.left = '-9999px';

  document.body.appendChild(textarea);

  textarea.focus();
  textarea.select();

  const successful = document.execCommand('copy');

  document.body.removeChild(textarea);

  return successful;
}