// The duel engine: steam, hands, block, telegraphed intents, and the
// five-carriage run. Pure state transitions — rendering lives elsewhere,
// and every action returns events the table animates.
import { STARTER_DECK_IDS } from './cards.js';
import { CARRIAGES, chooseIntent } from './opponents.js';
import { buildDeck, drawCards, discardHand, makeRng } from './deck.js';
import { freshComboTracker, registerPlay, resetComboForTurn } from './combos.js';

export const PLAYER_MAX_HP = 60;
export const HAND_SIZE = 5;

export function newRun(seed) {
  const rng = makeRng(seed);
  return {
    rng,
    seed,
    carriageIndex: 0,
    deckIds: [...STARTER_DECK_IDS],
    player: { hp: PLAYER_MAX_HP, maxHp: PLAYER_MAX_HP, block: 0 },
    miles: 0,
    cardsPlayed: 0,
    carriagesWon: 0,
    combo: freshComboTracker(),
    phase: 'title',
  };
}

export function startCarriage(run) {
  const carriage = CARRIAGES[run.carriageIndex];
  run.rival = {
    hp: carriage.hp, maxHp: carriage.hp, block: 0, turns: 0,
    charging: 0, chargeLine: '', hurtFlash: false,
  };
  run.drawPile = buildDeck(run.deckIds, run.rng);
  run.discardPile = [];
  run.hand = [];
  run.turn = 0;
  run.phase = 'battle';
  return beginPlayerTurn(run);
}

export function steamForTurn(turn) {
  return Math.min(3 + Math.floor(turn / 2), 6);
}

export function beginPlayerTurn(run) {
  run.turn += 1;
  run.player.block = 0;
  run.steam = steamForTurn(run.turn - 1);
  run.maxSteam = run.steam;
  resetComboForTurn(run.combo);
  const drawn = drawCards(run, HAND_SIZE);
  const carriage = CARRIAGES[run.carriageIndex];
  run.intent = chooseIntent(carriage, run.rival, run.rng);
  return [{ type: 'draw', count: drawn.length }, { type: 'intent', intent: run.intent }];
}

function damageRival(run, amount, events) {
  const absorbed = Math.min(run.rival.block, amount);
  run.rival.block -= absorbed;
  const through = amount - absorbed;
  run.rival.hp = Math.max(0, run.rival.hp - through);
  run.rival.hurtFlash = through > 0;
  run.miles += through;
  events.push({ type: 'rivalDamage', amount: through, absorbed });
  if (run.rival.hp <= 0) events.push({ type: 'rivalDown' });
  return through;
}

function damagePlayer(run, amount, events) {
  const absorbed = Math.min(run.player.block, amount);
  run.player.block -= absorbed;
  const through = amount - absorbed;
  run.player.hp = Math.max(0, run.player.hp - through);
  events.push({ type: 'playerDamage', amount: through, absorbed });
  if (run.player.hp <= 0) events.push({ type: 'playerDown' });
  return through;
}

export function canPlay(run, card) {
  return run.phase === 'battle' && !run.busy && card.cost <= run.steam;
}

export function playCard(run, uid) {
  const index = run.hand.findIndex((card) => card.uid === uid);
  if (index === -1) return [];
  const card = run.hand[index];
  if (!canPlay(run, card)) return [];
  run.hand.splice(index, 1);
  run.steam -= card.cost;
  run.cardsPlayed += 1;

  const combo = registerPlay(run.combo, card);
  const bonus = combo.streakBonus;
  const events = [{ type: 'played', card, banner: combo.banner, streak: run.combo.streak }];

  if (card.dmg) damageRival(run, card.dmg + bonus, events);
  if (card.block) {
    run.player.block += card.block + bonus;
    events.push({ type: 'playerBlock', amount: card.block + bonus });
  }
  if (card.heal) {
    const healed = Math.min(card.heal + bonus, run.player.maxHp - run.player.hp);
    run.player.hp += healed;
    events.push({ type: 'playerHeal', amount: healed });
  }
  if (card.steam) {
    run.steam += card.steam;
    events.push({ type: 'steam', amount: card.steam });
  }
  if (card.draw) {
    const drawn = drawCards(run, card.draw);
    events.push({ type: 'draw', count: drawn.length });
  }
  if (combo.runIgnited) {
    run.steam += 1;
    const drawn = drawCards(run, 1);
    events.push({ type: 'steam', amount: 1 }, { type: 'draw', count: drawn.length });
  }
  run.discardPile.push(card);
  if (run.rival.hp <= 0) run.phase = 'carriageWon';
  return events;
}

// The rival acts on the intent it telegraphed, then the next turn begins.
export function endPlayerTurn(run) {
  if (run.phase !== 'battle') return [];
  const events = [];
  discardHand(run);
  const intent = run.intent;
  run.rival.turns += 1;
  run.rival.block = 0;
  events.push({ type: 'rivalActs', intent });

  if (intent.kind === 'charge') {
    run.rival.charging = intent.amount;
    run.rival.chargeLine = intent.line.replace('…', ' — now!');
  } else if (intent.kind === 'attack') {
    if (intent.unleashed) run.rival.charging = 0;
    const hits = intent.hits ?? 1;
    for (let i = 0; i < hits && run.player.hp > 0; i += 1) {
      damagePlayer(run, intent.amount, events);
    }
  } else if (intent.kind === 'guard') {
    run.rival.block += intent.amount;
    events.push({ type: 'rivalBlock', amount: intent.amount });
  } else if (intent.kind === 'mend') {
    const healed = Math.min(intent.amount, run.rival.maxHp - run.rival.hp);
    run.rival.hp += healed;
    events.push({ type: 'rivalHeal', amount: healed });
  }

  if (run.player.hp <= 0) {
    run.phase = 'lost';
    return events;
  }
  events.push(...beginPlayerTurn(run));
  return events;
}

export function claimCarriage(run) {
  run.carriagesWon += 1;
  run.miles += 40 + run.carriageIndex * 15;
  run.carriageIndex += 1;
  if (run.carriageIndex >= CARRIAGES.length) {
    run.phase = 'won';
    return 'won';
  }
  run.phase = 'draft';
  return 'draft';
}

export function restAtPlatform(run) {
  const healed = Math.min(14, run.player.maxHp - run.player.hp);
  run.player.hp += healed;
  return healed;
}
