// Ember Pass Night Express — boot, input, and the choreography that
// turns engine events into flying cards, floaters and lantern chimes.
import {
  claimCarriage, endPlayerTurn, newRun, playCard, startCarriage,
} from './battle.js';
import {
  paintBackdrop, renderTable, shakeStage, showComboBanner,
  showPlayedCard, spawnFloater,
} from './render.js';
import {
  hideOverlay, showDraftScreen, showLossScreen, showTitleScreen, showWinScreen,
} from './screens.js';
import { isMuted, setMuted, sfx } from './audio.js';
import { makeCardInstance } from './cards.js';

const params = new URLSearchParams(location.search);
const seed = Number(params.get('seed')) || Math.floor(Math.random() * 1e9);
let run = newRun(seed);

function fitStage() {
  const scale = Math.min(innerWidth / 1280, innerHeight / 720);
  document.getElementById('stage').style.transform = `scale(${scale})`;
}
addEventListener('resize', fitStage);
fitStage();

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function announceEvents(events) {
  for (const event of events) {
    if (event.type === 'played') {
      showPlayedCard(event.card);
      sfx.playCard();
      if (event.banner) {
        showComboBanner(event.banner);
        sfx.combo(event.streak);
      }
    } else if (event.type === 'rivalDamage') {
      spawnFloater(event.amount > 0 ? `-${event.amount}` : 'BLOCKED', event.amount > 0 ? 'hurt' : 'block', 7, 0);
      if (event.amount > 0) sfx.hit(); else sfx.blocked();
    } else if (event.type === 'playerDamage') {
      spawnFloater(event.amount > 0 ? `-${event.amount}` : 'BLOCKED', event.amount > 0 ? 'hurt' : 'block', 24, 62);
      if (event.amount > 0) { sfx.hurt(); shakeStage(); } else sfx.blocked();
    } else if (event.type === 'playerBlock') {
      spawnFloater(`BLOCK +${event.amount}`, 'block', 30, 58);
    } else if (event.type === 'playerHeal') {
      spawnFloater(`+${event.amount}`, 'heal', 22, 58);
      sfx.heal();
    } else if (event.type === 'rivalHeal') {
      spawnFloater(`+${event.amount}`, 'heal', 34, 4);
    } else if (event.type === 'rivalBlock') {
      spawnFloater(`BLOCK +${event.amount}`, 'block', 36, 4);
    } else if (event.type === 'draw' && event.count > 0) {
      sfx.deal();
    }
  }
}

async function afterBattleEvents(events) {
  announceEvents(events);
  renderTable(run);
  if (run.phase === 'carriageWon') {
    run.busy = true;
    renderTable(run, { message: 'The carriage keeper yields the aisle!' });
    sfx.bell();
    await wait(1100);
    const next = claimCarriage(run);
    run.busy = false;
    if (next === 'won') {
      sfx.win();
      renderTable(run);
      showWinScreen(run, restartRun);
    } else {
      renderTable(run);
      showDraftScreen(run, (message) => {
        const opening = startCarriage(run);
        announceEvents(opening);
        renderTable(run, { dealt: true, message });
      });
    }
  } else if (run.phase === 'lost') {
    sfx.lose();
    await wait(700);
    showLossScreen(run, restartRun);
  }
}

function onPlayCard(uid) {
  if (run.busy) return;
  const events = playCard(run, uid);
  if (events.length) afterBattleEvents(events);
}

async function onEndTurn() {
  if (run.busy || run.phase !== 'battle') return;
  run.busy = true;
  const intent = run.intent;
  renderTable(run, { message: intent.line });
  await wait(650);
  const events = endPlayerTurn(run);
  run.busy = false;
  await afterBattleEvents(events);
  if (run.phase === 'battle') {
    renderTable(run, {
      dealt: true,
      message: run.intent.kind === 'charge'
        ? 'It is winding up — block or finish it!'
        : 'Your move, Lantern Keeper.',
    });
  }
}

function beginRun() {
  hideOverlay();
  paintBackdrop(false);
  const opening = startCarriage(run);
  announceEvents(opening);
  renderTable(run, {
    dealt: true,
    message: 'Car 1 · Baggage. Boro blocks the aisle — read his intent, then play.',
  });
}

function restartRun() {
  run = newRun(Math.floor(Math.random() * 1e9));
  beginRun();
}

document.getElementById('endTurnButton').addEventListener('click', onEndTurn);
document.getElementById('playerHand').addEventListener('click', (event) => {
  const cardNode = event.target.closest('.card');
  if (cardNode?.dataset.uid) onPlayCard(cardNode.dataset.uid);
});
document.getElementById('soundToggle').addEventListener('click', (event) => {
  setMuted(!isMuted());
  event.currentTarget.textContent = isMuted() ? 'SOUND OFF' : 'SOUND ON';
});
addEventListener('keydown', (event) => {
  if (run.phase === 'title' && (event.key === 'Enter' || event.key === ' ')) {
    event.preventDefault();
    beginRun();
    return;
  }
  if ((run.phase === 'won' || run.phase === 'lost') && event.key.toLowerCase() === 'r') {
    restartRun();
    return;
  }
  if (run.phase !== 'battle' || run.busy) return;
  if (event.key === ' ' || event.key === 'Enter') {
    event.preventDefault();
    onEndTurn();
    return;
  }
  const index = Number(event.key) - 1;
  if (index >= 0 && run.hand?.[index]) onPlayCard(run.hand[index].uid);
});

// ---- staged scenes for screenshots: real game state, real renders ----
function stageShot(name) {
  paintBackdrop(name === 'win');
  if (name === 'title') {
    run.phase = 'title';
    startCarriage(run);
    run.phase = 'title';
    renderTable(run, { message: '' });
    showTitleScreen(beginRun);
    return;
  }
  if (name === 'cover' || name === 'combo') {
    run.carriageIndex = name === 'cover' ? 2 : 4;
    run.carriagesWon = run.carriageIndex;
    run.miles = name === 'cover' ? 168 : 412;
    run.deckIds.push('white-hot', 'glacier-wall', 'express-mail');
    startCarriage(run);
    run.turn = 4;
    run.player.hp = name === 'cover' ? 44 : 31;
    run.player.block = 9;
    run.rival.hp = name === 'cover' ? 33 : 41;
    run.steam = 4;
    run.maxSteam = 4;
    run.intent = name === 'cover'
      ? { kind: 'charge', amount: 15, label: 'CHARGING 15!', line: '' }
      : { kind: 'attack', amount: 10, hits: 2, label: 'ATTACK 10 ×2', line: '' };
    renderTable(run, {
      dealt: true,
      message: name === 'cover'
        ? 'Chef Marrow is winding up — block, heal, or finish him first!'
        : 'The Last Lantern glares. Chain your suits and end the night!',
    });
    showComboBanner(name === 'cover' ? 'EMBER STREAK ×3 — +4 POWER' : 'RISING RUN ×3 — +1 STEAM, DRAW 1');
    showPlayedCard(makeCardInstance(name === 'cover' ? 'white-hot' : 'golden-spike'));
    spawnFloater('-13', 'hurt', 7, 0);
    return;
  }
  if (name === 'draft') {
    run.carriageIndex = 2;
    run.carriagesWon = 2;
    run.miles = 205;
    run.player.hp = 38;
    startCarriage(run);
    renderTable(run, { message: '' });
    showDraftScreen(run, () => {});
    return;
  }
  if (name === 'win') {
    run.carriageIndex = 4;
    run.carriagesWon = 5;
    run.miles = 486;
    run.cardsPlayed = 47;
    run.combo.bestStreak = 4;
    run.phase = 'won';
    startCarriage(run);
    run.phase = 'won';
    run.rival.hp = 0;
    renderTable(run, { message: '' });
    showWinScreen(run, restartRun);
  }
}

const shot = params.get('shot');
if (shot) {
  stageShot(shot);
} else {
  paintBackdrop(false);
  startCarriage(run);
  run.phase = 'title';
  renderTable(run, { message: '' });
  showTitleScreen(beginRun);
}
window.__shotReady = true;
