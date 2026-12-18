// The five carriages of the Ember Pass Night Express and the rivals who
// hold them. Every rival telegraphs an intent the player can read and
// counter: attack, charge a heavy blow, guard, or mend.

export const CARRIAGES = [
  {
    stop: 'BAGGAGE', name: 'Brakeman Boro', title: 'Car 1 · Baggage — he checks every ticket twice',
    hp: 44, handSize: 4, palette: { coat: '#5a3d22', trim: '#c9a24d', skin: '#e8b58a', hat: '#3a2a16' },
    moves: [
      { kind: 'attack', amount: 6, label: 'ATTACK 6', line: 'Boro swings his brake lever!' },
      { kind: 'attack', amount: 7, label: 'ATTACK 7', line: 'Boro heaves a mail sack at you!' },
      { kind: 'guard', amount: 7, label: 'GUARD +7', line: 'Boro hides behind the luggage.' },
    ],
  },
  {
    stop: 'SLEEPER', name: 'Ticket Witch Vera', title: 'Car 2 · Sleeper — she punches holes in dreams',
    hp: 58, handSize: 5, palette: { coat: '#3d2a6b', trim: '#b79cff', skin: '#f0c9a8', hat: '#241847' },
    moves: [
      { kind: 'attack', amount: 8, label: 'ATTACK 8', line: 'Vera flicks a razor ticket!' },
      { kind: 'charge', amount: 15, label: 'CHARGING 15!', line: 'Vera is winding up a curse…' },
      { kind: 'attack', amount: 7, label: 'ATTACK 7', line: 'Vera snaps the berth curtain shut!' },
      { kind: 'guard', amount: 8, label: 'GUARD +8', line: 'Vera wraps herself in blankets.' },
    ],
  },
  {
    stop: 'DINING', name: 'Chef Marrow', title: 'Car 3 · Dining — tonight you are the special',
    hp: 68, handSize: 5, palette: { coat: '#e8e2d4', trim: '#c22e3e', skin: '#d99a68', hat: '#f6f1e2' },
    moves: [
      { kind: 'attack', amount: 9, label: 'ATTACK 9', line: 'Chef Marrow flings a skillet!' },
      { kind: 'mend', amount: 8, label: 'MEND +8', line: 'Chef Marrow tastes his own soup.' },
      { kind: 'attack', amount: 11, label: 'ATTACK 11', line: 'Chef Marrow carves the roast — and you!' },
      { kind: 'guard', amount: 9, label: 'GUARD +9', line: 'Chef Marrow raises a serving dome.' },
    ],
  },
  {
    stop: 'OBSERVATION', name: 'The Stowaway Twins', title: 'Car 4 · Observation — two shadows, one ticket',
    hp: 80, handSize: 6, palette: { coat: '#174a5e', trim: '#57d9c9', skin: '#e8b58a', hat: '#0d2c3a' },
    moves: [
      { kind: 'attack', amount: 6, hits: 2, label: 'ATTACK 6 ×2', line: 'The twins strike from both sides!' },
      { kind: 'attack', amount: 12, label: 'ATTACK 12', line: 'One twin drops from the luggage rack!' },
      { kind: 'charge', amount: 17, label: 'CHARGING 17!', line: 'The twins are tying your shoelaces together…' },
      { kind: 'guard', amount: 10, label: 'GUARD +10', line: 'The twins vanish behind the seats.' },
    ],
  },
  {
    stop: 'ENGINE', name: 'Conductor of the Last Lantern', title: 'Car 5 · Engine — he decides who sees the dawn',
    hp: 106, handSize: 6, palette: { coat: '#1c1c2e', trim: '#ffd98a', skin: '#c9a87e', hat: '#10101e' },
    moves: [
      { kind: 'attack', amount: 12, label: 'ATTACK 12', line: 'The Conductor rings the doom bell!' },
      { kind: 'charge', amount: 20, label: 'CHARGING 20!', line: 'The Last Lantern is gathering its glare…' },
      { kind: 'attack', amount: 10, hits: 2, label: 'ATTACK 10 ×2', line: 'Signal arms slash from the dark!' },
      { kind: 'mend', amount: 10, label: 'MEND +10', line: 'The Conductor trims the lantern wick.' },
      { kind: 'guard', amount: 12, label: 'GUARD +12', line: 'The Conductor steps into the steam.' },
    ],
  },
];

// Pick the next telegraphed move. A charge is always followed by its blow,
// and a wounded rival mends more often — readable, counterable habits.
export function chooseIntent(carriage, rival, rng) {
  if (rival.charging) {
    return { kind: 'attack', amount: rival.charging, label: `ATTACK ${rival.charging}!`, line: rival.chargeLine, unleashed: true };
  }
  const pool = [];
  for (const move of carriage.moves) {
    let weight = 3;
    if (move.kind === 'mend' && rival.hp > rival.maxHp * 0.62) weight = 0;
    if (move.kind === 'mend' && rival.hp < rival.maxHp * 0.35) weight = 6;
    if (move.kind === 'charge' && rival.turns < 1) weight = 0;
    if (move.kind === 'guard' && rival.block > 6) weight = 0;
    for (let i = 0; i < weight; i += 1) pool.push(move);
  }
  const picked = pool[Math.floor(rng() * pool.length)] ?? carriage.moves[0];
  return { ...picked };
}
