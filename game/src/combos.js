// Combo systems: chaining one suit builds a streak that fattens every
// number on the card, and playing values in a rising run vents steam
// and draws. Both reward planning the order of a hand, not just its cost.
import { SUITS } from './cards.js';

export function freshComboTracker() {
  return { lastSuit: null, streak: 0, lastValue: null, runLength: 0, bestStreak: 0 };
}

// Returns the bonus this play earns: extra damage/block/heal from the
// suit streak, plus a banner line when something ignites.
export function registerPlay(tracker, card) {
  tracker.streak = tracker.lastSuit === card.suit ? tracker.streak + 1 : 1;
  tracker.lastSuit = card.suit;
  tracker.bestStreak = Math.max(tracker.bestStreak, tracker.streak);

  tracker.runLength = tracker.lastValue !== null && card.value === tracker.lastValue + 1
    ? tracker.runLength + 1
    : 1;
  tracker.lastValue = card.value;

  const streakBonus = tracker.streak >= 3 ? 4 : tracker.streak === 2 ? 2 : 0;
  const runIgnited = tracker.runLength >= 3;
  let banner = null;
  if (runIgnited) {
    banner = `RISING RUN ×${tracker.runLength} — +1 STEAM, DRAW 1`;
    tracker.runLength = 0;
    tracker.lastValue = null;
  } else if (tracker.streak >= 2) {
    banner = `${SUITS[card.suit].name.toUpperCase()} STREAK ×${tracker.streak} — +${streakBonus} POWER`;
  }
  return { streakBonus, runIgnited, banner };
}

export function resetComboForTurn(tracker) {
  tracker.lastSuit = null;
  tracker.streak = 0;
  tracker.lastValue = null;
  tracker.runLength = 0;
}
