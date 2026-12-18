// Table rendering: route map, rival, intent chip, hands, HUD, floaters.
// The engine owns the truth; this file only paints it.
import { SUITS } from './cards.js';
import { CARRIAGES } from './opponents.js';
import {
  backdropSvg, cardBackSvg, cardSceneSvg, carriageIconSvg,
  intentIconSvg, rivalPortraitSvg, steamPipSvg, suitGlyphSvg,
} from './cardArt.js';
import { canPlay } from './battle.js';

const el = (id) => document.getElementById(id);

export function paintBackdrop(dawn = false) {
  el('backdrop').innerHTML = backdropSvg(dawn);
}

export function renderRouteMap(run) {
  const parts = [];
  CARRIAGES.forEach((carriage, index) => {
    const state = index < run.carriageIndex ? 'done' : index === run.carriageIndex ? 'current' : 'upcoming';
    if (index > 0) parts.push('<div class="railLink"></div>');
    parts.push(`<div class="carriageStop ${state}">${carriageIconSvg(state)}
      <div class="carName">${index + 1} · ${carriage.stop}</div></div>`);
  });
  el('routeMap').innerHTML = parts.join('');
  el('milesLabel').textContent = `MILES ${run.miles}`;
}

export function cardElement(card, options = {}) {
  const suit = SUITS[card.suit];
  const node = document.createElement('div');
  node.className = `card ${options.mini ? 'mini' : ''} ${options.dealt ? 'dealt' : ''}`;
  node.style.setProperty('--suit', suit.color);
  node.style.setProperty('--suit-dark', suit.dark);
  node.style.setProperty('--tilt', `${options.tilt ?? 0}deg`);
  if (options.dealt) node.style.animationDelay = `${options.dealtIndex * 70}ms`;
  node.dataset.uid = card.uid;
  node.innerHTML = `
    <div class="costBadge">${card.cost}</div>
    <div class="suitGlyph">${suitGlyphSvg(card.suit)}</div>
    <div class="cardName">${card.name}</div>
    <div class="cardArt">${cardSceneSvg(card)}</div>
    <div class="cardValue">${card.value}</div>
    <div class="cardText">${card.text}</div>
    ${options.keyHint ? `<div class="keyHint">[${options.keyHint}]</div>` : ''}`;
  return node;
}

function renderIntent(run) {
  const banner = el('intentBanner');
  if (!run.intent || run.phase !== 'battle') {
    banner.innerHTML = '';
    return;
  }
  banner.innerHTML = `<span class="intentChip ${run.intent.kind}">
    ${intentIconSvg(run.intent.kind)} NEXT: ${run.intent.label}</span>`;
}

export function renderTable(run, options = {}) {
  const carriage = CARRIAGES[Math.min(run.carriageIndex, CARRIAGES.length - 1)];
  renderRouteMap(run);
  el('opponentPortrait').innerHTML = rivalPortraitSvg(carriage, run.rival?.hurtFlash);
  el('opponentName').textContent = carriage.name;
  el('opponentTitle').textContent = carriage.title;

  const rival = run.rival ?? { hp: carriage.hp, maxHp: carriage.hp, block: 0 };
  el('opponentHpFill').style.transform = `scaleX(${rival.hp / rival.maxHp})`;
  el('opponentHpText').textContent = `${rival.hp} / ${rival.maxHp}`;
  const rivalBlock = el('opponentBlock');
  rivalBlock.classList.toggle('hidden', !rival.block);
  rivalBlock.textContent = `BLOCK ${rival.block}`;

  el('playerHpFill').style.transform = `scaleX(${run.player.hp / run.player.maxHp})`;
  el('playerHpText').textContent = `${run.player.hp} / ${run.player.maxHp}`;
  const playerBlock = el('playerBlock');
  playerBlock.classList.toggle('hidden', !run.player.block);
  playerBlock.textContent = `BLOCK ${run.player.block}`;

  const steam = run.steam ?? 0;
  const maxSteam = Math.max(run.maxSteam ?? 3, steam, 3);
  el('steamPips').innerHTML = Array.from(
    { length: maxSteam }, (_, i) => steamPipSvg(i < steam),
  ).join('');
  el('deckCounts').textContent = run.drawPile
    ? `Deck ${run.drawPile.length} · Discard ${run.discardPile.length} · Turn ${run.turn}`
    : '';

  const rivalHand = el('opponentHand');
  rivalHand.innerHTML = Array.from({ length: carriage.handSize }, (_, i) =>
    `<div class="cardBack" style="--tilt:${(i - (carriage.handSize - 1) / 2) * 4}deg">${cardBackSvg()}</div>`).join('');

  const hand = el('playerHand');
  hand.innerHTML = '';
  (run.hand ?? []).forEach((card, index) => {
    const node = cardElement(card, {
      tilt: (index - ((run.hand.length - 1) / 2)) * 2.2,
      dealt: options.dealt,
      dealtIndex: index,
      keyHint: index + 1,
    });
    node.classList.toggle('playable', canPlay(run, card));
    node.classList.toggle('unaffordable', !canPlay(run, card));
    node.addEventListener('click', () => options.onPlayCard?.(card.uid));
    hand.appendChild(node);
  });

  renderIntent(run);
  el('endTurnButton').disabled = run.phase !== 'battle' || run.busy;
  if (options.message !== undefined) el('turnBanner').textContent = options.message;
}

export function showPlayedCard(card) {
  const slot = el('playedCardSlot');
  slot.innerHTML = '';
  const node = cardElement(card, { mini: true });
  node.classList.add('playedFly');
  slot.appendChild(node);
  window.setTimeout(() => { if (slot.contains(node)) node.remove(); }, 1500);
}

export function showComboBanner(text) {
  const banner = el('comboBanner');
  if (!text) {
    banner.classList.add('hidden');
    return;
  }
  banner.textContent = text;
  banner.classList.remove('hidden', 'pop');
  void banner.offsetWidth;
  banner.classList.add('pop');
  window.clearTimeout(showComboBanner.timer);
  showComboBanner.timer = window.setTimeout(() => banner.classList.add('hidden'), 1700);
}

export function spawnFloater(text, kind, xPercent, yPercent) {
  const node = document.createElement('div');
  node.className = `floater ${kind}`;
  node.textContent = text;
  node.style.left = `${xPercent}%`;
  node.style.top = `${yPercent}%`;
  el('floaters').appendChild(node);
  window.setTimeout(() => node.remove(), 1200);
}

export function shakeStage() {
  const stage = el('stage');
  stage.classList.remove('shake');
  void stage.offsetWidth;
  stage.classList.add('shake');
}
