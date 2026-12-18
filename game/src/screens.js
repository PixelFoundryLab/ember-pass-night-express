// Full-screen moments: the title at the snowy platform, the reward draft
// between carriages, dawn arrival, and the lantern going out.
import { cardElement, paintBackdrop } from './render.js';
import { restAtPlatform } from './battle.js';
import { draftRewardChoices } from './deck.js';
import { sfx } from './audio.js';

const overlay = () => document.getElementById('overlay');

function show(html) {
  const node = overlay();
  node.innerHTML = html;
  node.classList.remove('hidden');
  return node;
}

export function hideOverlay() {
  overlay().classList.add('hidden');
  overlay().innerHTML = '';
}

export function showTitleScreen(onStart) {
  paintBackdrop(false);
  const node = show(`
    <h1>EMBER PASS<br>NIGHT EXPRESS</h1>
    <p class="subtitle">Midnight. Five carriages between you and the dawn.
      Duel each carriage keeper with your lantern deck — read their next move,
      chain your suits, and keep the last light burning.</p>
    <div class="rulesRow">
      <div class="ruleCard"><div class="ruleHead">READ THE INTENT</div>
        <p>Every rival telegraphs their next blow. Spend steam on block
        before a charge lands, or race them down first.</p></div>
      <div class="ruleCard"><div class="ruleHead">CHAIN THE SUITS</div>
        <p>Ember, Tide, Pine, Brass. Same suit back-to-back grows a streak
        bonus; rising values vent steam and draw cards.</p></div>
      <div class="ruleCard"><div class="ruleHead">FIVE CARRIAGES</div>
        <p>Win a carriage, draft a stronger card or rest. Beat the
        Conductor of the Last Lantern to see the dawn.</p></div>
    </div>
    <button class="bigButton" id="startButton" type="button">BOARD THE TRAIN ▸</button>
    <p class="subtitle" style="font-size:16px;margin-top:16px">Mouse or keys 1–7 to play a card · Space ends your turn</p>`);
  node.querySelector('#startButton').addEventListener('click', onStart);
}

export function showDraftScreen(run, onDone) {
  const choices = draftRewardChoices(run);
  const node = show(`
    <h2>CARRIAGE ${run.carriageIndex} CLEARED</h2>
    <p class="subtitle">The train sighs into the next carriage. Take one card
      for your deck — or rest by the stove and mend your lantern.</p>
    <div class="draftRow" id="draftRow"></div>`);
  const row = node.querySelector('#draftRow');
  for (const card of choices) {
    const pick = document.createElement('div');
    pick.className = 'draftPick';
    const cardNode = cardElement(card);
    cardNode.classList.add('playable');
    cardNode.addEventListener('click', () => {
      run.deckIds.push(card.id);
      sfx.draft();
      hideOverlay();
      onDone(`You pocket ${card.name}. The next door slides open…`);
    });
    pick.appendChild(cardNode);
    const label = document.createElement('div');
    label.className = 'draftLabel';
    label.textContent = `Add ${card.name} to your deck (${run.deckIds.length + 1} cards)`;
    pick.appendChild(label);
    row.appendChild(pick);
  }
  const rest = document.createElement('button');
  rest.type = 'button';
  rest.className = 'restPick';
  rest.innerHTML = `<span class="restBig">REST</span>
    <span class="restSmall">Warm your hands by the stove.<br>Heal 14 lantern light.<br>
    Now ${run.player.hp} / ${run.player.maxHp}</span>`;
  rest.addEventListener('click', () => {
    const healed = restAtPlatform(run);
    sfx.heal();
    hideOverlay();
    onDone(`You rest and recover ${healed}. The next door slides open…`);
  });
  row.appendChild(rest);
}

function statGrid(run) {
  return `<div class="statGrid">
    <div class="statBox"><div class="statNum">${run.miles}</div><div class="statName">MILES</div></div>
    <div class="statBox"><div class="statNum">${run.carriagesWon} / 5</div><div class="statName">CARRIAGES</div></div>
    <div class="statBox"><div class="statNum">${run.cardsPlayed}</div><div class="statName">CARDS PLAYED</div></div>
    <div class="statBox"><div class="statNum">×${Math.max(run.combo.bestStreak, 1)}</div><div class="statName">BEST STREAK</div></div>
  </div>`;
}

export function showWinScreen(run, onRestart) {
  paintBackdrop(true);
  const node = show(`
    <style>#overlay { background: radial-gradient(ellipse at 50% 34%, rgba(242,166,94,.30), rgba(58,32,52,.78) 80%); }</style>
    <h2>DAWN OVER EMBER PASS</h2>
    <p class="subtitle">The Conductor bows and steps aside. Sunlight floods
      the engine cab — your lantern survived the night, and the express
      rolls down into the valley on time.</p>
    ${statGrid(run)}
    <button class="bigButton" id="againButton" type="button">RIDE AGAIN ▸</button>`);
  node.querySelector('#againButton').addEventListener('click', onRestart);
}

export function showLossScreen(run, onRestart) {
  paintBackdrop(false);
  const node = show(`
    <h2>THE LANTERN GOES OUT</h2>
    <p class="subtitle">Snow hushes the wheels somewhere past carriage
      ${run.carriageIndex + 1}. The Night Express keeps its dawn —
      this time. Shuffle up and board again.</p>
    ${statGrid(run)}
    <button class="bigButton" id="againButton" type="button">BOARD AGAIN ▸</button>`);
  node.querySelector('#againButton').addEventListener('click', onRestart);
}
