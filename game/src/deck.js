// Deck handling: a seeded shuffle so a run can be replayed, draw and
// discard piles, and the between-carriage reward draft.
import { makeCardInstance, REWARD_POOL_IDS } from './cards.js';

export function makeRng(seed) {
  let state = (seed >>> 0) || 1;
  return function nextRandom() {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

export function shufflePile(pile, rng) {
  for (let i = pile.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [pile[i], pile[j]] = [pile[j], pile[i]];
  }
  return pile;
}

export function buildDeck(cardIds, rng) {
  return shufflePile(cardIds.map((id) => makeCardInstance(id)), rng);
}

export function drawCards(state, count) {
  const drawn = [];
  for (let i = 0; i < count; i += 1) {
    if (state.drawPile.length === 0) {
      if (state.discardPile.length === 0) break;
      state.drawPile = shufflePile(state.discardPile.splice(0), state.rng);
    }
    const card = state.drawPile.pop();
    state.hand.push(card);
    drawn.push(card);
  }
  return drawn;
}

export function discardHand(state) {
  state.discardPile.push(...state.hand.splice(0));
}

// Three distinct reward cards to choose from after winning a carriage.
export function draftRewardChoices(state, count = 3) {
  const pool = shufflePile([...REWARD_POOL_IDS], state.rng);
  return pool.slice(0, count).map((id) => makeCardInstance(id));
}
