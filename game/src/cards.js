// Card catalogue for the Ember Pass Night Express.
// Four suits, told apart by colour AND shape: Ember triangle, Tide disc,
// Pine diamond, Brass square. Every card carries one big readable value.

export const SUITS = {
  ember: { name: 'Ember', shape: 'triangle', color: '#e8543f', dark: '#8f2318' },
  tide: { name: 'Tide', shape: 'disc', color: '#2e7fd9', dark: '#174a86' },
  pine: { name: 'Pine', shape: 'diamond', color: '#2fae62', dark: '#14663a' },
  brass: { name: 'Brass', shape: 'square', color: '#d9a62e', dark: '#8a5f10' },
};

// kind drives the little scene drawn on the card; numbers drive the duel.
export const CARD_DEFS = [
  // --- starter deck ---
  { id: 'coal-shovel', name: 'Coal Shovel', suit: 'ember', cost: 1, value: 6, kind: 'attack', dmg: 6, text: 'DEAL 6' },
  { id: 'furnace-door', name: 'Furnace Door', suit: 'ember', cost: 2, value: 9, kind: 'attack', dmg: 9, text: 'DEAL 9' },
  { id: 'spark-shower', name: 'Spark Shower', suit: 'ember', cost: 1, value: 4, kind: 'attack', dmg: 4, draw: 1, text: 'DEAL 4 · DRAW 1' },
  { id: 'signal-flare', name: 'Signal Flare', suit: 'ember', cost: 0, value: 3, kind: 'attack', dmg: 3, text: 'DEAL 3' },
  { id: 'boiler-plate', name: 'Boiler Plate', suit: 'pine', cost: 1, value: 7, kind: 'guard', block: 7, text: 'BLOCK 7' },
  { id: 'snow-blind', name: 'Snow Blind', suit: 'pine', cost: 1, value: 5, kind: 'guard', block: 5, draw: 1, text: 'BLOCK 5 · DRAW 1' },
  { id: 'hot-tea', name: 'Hot Tea Flask', suit: 'pine', cost: 1, value: 5, kind: 'heal', heal: 5, block: 3, text: 'HEAL 5 · BLOCK 3' },
  { id: 'river-ice', name: 'River Ice', suit: 'tide', cost: 1, value: 5, kind: 'attack', dmg: 5, block: 4, text: 'DEAL 5 · BLOCK 4' },
  { id: 'meltwater', name: 'Meltwater Rush', suit: 'tide', cost: 0, value: 2, kind: 'draw', draw: 2, text: 'DRAW 2' },
  { id: 'deep-current', name: 'Deep Current', suit: 'tide', cost: 2, value: 8, kind: 'attack', dmg: 8, draw: 1, text: 'DEAL 8 · DRAW 1' },
  { id: 'ticket-punch', name: 'Ticket Punch', suit: 'brass', cost: 1, value: 5, kind: 'attack', dmg: 5, steam: 1, text: 'DEAL 5 · +1 STEAM' },
  { id: 'brass-key', name: 'Brass Key', suit: 'brass', cost: 0, value: 1, kind: 'steam', steam: 2, text: '+2 STEAM' },
  { id: 'luggage-slam', name: 'Luggage Slam', suit: 'brass', cost: 2, value: 10, kind: 'attack', dmg: 10, text: 'DEAL 10' },
  { id: 'lantern-swing', name: 'Lantern Swing', suit: 'brass', cost: 1, value: 6, kind: 'attack', dmg: 6, block: 2, text: 'DEAL 6 · BLOCK 2' },
  // --- reward pool, drafted between carriages ---
  { id: 'white-hot', name: 'White-Hot Rivet', suit: 'ember', cost: 2, value: 13, kind: 'attack', dmg: 13, text: 'DEAL 13' },
  { id: 'backdraft', name: 'Backdraft', suit: 'ember', cost: 3, value: 16, kind: 'attack', dmg: 16, text: 'DEAL 16' },
  { id: 'ember-rain', name: 'Ember Rain', suit: 'ember', cost: 2, value: 7, kind: 'attack', dmg: 7, draw: 2, text: 'DEAL 7 · DRAW 2' },
  { id: 'glacier-wall', name: 'Glacier Wall', suit: 'tide', cost: 2, value: 14, kind: 'guard', block: 14, text: 'BLOCK 14' },
  { id: 'undertow', name: 'Undertow', suit: 'tide', cost: 2, value: 9, kind: 'attack', dmg: 9, steam: 1, text: 'DEAL 9 · +1 STEAM' },
  { id: 'spring-thaw', name: 'Spring Thaw', suit: 'tide', cost: 1, value: 8, kind: 'heal', heal: 8, draw: 1, text: 'HEAL 8 · DRAW 1' },
  { id: 'pine-resin', name: 'Pine Resin Coat', suit: 'pine', cost: 2, value: 11, kind: 'guard', block: 11, heal: 3, text: 'BLOCK 11 · HEAL 3' },
  { id: 'avalanche', name: 'Avalanche', suit: 'pine', cost: 3, value: 15, kind: 'attack', dmg: 15, block: 5, text: 'DEAL 15 · BLOCK 5' },
  { id: 'night-herb', name: 'Night Herb Soup', suit: 'pine', cost: 1, value: 9, kind: 'heal', heal: 9, text: 'HEAL 9' },
  { id: 'golden-spike', name: 'Golden Spike', suit: 'brass', cost: 3, value: 18, kind: 'attack', dmg: 18, text: 'DEAL 18' },
  { id: 'express-mail', name: 'Express Mailbag', suit: 'brass', cost: 1, value: 7, kind: 'attack', dmg: 7, draw: 1, steam: 1, text: 'DEAL 7 · DRAW 1 · +1 STEAM' },
  { id: 'conductor-whistle', name: 'Conductor Whistle', suit: 'brass', cost: 1, value: 4, kind: 'steam', steam: 2, draw: 1, text: '+2 STEAM · DRAW 1' },
];

export const STARTER_DECK_IDS = [
  'coal-shovel', 'coal-shovel', 'furnace-door', 'spark-shower', 'signal-flare',
  'boiler-plate', 'boiler-plate', 'snow-blind', 'hot-tea',
  'river-ice', 'meltwater', 'deep-current',
  'ticket-punch', 'brass-key', 'luggage-slam', 'lantern-swing',
];

export const REWARD_POOL_IDS = CARD_DEFS
  .map((def) => def.id)
  .filter((id) => !STARTER_DECK_IDS.includes(id));

export function cardDef(id) {
  const def = CARD_DEFS.find((entry) => entry.id === id);
  if (!def) throw new Error(`unknown card ${id}`);
  return def;
}

let instanceCounter = 0;
export function makeCardInstance(id) {
  instanceCounter += 1;
  return { ...cardDef(id), uid: `${id}#${instanceCounter}` };
}
