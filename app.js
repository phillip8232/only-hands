(() => {
  // === Live Ticker Subtle Increment ===
  const statHandsEl = document.getElementById('statHands');
  let weeklyHands = 48291;
  setInterval(() => {
    weeklyHands += Math.floor(Math.random() * 3) + 1;
    if (statHandsEl) {
      statHandsEl.textContent = weeklyHands.toLocaleString();
    }
  }, 4200);

  // === Synthesized Comedy Sound Effects (Web Audio API) ===
  let audioCtx = null;
  let isMuted = false;

  function ensureAudio() {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) {
        audioCtx = new AudioContextClass();
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
  }

  function playComedySound(type) {
    if (isMuted) return;
    ensureAudio();
    if (!audioCtx) return;

    const now = audioCtx.currentTime;

    if (type === 'jazz' || type === 'italian') {
      const freqs = type === 'jazz' ? [523.25, 659.25, 783.99, 987.77] : [440, 554.37, 659.25];
      freqs.forEach((f, idx) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(f, now + idx * 0.045);
        gain.gain.setValueAtTime(0.11, now + idx * 0.045);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.045 + 0.18);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + idx * 0.045);
        osc.stop(now + idx * 0.045 + 0.2);
      });
      return;
    }

    if (type === 'foam') {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(160, now);
      osc.frequency.exponentialRampToValueAtTime(520, now + 0.14);
      osc.frequency.exponentialRampToValueAtTime(220, now + 0.28);
      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.32);
      return;
    }

    const bufferSize = Math.floor(audioCtx.sampleRate * 0.12);
    const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.24));
    }

    const noise = audioCtx.createBufferSource();
    noise.buffer = buffer;

    const filter = audioCtx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = type === 'clap' ? 1600 : 1050;
    filter.Q.value = 1.2;

    const gain = audioCtx.createGain();
    gain.gain.setValueAtTime(0.28, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(audioCtx.destination);
    noise.start(now);
  }

  // === Crisp Expressive SVG Target Faces ===
  const FACE_SVGS = {
    smug: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="32" r="28" fill="#fde68a" stroke="#062840" stroke-width="3.5"/>
      <path d="M18 24 Q24 20 28 24" fill="none" stroke="#062840" stroke-width="3" stroke-linecap="round"/>
      <path d="M36 24 Q41 20 46 24" fill="none" stroke="#062840" stroke-width="3" stroke-linecap="round"/>
      <circle cx="24" cy="29" r="3" fill="#062840"/>
      <circle cx="42" cy="29" r="3" fill="#062840"/>
      <path d="M24 42 Q34 46 43 38" fill="none" stroke="#062840" stroke-width="3.2" stroke-linecap="round"/>
    </svg>`,
    shocked: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="32" r="28" fill="#fed7aa" stroke="#062840" stroke-width="3.5"/>
      <circle cx="22" cy="27" r="5" fill="#ffffff" stroke="#062840" stroke-width="2.5"/>
      <circle cx="42" cy="27" r="5" fill="#ffffff" stroke="#062840" stroke-width="2.5"/>
      <circle cx="22" cy="27" r="2" fill="#062840"/>
      <circle cx="42" cy="27" r="2" fill="#062840"/>
      <ellipse cx="32" cy="43" rx="6" ry="7.5" fill="#062840"/>
      <circle cx="15" cy="36" r="4" fill="#fb7185" opacity="0.5"/>
      <circle cx="49" cy="36" r="4" fill="#fb7185" opacity="0.5"/>
    </svg>`,
    dizzy: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="32" r="28" fill="#fecdd3" stroke="#062840" stroke-width="3.5"/>
      <path d="M17 22 L27 32 M27 22 L17 32" stroke="#062840" stroke-width="3" stroke-linecap="round"/>
      <path d="M37 22 L47 32 M47 22 L37 32" stroke="#062840" stroke-width="3" stroke-linecap="round"/>
      <path d="M22 44 Q27 39 32 44 Q37 49 42 44" fill="none" stroke="#062840" stroke-width="3.2" stroke-linecap="round"/>
    </svg>`,
    pleading: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="32" r="28" fill="#bae6fd" stroke="#062840" stroke-width="3.5"/>
      <circle cx="22" cy="28" r="5.5" fill="#062840"/>
      <circle cx="42" cy="28" r="5.5" fill="#062840"/>
      <circle cx="20" cy="26" r="2" fill="#ffffff"/>
      <circle cx="40" cy="26" r="2" fill="#ffffff"/>
      <path d="M23 45 Q32 39 41 45" fill="none" stroke="#062840" stroke-width="3.2" stroke-linecap="round"/>
    </svg>`,
    surrender: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="32" r="28" fill="#e2e8f0" stroke="#062840" stroke-width="3.5"/>
      <path d="M24 18 V48" stroke="#062840" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M24 20 C32 16 38 24 46 20 V35 C38 39 32 31 24 35 Z" fill="#ffffff" stroke="#062840" stroke-width="3" stroke-linejoin="round"/>
    </svg>`
  };

  // === Interactive Hand-Throwing Simulator ===
  const WEAPONS = {
    glove: {
      iconId: '#ico-glove',
      stroke: '#0088cc',
      bursts: ['DUEL ACCEPTED!', '*VELVET TAP!*', 'FOR HONOR!', 'KNAVE!'],
      damage: 14,
      color: '#fde68a',
      quotes: [
        '"Hey! Is that Egyptian silk?!"',
        '"My monocle just flew across the room!"',
        '"I yield! I shall return your Tupperware!"'
      ]
    },
    palm: {
      iconId: '#ico-hand',
      stroke: '#0284c7',
      bursts: ['*SLAPSTICK!*', 'TOO SLOW!', '*WHIFF!*', 'HIGH FIVE DENIED!'],
      damage: 12,
      color: '#bae6fd',
      quotes: [
        '"Wait, I thought we were high-fiving!"',
        '"My ego will never recover from that fakeout."',
        '"Okay, okay, I will text back faster!"'
      ]
    },
    jazz: {
      iconId: '#ico-jazz',
      stroke: '#e11d48',
      bursts: ['*JAZZ HANDS!*', 'SHIMMY!', 'BROADWAY!', 'SPIRIT FINGERS!'],
      damage: 16,
      color: '#f9a8d4',
      quotes: [
        '"Why are three people doing jazz hands at me?!"',
        '"Make the aggressive sparkling stop!"',
        '"I am profoundly uncomfortable and impressed."'
      ]
    },
    clap: {
      iconId: '#ico-clap',
      stroke: '#059669',
      bursts: ['BRAVO!', '*SLOW CLAP*', 'SO PUNCTUAL!', 'MAGNIFICENT!'],
      damage: 15,
      color: '#a7f3d0',
      quotes: [
        '"Okay, I KNOW I was 40 minutes late!"',
        '"Please stop applauding my iced coffee!"',
        '"The sarcasm is palpable."'
      ]
    },
    foam: {
      iconId: '#ico-foam',
      stroke: '#dc2626',
      bursts: ['*BOING!*', '#1 FOAM!', 'DEFENSE!', 'STADIUM BONK!'],
      damage: 18,
      color: '#fca5a5',
      quotes: [
        '"Where did you even get a 3-foot foam finger?!"',
        '"Not the stadium-grade polyurethane!"',
        '"Call a timeout! Call a timeout!"'
      ]
    },
    italian: {
      iconId: '#ico-spark',
      stroke: '#d97706',
      bursts: ['MAMMA MIA!', 'CHE COSA?!', 'BELLISSIMO!', 'SCUSI!'],
      damage: 13,
      color: '#fed7aa',
      quotes: [
        '"I swear I did not break the spaghetti in half!"',
        '"I will never put pineapple on pizza again!"',
        '"The gesture is too powerful!"'
      ]
    }
  };

  let currentWeapon = 'glove';
  let dignity = 100;
  let handsCaught = 0;

  const simTargetInput = document.getElementById('simTargetInput');
  const targetDisplayName = document.getElementById('targetDisplayName');
  const targetFace = document.getElementById('targetFace');
  const targetQuote = document.getElementById('targetQuote');
  const targetDummy = document.getElementById('targetDummy');
  const simArena = document.getElementById('simArena');
  const dignityText = document.getElementById('dignityText');
  const dignityFill = document.getElementById('dignityFill');
  const comboBadge = document.getElementById('comboBadge');
  const weaponGrid = document.getElementById('weaponGrid');
  const throwBtn = document.getElementById('throwBtn');
  const resetSimBtn = document.getElementById('resetSimBtn');
  const muteBtn = document.getElementById('muteBtn');
  const copyReceiptBtn = document.getElementById('copyReceiptBtn');

  function updateDignityUI() {
    dignityText.textContent = `${dignity}%`;
    dignityFill.style.width = `${dignity}%`;
    dignityFill.classList.toggle('low', dignity <= 35);

    if (dignity === 100) {
      targetFace.innerHTML = FACE_SVGS.smug;
    } else if (dignity > 65) {
      targetFace.innerHTML = FACE_SVGS.shocked;
    } else if (dignity > 30) {
      targetFace.innerHTML = FACE_SVGS.dizzy;
    } else if (dignity > 0) {
      targetFace.innerHTML = FACE_SVGS.pleading;
    } else {
      targetFace.innerHTML = FACE_SVGS.surrender;
    }

    comboBadge.textContent =
      handsCaught === 1 ? '1 Hand Caught' : `${handsCaught} Hands Caught`;
  }

  function launchHand(clickX, clickY) {
    const w = WEAPONS[currentWeapon];
    playComedySound(currentWeapon);

    handsCaught += 1;
    weeklyHands += 1;
    if (statHandsEl) statHandsEl.textContent = weeklyHands.toLocaleString();

    dignity = Math.max(0, dignity - w.damage);
    updateDignityUI();

    if (dignity === 0) {
      targetQuote.textContent = '"I surrender! I admit everything! Please call off the hands!"';
    } else {
      targetQuote.textContent = w.quotes[handsCaught % w.quotes.length];
    }

    targetDummy.classList.remove('hit');
    void targetDummy.offsetWidth;
    targetDummy.classList.add('hit');

    const rect = simArena.getBoundingClientRect();
    const x = typeof clickX === 'number' ? clickX : rect.width * (0.35 + Math.random() * 0.3);
    const y = typeof clickY === 'number' ? clickY : rect.height * (0.32 + Math.random() * 0.3);

    const handEl = document.createElement('div');
    handEl.className = 'flying-hand';
    handEl.innerHTML = `<svg width="56" height="56" style="color:${w.stroke}"><use href="${w.iconId}" /></svg>`;
    const fromLeft = Math.random() > 0.5;
    handEl.style.left = `${x - 28}px`;
    handEl.style.top = `${y - 28}px`;
    handEl.style.setProperty('--start-x', fromLeft ? '-190px' : '190px');
    handEl.style.setProperty('--start-y', `${(Math.random() - 0.5) * 90}px`);
    handEl.style.setProperty('--end-x', fromLeft ? '55px' : '-55px');
    handEl.style.setProperty('--end-y', '-45px');
    simArena.appendChild(handEl);
    setTimeout(() => handEl.remove(), 580);

    const burstEl = document.createElement('div');
    burstEl.className = 'impact-burst';
    burstEl.textContent = w.bursts[Math.floor(Math.random() * w.bursts.length)];
    burstEl.style.left = `${x}px`;
    burstEl.style.top = `${y}px`;
    burstEl.style.background = w.color;
    simArena.appendChild(burstEl);
    setTimeout(() => burstEl.remove(), 750);
  }

  simTargetInput.addEventListener('input', () => {
    const val = simTargetInput.value.trim();
    targetDisplayName.textContent = val || 'Unnamed Nemesis';
  });

  weaponGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('.weapon-btn');
    if (!btn) return;
    weaponGrid.querySelectorAll('.weapon-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    currentWeapon = btn.dataset.weapon;
  });

  throwBtn.addEventListener('click', () => launchHand());

  simArena.addEventListener('click', (e) => {
    const rect = simArena.getBoundingClientRect();
    launchHand(e.clientX - rect.left, e.clientY - rect.top);
  });

  simArena.addEventListener('keydown', (e) => {
    if (e.code === 'Space' || e.code === 'Enter') {
      e.preventDefault();
      launchHand();
    }
  });

  resetSimBtn.addEventListener('click', () => {
    dignity = 100;
    handsCaught = 0;
    targetQuote.textContent = '"Alright, fresh start. Surely nobody will throw hands now."';
    updateDignityUI();
  });

  muteBtn.addEventListener('click', () => {
    isMuted = !isMuted;
    muteBtn.textContent = isMuted ? 'SFX: Off' : 'SFX: On';
    muteBtn.setAttribute('aria-pressed', String(isMuted));
  });

  copyReceiptBtn.addEventListener('click', async () => {
    const target = targetDisplayName.textContent;
    const summary = `OnlyHands Simulator Receipt\nTarget: ${target}\nHands Caught: ${handsCaught}\nRemaining Dignity: ${dignity}%\nVerdict: Thoroughly dramatic. (100% satire)`;
    try {
      await navigator.clipboard.writeText(summary);
      copyReceiptBtn.textContent = 'Copied!';
      setTimeout(() => (copyReceiptBtn.textContent = 'Copy Petty Receipt'), 1800);
    } catch {
      copyReceiptBtn.textContent = 'Receipt Ready';
      setTimeout(() => (copyReceiptBtn.textContent = 'Copy Petty Receipt'), 1800);
    }
  });

  updateDignityUI();

  // === Menu & Thrower Quick-Select Wiring ===
  const orderTier = document.getElementById('orderTier');
  const orderThrower = document.getElementById('orderThrower');
  const orderTarget = document.getElementById('orderTarget');
  const orderCrime = document.getElementById('orderCrime');
  const orderDrama = document.getElementById('orderDrama');
  const dramaLabel = document.getElementById('dramaLabel');
  const addonChecks = Array.from(document.querySelectorAll('.addon-check'));
  const receiptLines = document.getElementById('receiptLines');
  const receiptTotal = document.getElementById('receiptTotal');
  const orderForm = document.getElementById('orderForm');

  const DRAMA_LEVELS = {
    1: 'Polite Tap',
    2: 'Broadway Matinee',
    3: 'Oscar-Worthy Melodrama'
  };

  function escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderReceipt() {
    const selectedOption = orderTier.options[orderTier.selectedIndex];
    const basePrice = parseFloat(selectedOption.dataset.price || '14.99');
    const tierName = selectedOption.textContent.replace(/\s*\(\$[\d.]+\)/, '');
    const targetName = orderTarget.value.trim() || 'Mystery Nemesis';
    const dramaText = DRAMA_LEVELS[orderDrama.value] || 'Broadway Matinee';
    dramaLabel.textContent = dramaText;

    let total = basePrice;
    const lines = [
      { left: 'Target', right: targetName },
      { left: 'Package', right: `${tierName}` },
      { left: 'Base Fee', right: `$${basePrice.toFixed(2)}` },
      { left: 'Intensity', right: dramaText }
    ];

    addonChecks.forEach((chk) => {
      if (chk.checked) {
        const p = parseFloat(chk.dataset.price || '0');
        total += p;
        lines.push({ left: `+ ${chk.dataset.label}`, right: `$${p.toFixed(2)}` });
      }
    });

    lines.push({ left: 'Talcum Powder Fee', right: 'FREE' });

    receiptLines.innerHTML = lines
      .map((l) => `<li><span>${escapeHtml(l.left)}</span><strong>${escapeHtml(l.right)}</strong></li>`)
      .join('');
    receiptTotal.textContent = `$${total.toFixed(2)}`;
  }

  [orderTarget, orderCrime, orderTier, orderThrower, orderDrama, ...addonChecks].forEach((el) => {
    el.addEventListener('input', renderReceipt);
    el.addEventListener('change', renderReceipt);
  });

  document.querySelectorAll('.select-tier-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      orderTier.value = btn.dataset.tier;
      renderReceipt();
      document.getElementById('order').scrollIntoView({ behavior: 'smooth' });
    });
  });

  document.querySelectorAll('.book-thrower-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.dataset.thrower) orderThrower.value = btn.dataset.thrower;
      if (btn.dataset.tier) orderTier.value = btn.dataset.tier;
      renderReceipt();
      document.getElementById('order').scrollIntoView({ behavior: 'smooth' });
    });
  });

  renderReceipt();

  // === Fake Live Dispatch Modal ===
  const dispatchModal = document.getElementById('dispatchModal');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const doneModalBtn = document.getElementById('doneModalBtn');
  const modalOrderId = document.getElementById('modalOrderId');
  const modalSub = document.getElementById('modalSub');
  const trackerSteps = Array.from(document.querySelectorAll('#trackerSteps .tracker-step'));
  const certBox = document.getElementById('certBox');
  const copyCertBtn = document.getElementById('copyCertBtn');
  let trackerTimers = [];
  let latestCertText = '';

  function clearTrackerTimers() {
    trackerTimers.forEach((t) => clearTimeout(t));
    trackerTimers = [];
  }

  function closeModal() {
    clearTrackerTimers();
    dispatchModal.classList.remove('open');
  }

  orderForm.addEventListener('submit', (e) => {
    e.preventDefault();
    clearTrackerTimers();

    const orderId = `#OH-${Math.floor(1000 + Math.random() * 8999)}-SLAP`;
    const target = orderTarget.value.trim() || 'Mystery Nemesis';
    const crime = orderCrime.value;
    const tierText = orderTier.options[orderTier.selectedIndex].textContent;
    const thrower = orderThrower.value;
    const total = receiptTotal.textContent;

    modalOrderId.textContent = orderId;
    modalSub.textContent = `Specialist: ${thrower} • Play-Money Total: ${total} ($0.00 real charge)`;

    latestCertText =
      `OFFICIAL ONLYHANDS DISPATCH CERTIFICATE (${orderId})\n` +
      `Recipient: ${target}\n` +
      `Offense: ${crime}\n` +
      `Package: ${tierText}\n` +
      `Dispatched By: ${thrower}\n` +
      `Status: 100% Satire — No real hands were thrown!`;

    certBox.innerHTML =
      `<strong>Official Certificate of Hands Dispatched</strong><br>` +
      `Recipient: <strong>${escapeHtml(target)}</strong><br>` +
      `Offense: ${escapeHtml(crime)}<br>` +
      `Package: ${escapeHtml(tierText)}`;

    trackerSteps.forEach((step) => step.classList.remove('active', 'done'));
    dispatchModal.classList.add('open');
    playComedySound('jazz');

    trackerSteps.forEach((step, idx) => {
      const timer = setTimeout(() => {
        if (idx > 0) {
          trackerSteps[idx - 1].classList.remove('active');
          trackerSteps[idx - 1].classList.add('done');
        }
        step.classList.add(idx === trackerSteps.length - 1 ? 'done' : 'active');
        if (idx === trackerSteps.length - 1) {
          playComedySound('clap');
        }
      }, idx * 850);
      trackerTimers.push(timer);
    });
  });

  closeModalBtn.addEventListener('click', closeModal);
  doneModalBtn.addEventListener('click', closeModal);
  dispatchModal.addEventListener('click', (e) => {
    if (e.target === dispatchModal) closeModal();
  });

  copyCertBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(latestCertText);
      copyCertBtn.textContent = 'Joke Certificate Copied!';
      setTimeout(() => (copyCertBtn.textContent = 'Copy Shareable Joke Receipt'), 2000);
    } catch {
      copyCertBtn.textContent = 'Ready to Share!';
      setTimeout(() => (copyCertBtn.textContent = 'Copy Shareable Joke Receipt'), 2000);
    }
  });
})();
