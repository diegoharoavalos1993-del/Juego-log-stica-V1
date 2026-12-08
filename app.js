const STORAGE_KEY = "logiquest_state_v1";

const DEFAULT_STATE = {
  studentName: "",
  xp: 0,
  coins: 100,
  hearts: 5,
  streak: 1,
  soundEnabled: true,
  completedLevels: {}, // { levelId: { stars: 3, bestAcc: 100 } }
  badges: [],
  inventory: {
    hint: 2,
    shield: 1
  },
  stats: {
    unit_1: { correct: 0, total: 0 },
    unit_2: { correct: 0, total: 0 },
    unit_3: { correct: 0, total: 0 }
  }
};

class LogiQuestApp {
  constructor() {
    this.state = this.loadState();
    this.currentView = "path";
    this.session = null;
    this.audioCtx = null;
    this.init();
  }

  loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_STATE);
      const parsed = JSON.parse(raw);
      return {
        ...structuredClone(DEFAULT_STATE),
        ...parsed,
        inventory: { ...DEFAULT_STATE.inventory, ...(parsed.inventory || {}) },
        stats: { ...DEFAULT_STATE.stats, ...(parsed.stats || {}) }
      };
    } catch {
      return structuredClone(DEFAULT_STATE);
    }
  }

  saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
  }

  init() {
    this.renderHUD();
    this.renderPath();
    this.renderShopAndBadges();
    this.renderGuide();
    this.renderProfile();
  }

  /* ==================== AUDIO (WEB AUDIO API) ==================== */
  playTone(type) {
    if (!this.state.soundEnabled) return;
    try {
      if (!this.audioCtx) {
        this.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      }
      const ctx = this.audioCtx;
      const now = ctx.currentTime;

      const playNote = (freq, start, duration, gainVal = 0.08, wave = "sine") => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = wave;
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(gainVal, start);
        gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + duration);
      };

      if (type === "correct") {
        playNote(523.25, now, 0.12);
        playNote(659.25, now + 0.09, 0.18);
      } else if (type === "wrong") {
        playNote(240, now, 0.16, 0.08, "triangle");
        playNote(190, now + 0.12, 0.22, 0.08, "triangle");
      } else if (type === "win") {
        playNote(523.25, now, 0.12);
        playNote(659.25, now + 0.1, 0.12);
        playNote(783.99, now + 0.2, 0.15);
        playNote(1046.5, now + 0.32, 0.35);
      }
    } catch {
      // Ignore audio errors on restricted browsers
    }
  }

  toggleSound() {
    this.state.soundEnabled = !this.state.soundEnabled;
    this.saveState();
    this.renderHUD();
    this.showToast(this.state.soundEnabled ? "🔊 Sonidos activados" : "🔇 Sonidos silenciados");
  }

  /* ==================== NAVIGATION ==================== */
  navigate(viewName) {
    this.currentView = viewName;
    document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
    document.getElementById(`view-${viewName}`).classList.add("active");

    document.querySelectorAll(".nav-item").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.view === viewName);
    });

    if (viewName === "rewards") this.renderShopAndBadges();
    if (viewName === "profile") this.renderProfile();
    if (viewName === "path") this.renderPath();
  }

  /* ==================== RANKS & HUD ==================== */
  getRankInfo() {
    const xp = this.state.xp;
    const ranks = LOGI_DATA.ranks;
    let current = ranks[0];
    let next = ranks[1];

    for (let i = 0; i < ranks.length; i++) {
      if (xp >= ranks[i].minXp) {
        current = ranks[i];
        next = ranks[i + 1] || null;
      }
    }

    const progress = next
      ? Math.min(100, Math.round(((xp - current.minXp) / (next.minXp - current.minXp)) * 100))
      : 100;

    return { current, next, progress };
  }

  renderHUD() {
    document.getElementById("hud-streak").textContent = this.state.streak;
    document.getElementById("hud-coins").textContent = this.state.coins;
    document.getElementById("hud-xp").textContent = `${this.state.xp} XP`;
    document.getElementById("hud-hearts").textContent = this.state.hearts;
    document.getElementById("sound-toggle").textContent = this.state.soundEnabled ? "🔊" : "🔇";

    const rankInfo = this.getRankInfo();
    document.getElementById("sidebar-rank-icon").textContent = rankInfo.current.icon;
    document.getElementById("sidebar-rank-name").textContent = rankInfo.current.name;
    document.getElementById("sidebar-rank-fill").style.width = `${rankInfo.progress}%`;
    document.getElementById("sidebar-rank-next").textContent = rankInfo.next
      ? `Faltan ${rankInfo.next.minXp - this.state.xp} XP para ${rankInfo.next.name}`
      : "¡Rango máximo alcanzado!";

    // Dynamic global KPIs based on performance
    const totalCorrect = Object.values(this.state.stats).reduce((a, b) => a + b.correct, 0);
    const totalAnswered = Object.values(this.state.stats).reduce((a, b) => a + b.total, 0);
    const acc = totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 92;
    document.getElementById("global-otif").textContent = `${Math.max(75, Math.min(99, acc))}%`;
    document.getElementById("global-cost-eff").textContent = `${Math.min(99, 82 + Math.round(Object.keys(this.state.completedLevels).length * 1.4))}%`;
  }

  /* ==================== LEARNING PATH ==================== */
  getAllLevelsFlat() {
    const flat = [];
    LOGI_DATA.units.forEach(u => {
      u.levels.forEach(l => flat.push({ unitId: u.id, ...l }));
    });
    return flat;
  }

  isLevelUnlocked(levelId) {
    const flat = this.getAllLevelsFlat();
    const idx = flat.findIndex(l => l.id === levelId);
    if (idx <= 0) return true;
    const prevId = flat[idx - 1].id;
    return Boolean(this.state.completedLevels[prevId]);
  }

  renderPath() {
    const container = document.getElementById("units-container");
    container.innerHTML = "";

    LOGI_DATA.units.forEach(unit => {
      const completedCount = unit.levels.filter(l => this.state.completedLevels[l.id]).length;
      const unitEl = document.createElement("div");
      unitEl.className = "unit-block";

      unitEl.innerHTML = `
        <div class="unit-header ${unit.cssClass}">
          <div>
            <div class="unit-tag">${unit.tag}</div>
            <h2>${unit.title}</h2>
            <p>${unit.description}</p>
          </div>
          <div class="unit-progress-pill">${completedCount}/${unit.levels.length} Niveles</div>
        </div>
        <div class="path-lane" id="lane-${unit.id}"></div>
      `;

      const lane = unitEl.querySelector(`#lane-${unit.id}`);

      unit.levels.forEach(level => {
        const unlocked = this.isLevelUnlocked(level.id);
        const completed = this.state.completedLevels[level.id];
        const isCurrent = unlocked && !completed;

        const wrapper = document.createElement("div");
        wrapper.className = "path-node-wrapper";

        const btn = document.createElement("button");
        btn.className = `path-node-btn ${unit.cssClass} ${unlocked ? "unlocked" : "locked"} ${completed ? "completed" : ""}`;
        btn.innerHTML = `${unlocked ? level.icon : "🔒"}${isCurrent ? '<span class="node-pulse"></span>' : ""}`;
        btn.onclick = () => {
          if (!unlocked) {
            this.showToast("🔒 Completa el nivel anterior para desbloquear este reto.");
            return;
          }
          this.startLevel(unit.id, level.id);
        };

        const starsHtml = completed
          ? `<div class="node-stars">${"⭐".repeat(completed.stars)}${"☆".repeat(3 - completed.stars)}</div>`
          : "";

        const label = document.createElement("div");
        label.className = `node-label ${unlocked ? "" : "locked-label"}`;
        label.textContent = level.title;

        wrapper.appendChild(btn);
        if (starsHtml) wrapper.insertAdjacentHTML("beforeend", starsHtml);
        wrapper.appendChild(label);
        lane.appendChild(wrapper);
      });

      container.appendChild(unitEl);
    });
  }

  /* ==================== LESSON / CHALLENGE ENGINE ==================== */
  startLevel(unitId, levelId) {
    if (this.state.hearts <= 0) {
      this.showToast("❤️ Sin vidas disponibles. Recarga en 'Premios y Tienda' o reinicia.");
      this.navigate("rewards");
      return;
    }

    const unit = LOGI_DATA.units.find(u => u.id === unitId);
    const level = unit.levels.find(l => l.id === levelId);

    this.session = {
      unitId,
      level,
      index: 0,
      correctCount: 0,
      combo: 0,
      maxCombo: 0,
      shieldActive: false,
      answered: false,
      selection: null,
      orderSelection: [],
      matchState: { selectedLeft: null, matchedPairs: [] }
    };

    document.getElementById("lesson-overlay").classList.remove("hidden");
    this.renderChallenge();
  }

  exitLesson() {
    this.session = null;
    document.getElementById("lesson-overlay").classList.add("hidden");
    this.renderHUD();
    this.renderPath();
  }

  renderChallenge() {
    const s = this.session;
    const ch = s.level.challenges[s.index];
    const pct = Math.round((s.index / s.level.challenges.length) * 100);

    document.getElementById("lesson-progress-fill").style.width = `${pct}%`;
    document.getElementById("lesson-hearts-count").textContent = this.state.hearts;
    document.getElementById("count-hint").textContent = this.state.inventory.hint;
    document.getElementById("count-shield").textContent = this.state.inventory.shield;
    document.getElementById("btn-use-hint").disabled = this.state.inventory.hint <= 0;
    document.getElementById("btn-use-shield").disabled = this.state.inventory.shield <= 0 || s.shieldActive;
    document.getElementById("btn-use-shield").classList.toggle("active-shield", s.shieldActive);
    document.getElementById("combo-pill").textContent = `🔥 Combo x${Math.max(1, s.combo)}`;

    document.getElementById("challenge-tag").textContent = ch.tag;
    const typeLabels = {
      choice: "Decisión Estratégica",
      order: "Ordenar Proceso",
      match: "Emparejar Conceptos"
    };
    document.getElementById("challenge-type-label").textContent = typeLabels[ch.type];
    document.getElementById("challenge-context").innerHTML = ch.context;
    document.getElementById("challenge-question").textContent = ch.question;

    const hintBox = document.getElementById("hint-box");
    hintBox.classList.add("hidden");
    hintBox.textContent = "";

    // Reset footer
    const footer = document.getElementById("lesson-footer");
    footer.classList.remove("state-correct", "state-wrong");
    document.getElementById("feedback-content").classList.add("hidden");
    const checkBtn = document.getElementById("btn-check-answer");
    const nextBtn = document.getElementById("btn-next-challenge");
    checkBtn.classList.remove("hidden");
    checkBtn.disabled = true;
    nextBtn.classList.add("hidden");

    s.answered = false;
    s.selection = null;
    s.orderSelection = [];
    s.matchState = { selectedLeft: null, matchedPairs: [] };

    const area = document.getElementById("challenge-interaction");
    area.innerHTML = "";

    if (ch.type === "choice") {
      this.renderChoiceChallenge(ch, area);
    } else if (ch.type === "order") {
      this.renderOrderChallenge(ch, area);
    } else if (ch.type === "match") {
      this.renderMatchChallenge(ch, area);
    }
  }

  renderChoiceChallenge(ch, area) {
    const list = document.createElement("div");
    list.className = "options-list";
    const keys = ["A", "B", "C", "D"];

    ch.options.forEach((opt, idx) => {
      const btn = document.createElement("button");
      btn.className = "option-card";
      btn.innerHTML = `<span class="option-key">${keys[idx]}</span><span>${opt}</span>`;
      btn.onclick = () => {
        if (this.session.answered) return;
        this.session.selection = idx;
        list.querySelectorAll(".option-card").forEach(b => b.classList.remove("selected"));
        btn.classList.add("selected");
        document.getElementById("btn-check-answer").disabled = false;
      };
      list.appendChild(btn);
    });

    area.appendChild(list);
  }

  renderOrderChallenge(ch, area) {
    const shuffled = [...ch.items].sort(() => Math.random() - 0.5);
    area.innerHTML = `
      <p class="order-instructions">Haz clic en las etapas en el orden correcto para construir el flujo:</p>
      <div class="order-slots" id="order-slots"></div>
      <div class="order-pool" id="order-pool"></div>
    `;

    const slots = area.querySelector("#order-slots");
    const pool = area.querySelector("#order-pool");

    const syncOrderUI = () => {
      slots.innerHTML = "";
      pool.innerHTML = "";

      this.session.orderSelection.forEach((item, idx) => {
        const chip = document.createElement("button");
        chip.className = "order-chip placed";
        chip.textContent = item;
        chip.onclick = () => {
          if (this.session.answered) return;
          this.session.orderSelection.splice(idx, 1);
          syncOrderUI();
        };
        slots.appendChild(chip);
      });

      shuffled.forEach(item => {
        if (this.session.orderSelection.includes(item)) return;
        const chip = document.createElement("button");
        chip.className = "order-chip";
        chip.textContent = item;
        chip.onclick = () => {
          if (this.session.answered) return;
          this.session.orderSelection.push(item);
          syncOrderUI();
        };
        pool.appendChild(chip);
      });

      document.getElementById("btn-check-answer").disabled =
        this.session.orderSelection.length !== ch.items.length;
    };

    syncOrderUI();
  }

  renderMatchChallenge(ch, area) {
    const leftItems = ch.pairs.map((p, i) => ({ text: p.left, id: i }));
    const rightItems = ch.pairs.map((p, i) => ({ text: p.right, id: i })).sort(() => Math.random() - 0.5);

    area.innerHTML = `
      <p class="order-instructions">Selecciona un concepto de la izquierda y su pareja de la derecha:</p>
      <div class="match-grid">
        <div class="match-col" id="match-left"></div>
        <div class="match-col" id="match-right"></div>
      </div>
    `;

    const leftCol = area.querySelector("#match-left");
    const rightCol = area.querySelector("#match-right");

    leftItems.forEach(item => {
      const btn = document.createElement("button");
      btn.className = "match-card";
      btn.textContent = item.text;
      btn.dataset.id = item.id;
      btn.onclick = () => {
        if (this.session.matchState.matchedPairs.includes(item.id) || this.session.answered) return;
        leftCol.querySelectorAll(".match-card").forEach(b => b.classList.remove("selected"));
        btn.classList.add("selected");
        this.session.matchState.selectedLeft = item.id;
      };
      leftCol.appendChild(btn);
    });

    rightItems.forEach(item => {
      const btn = document.createElement("button");
      btn.className = "match-card";
      btn.textContent = item.text;
      btn.dataset.id = item.id;
      btn.onclick = () => {
        const ms = this.session.matchState;
        if (ms.selectedLeft === null || ms.matchedPairs.includes(item.id) || this.session.answered) return;

        if (ms.selectedLeft === item.id) {
          ms.matchedPairs.push(item.id);
          ms.selectedLeft = null;
          leftCol.querySelector(`[data-id="${item.id}"]`).classList.remove("selected");
          leftCol.querySelector(`[data-id="${item.id}"]`).classList.add("matched");
          btn.classList.add("matched");
          this.playTone("correct");

          if (ms.matchedPairs.length === ch.pairs.length) {
            document.getElementById("btn-check-answer").disabled = false;
            this.checkAnswer(true);
          }
        } else {
          btn.classList.add("error-flash");
          this.playTone("wrong");
          setTimeout(() => btn.classList.remove("error-flash"), 450);
        }
      };
      rightCol.appendChild(btn);
    });
  }

  usePowerup(type) {
    if (!this.session || this.session.answered) return;
    const ch = this.session.level.challenges[this.session.index];

    if (type === "hint" && this.state.inventory.hint > 0) {
      this.state.inventory.hint -= 1;
      this.saveState();
      const hintBox = document.getElementById("hint-box");
      hintBox.textContent = `💡 Pista del Director: ${ch.hint}`;
      hintBox.classList.remove("hidden");
      document.getElementById("count-hint").textContent = this.state.inventory.hint;
      document.getElementById("btn-use-hint").disabled = true;
    }

    if (type === "shield" && this.state.inventory.shield > 0 && !this.session.shieldActive) {
      this.state.inventory.shield -= 1;
      this.session.shieldActive = true;
      this.saveState();
      document.getElementById("count-shield").textContent = this.state.inventory.shield;
      document.getElementById("btn-use-shield").disabled = true;
      document.getElementById("btn-use-shield").classList.add("active-shield");
      this.showToast("🛡️ Escudo activado: tus vidas están protegidas en este reto.");
    }
  }

  checkAnswer(autoMatch = false) {
    const s = this.session;
    if (s.answered) return;
    s.answered = true;

    const ch = s.level.challenges[s.index];
    let isCorrect = false;

    if (ch.type === "choice") {
      isCorrect = s.selection === ch.correct;
      const cards = document.querySelectorAll(".option-card");
      cards.forEach((c, idx) => {
        c.disabled = true;
        if (idx === ch.correct) c.classList.add("correct");
        else if (idx === s.selection && !isCorrect) c.classList.add("wrong");
      });
    } else if (ch.type === "order") {
      isCorrect = s.orderSelection.every((val, i) => val === ch.items[i]);
    } else if (ch.type === "match") {
      isCorrect = autoMatch;
    }

    // Track stats
    this.state.stats[s.unitId].total += 1;
    if (isCorrect) {
      this.state.stats[s.unitId].correct += 1;
      s.correctCount += 1;
      s.combo += 1;
      s.maxCombo = Math.max(s.maxCombo, s.combo);
      if (s.combo >= 5) this.unlockBadge("streak_5");
      this.playTone("correct");
    } else {
      s.combo = 0;
      if (s.shieldActive) {
        s.shieldActive = false;
        this.showToast("🛡️ ¡Tu Escudo absorbió el error! No perdiste vidas.");
      } else {
        this.state.hearts = Math.max(0, this.state.hearts - 1);
      }
      this.playTone("wrong");
    }

    this.saveState();
    document.getElementById("lesson-hearts-count").textContent = this.state.hearts;
    document.getElementById("combo-pill").textContent = `🔥 Combo x${Math.max(1, s.combo)}`;

    // Show Feedback Drawer
    const footer = document.getElementById("lesson-footer");
    footer.classList.add(isCorrect ? "state-correct" : "state-wrong");
    document.getElementById("feedback-content").classList.remove("hidden");
    document.getElementById("feedback-icon").textContent = isCorrect ? "✅" : "❌";
    document.getElementById("feedback-title").textContent = isCorrect
      ? "¡Decisión Logística Óptima!"
      : "Decisión Subóptima — Revisa el criterio:";
    document.getElementById("feedback-explanation").textContent = ch.explanation;

    const kpisWrap = document.getElementById("feedback-kpis");
    kpisWrap.innerHTML = (ch.kpis || []).map(k => `<span class="kpi-chip">${k}</span>`).join("");

    document.getElementById("btn-check-answer").classList.add("hidden");
    const nextBtn = document.getElementById("btn-next-challenge");
    nextBtn.classList.remove("hidden");

    if (this.state.hearts <= 0) {
      nextBtn.textContent = "Sin vidas — Ver Tienda";
    } else if (s.index === s.level.challenges.length - 1) {
      nextBtn.textContent = "Finalizar Nivel 🎉";
    } else {
      nextBtn.textContent = "Continuar →";
    }
  }

  nextChallenge() {
    if (this.state.hearts <= 0) {
      this.exitLesson();
      this.navigate("rewards");
      return;
    }

    const s = this.session;
    s.index += 1;

    if (s.index >= s.level.challenges.length) {
      this.completeLevel();
    } else {
      this.renderChallenge();
    }
  }

  completeLevel() {
    const s = this.session;
    const total = s.level.challenges.length;
    const accuracy = Math.round((s.correctCount / total) * 100);
    const stars = accuracy === 100 ? 3 : accuracy >= 66 ? 2 : 1;

    const bonusCoins = accuracy === 100 ? 10 : 0;
    const earnedXp = s.level.xpReward + (s.maxCombo * 5);
    const earnedCoins = s.level.coinReward + bonusCoins;

    this.state.xp += earnedXp;
    this.state.coins += earnedCoins;

    const prev = this.state.completedLevels[s.level.id];
    this.state.completedLevels[s.level.id] = {
      stars: prev ? Math.max(prev.stars, stars) : stars,
      bestAcc: prev ? Math.max(prev.bestAcc, accuracy) : accuracy
    };

    const newlyUnlocked = [];
    if (this.unlockBadge("first_step")) newlyUnlocked.push("🚀 Primer Despacho");
    if (accuracy === 100 && this.unlockBadge("perfect_level")) newlyUnlocked.push("💎 Cero Errores");

    // Check unit completions
    const checkUnit = (unitId, badgeId, label) => {
      const unit = LOGI_DATA.units.find(u => u.id === unitId);
      if (unit.levels.every(l => this.state.completedLevels[l.id])) {
        if (this.unlockBadge(badgeId)) newlyUnlocked.push(label);
      }
    };
    checkUnit("unit_1", "unit_1_master", "📦 Maestro del Abastecimiento");
    checkUnit("unit_2", "unit_2_master", "🚢 Estratega Multimodal");
    checkUnit("unit_3", "unit_3_master", "🏭 Rey del OTIF");

    this.saveState();
    this.playTone("win");

    document.getElementById("lesson-overlay").classList.add("hidden");
    document.getElementById("celebration-title").textContent = `¡${s.level.title} Completado!`;
    document.getElementById("celebration-xp").textContent = `+${earnedXp} XP`;
    document.getElementById("celebration-coins").textContent = `+${earnedCoins} 🪙`;
    document.getElementById("celebration-acc").textContent = `${accuracy}%`;

    const badgeBox = document.getElementById("new-badges-unlocked");
    if (newlyUnlocked.length > 0) {
      badgeBox.classList.remove("hidden");
      badgeBox.innerHTML = `🎖️ ¡Nueva Insignia Desbloqueada!<br>${newlyUnlocked.join(" • ")}`;
    } else {
      badgeBox.classList.add("hidden");
    }

    document.getElementById("celebration-modal").classList.remove("hidden");
    this.session = null;
    this.renderHUD();
    this.renderPath();
  }

  closeCelebration() {
    document.getElementById("celebration-modal").classList.add("hidden");
  }

  unlockBadge(badgeId) {
    if (!this.state.badges.includes(badgeId)) {
      this.state.badges.push(badgeId);
      return true;
    }
    return false;
  }

  /* ==================== SHOP & BADGES ==================== */
  renderShopAndBadges() {
    const shopGrid = document.getElementById("shop-grid");
    shopGrid.innerHTML = "";

    LOGI_DATA.shopItems.forEach(item => {
      const owned = item.instant ? "" : `<span class="owned-pill">Tienes: ${this.state.inventory[item.id] || 0}</span>`;
      const card = document.createElement("div");
      card.className = "shop-card";
      card.innerHTML = `
        <div>
          <div class="shop-icon">${item.icon}</div>
          <h4>${item.name}</h4>
          <p>${item.desc}</p>
        </div>
        <div class="shop-footer">
          ${owned}
          <button class="btn btn-secondary btn-sm" onclick="app.buyItem('${item.id}')">
            Canjear ${item.price} 🪙
          </button>
        </div>
      `;
      shopGrid.appendChild(card);
    });

    const badgesGrid = document.getElementById("badges-grid");
    badgesGrid.innerHTML = "";

    LOGI_DATA.badges.forEach(b => {
      const unlocked = this.state.badges.includes(b.id);
      const card = document.createElement("div");
      card.className = `badge-card ${unlocked ? "unlocked" : "locked"}`;
      card.innerHTML = `
        <div class="badge-emoji">${b.icon}</div>
        <h4>${b.name}</h4>
        <p>${b.desc}</p>
        <span class="badge-status">${unlocked ? "✅ Desbloqueada" : "🔒 Por desbloquear"}</span>
      `;
      badgesGrid.appendChild(card);
    });
  }

  buyItem(itemId) {
    const item = LOGI_DATA.shopItems.find(i => i.id === itemId);
    if (!item) return;

    if (this.state.coins < item.price) {
      this.showToast("🪙 No tienes suficientes LogiCoins. ¡Completa más retos!");
      return;
    }

    if (item.instant && item.id === "heart_refill") {
      if (this.state.hearts >= 5) {
        this.showToast("❤️ Ya tienes tus 5 vidas completas.");
        return;
      }
      this.state.coins -= item.price;
      this.state.hearts = 5;
      this.showToast("❤️ ¡Vidas recargadas al máximo!");
    } else {
      this.state.coins -= item.price;
      this.state.inventory[item.id] = (this.state.inventory[item.id] || 0) + 1;
      this.showToast(`✅ Adquiriste: ${item.name}`);
    }

    this.saveState();
    this.renderHUD();
    this.renderShopAndBadges();
  }

  /* ==================== STUDY GUIDE ==================== */
  renderGuide() {
    const grid = document.getElementById("guide-grid");
    grid.innerHTML = LOGI_DATA.studyGuide.map(g => `
      <div class="guide-card">
        <h4>${g.title}</h4>
        <div class="formula-box">${g.formula}</div>
        <p>${g.desc}</p>
      </div>
    `).join("");
  }

  /* ==================== PROFILE / REPORT ==================== */
  renderProfile() {
    const rank = this.getRankInfo();
    document.getElementById("profile-rank-icon").textContent = rank.current.icon;
    document.getElementById("profile-rank-name").textContent = rank.current.name;
    document.getElementById("profile-xp").textContent = this.state.xp;
    document.getElementById("student-name-input").value = this.state.studentName || "";

    const compGrid = document.getElementById("competency-grid");
    compGrid.innerHTML = LOGI_DATA.units.map(u => {
      const st = this.state.stats[u.id] || { correct: 0, total: 0 };
      const acc = st.total > 0 ? Math.round((st.correct / st.total) * 100) : 0;
      const done = u.levels.filter(l => this.state.completedLevels[l.id]).length;

      return `
        <div class="comp-card">
          <h4>${u.title}</h4>
          <p style="font-size: 13px; color: var(--text-muted);">Niveles completados: <strong>${done}/${u.levels.length}</strong></p>
          <div class="comp-bar"><div class="comp-fill" style="width: ${acc}%"></div></div>
          <p style="font-size: 14px; font-weight: 800;">Precisión: ${acc}% (${st.correct}/${st.total} decisiones)</p>
        </div>
      `;
    }).join("");
  }

  saveStudentName() {
    const val = document.getElementById("student-name-input").value.trim();
    this.state.studentName = val;
    this.saveState();
    this.showToast("🎓 Nombre guardado en tu reporte académico.");
  }

  resetProgress() {
    if (!confirm("¿Seguro que deseas reiniciar todo tu progreso, XP y medallas?")) return;
    localStorage.removeItem(STORAGE_KEY);
    this.state = structuredClone(DEFAULT_STATE);
    this.init();
    this.showToast("🔄 Simulador reiniciado.");
  }

  showToast(msg) {
    const toast = document.getElementById("toast");
    toast.textContent = msg;
    toast.classList.remove("hidden");
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => toast.classList.add("hidden"), 2800);
  }
}

const app = new LogiQuestApp();
