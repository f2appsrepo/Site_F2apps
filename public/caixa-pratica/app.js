/* ============================================================
   CAIXAPRÁTICA — RUNTIME VANILLA ES2022 + PGLITE LOCAL
   ============================================================ */

const brlFormatter = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
});

const numFormatter = new Intl.NumberFormat('pt-BR', {
  maximumFractionDigits: 2,
});

function showToast(message, type = 'success') {
  const stack = document.getElementById('toast-stack');
  if (!stack) return;
  const toast = document.createElement('div');
  toast.className = 'cp-toast';
  toast.dataset.type = type;
  toast.textContent = message;
  stack.appendChild(toast);
  setTimeout(() => {
    toast.remove();
  }, 2800);
}

function getLocalDateKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function initConnectivityBadge() {
  const badge = document.getElementById('network-status');
  if (!badge) return;
  const update = () => {
    const isOnline = navigator.onLine;
    badge.dataset.online = String(isOnline);
    badge.textContent = isOnline ? 'Online' : 'Offline';
  };
  window.addEventListener('online', update);
  window.addEventListener('offline', update);
  update();
}

const THEME_STORAGE_KEY = 'cp-theme';

function getStoredTheme() {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    return saved === 'light' || saved === 'dark' ? saved : 'dark';
  } catch {
    return 'dark';
  }
}

function saveTheme(theme) {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Ignore when storage is blocked
  }
}

function applyThemeToDocument(theme) {
  const normalized = theme === 'light' ? 'light' : 'dark';
  document.documentElement.dataset.cpTheme = normalized;
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute('content', normalized === 'light' ? '#f8fafc' : '#0f1115');
  }
  return normalized;
}

function initThemeToggle() {
  let currentTheme = applyThemeToDocument(getStoredTheme());
  const topbarRight = document.querySelector('.cp-topbar-right');
  if (!topbarRight) return;

  let toggleBtn = document.getElementById('btn-theme-toggle');
  if (!toggleBtn) {
    toggleBtn = document.createElement('button');
    toggleBtn.id = 'btn-theme-toggle';
    toggleBtn.type = 'button';
    toggleBtn.className = 'cp-theme-btn';
    const networkStatus = document.getElementById('network-status');
    if (networkStatus && networkStatus.parentNode === topbarRight) {
      topbarRight.insertBefore(toggleBtn, networkStatus);
    } else {
      topbarRight.prepend(toggleBtn);
    }
  }

  const sunSvg =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>';
  const moonSvg =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>';

  const renderButton = () => {
    const isLight = currentTheme === 'light';
    toggleBtn.setAttribute(
      'aria-label',
      isLight ? 'Alternar para tema escuro' : 'Alternar para tema claro'
    );
    toggleBtn.setAttribute('aria-pressed', String(isLight));
    toggleBtn.title = isLight ? 'Ativar tema escuro' : 'Ativar tema claro';
    toggleBtn.innerHTML = `${isLight ? moonSvg : sunSvg}<span class="cp-theme-btn-label">${
      isLight ? 'Escuro' : 'Claro'
    }</span>`;
  };

  renderButton();

  toggleBtn.addEventListener('click', () => {
    currentTheme = currentTheme === 'light' ? 'dark' : 'light';
    applyThemeToDocument(currentTheme);
    saveTheme(currentTheme);
    renderButton();
  });

  window.addEventListener('storage', (event) => {
    if (event.key === THEME_STORAGE_KEY && (event.newValue === 'light' || event.newValue === 'dark')) {
      currentTheme = applyThemeToDocument(event.newValue);
      renderButton();
    }
  });
}

function initPWA() {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker
      .register('/caixa-pratica/sw.js', { scope: '/caixa-pratica/' })
      .catch((err) => {
        console.warn('Falha ao registrar Service Worker:', err);
      });
  }

  let deferredInstallPrompt = null;
  const installBtn = document.getElementById('btn-install-pwa');
  const iosModal = document.getElementById('ios-install-modal');
  const iosModalClose = document.getElementById('ios-modal-close');
  if (!installBtn) return;

  const isStandalone =
    window.matchMedia('(display-mode: standalone)').matches ||
    window.navigator.standalone === true;
  const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);

  if (!isStandalone && isIOS) {
    installBtn.hidden = false;
  }

  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    deferredInstallPrompt = event;
    if (!isStandalone) {
      installBtn.hidden = false;
    }
  });

  window.addEventListener('appinstalled', () => {
    deferredInstallPrompt = null;
    installBtn.hidden = true;
    showToast('CaixaPrática instalado!');
  });

  installBtn.addEventListener('click', async () => {
    if (deferredInstallPrompt) {
      await deferredInstallPrompt.prompt();
      const { outcome } = await deferredInstallPrompt.userChoice;
      if (outcome === 'accepted') {
        installBtn.hidden = true;
      }
      deferredInstallPrompt = null;
    } else if (isIOS && iosModal) {
      iosModal.hidden = false;
    }
  });

  if (iosModalClose && iosModal) {
    iosModalClose.addEventListener('click', () => {
      iosModal.hidden = true;
    });
  }
}

/* ------------------------------------------------------------
   BANCO LOCAL PGLITE (INDEXEDDB) — COMPARTILHADO ENTRE SUBPÁGINAS
   ------------------------------------------------------------ */
let db = null;
let dbInitPromise = null;

async function initDatabase() {
  if (db) return db;
  if (dbInitPromise) return dbInitPromise;

  dbInitPromise = (async () => {
    try {
      const { PGlite } = await import(
        'https://cdn.jsdelivr.net/npm/@electric-sql/pglite/dist/index.js'
      );
      db = new PGlite('idb://caixapratica-db');
      if (db.waitReady) {
        await db.waitReady;
      }

      await db.exec(`
        CREATE TABLE IF NOT EXISTS cp_calc_history (
          id          SERIAL PRIMARY KEY,
          app         TEXT NOT NULL,
          input_json  JSONB NOT NULL,
          output_json JSONB NOT NULL,
          created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );

        CREATE TABLE IF NOT EXISTS cp_mood (
          day        DATE PRIMARY KEY,
          score      SMALLINT NOT NULL CHECK (score BETWEEN 1 AND 5),
          emoji      TEXT NOT NULL,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );

        CREATE TABLE IF NOT EXISTS cp_lasttime (
          id        SERIAL PRIMARY KEY,
          item      TEXT NOT NULL,
          last_done TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          UNIQUE(item)
        );

        ALTER TABLE cp_lasttime ADD COLUMN IF NOT EXISTS interval_days INTEGER;
      `);
    } catch (err) {
      console.error('Erro ao inicializar armazenamento local:', err);
      showToast('Não foi possível iniciar o armazenamento local.', 'error');
      dbInitPromise = null;
    }
    return db;
  })();

  return dbInitPromise;
}

async function saveCalcHistory(appName, inputObj, outputObj) {
  if (!db) await initDatabase();
  if (!db) {
    showToast('Armazenamento local indisponível.', 'error');
    return;
  }
  try {
    await db.query(
      'INSERT INTO cp_calc_history (app, input_json, output_json) VALUES ($1, $2::jsonb, $3::jsonb)',
      [appName, JSON.stringify(inputObj), JSON.stringify(outputObj)]
    );
    showToast('Salvo!');
    await renderHistoryFor(appName);
  } catch (err) {
    console.error(err);
    showToast('Erro ao salvar no histórico.', 'error');
  }
}

async function renderHistoryFor(appName) {
  const containerMap = {
    rateio: 'rateio-history-list',
    porcentagem: 'pct-history-list',
    juros: 'juros-history-list',
    idade: 'idade-history-list',
  };
  const targetEl = document.getElementById(containerMap[appName]);
  if (!targetEl) return;
  if (!db) {
    targetEl.innerHTML = '<div class="cp-history-item">Carregando histórico...</div>';
    await initDatabase();
  }
  if (!db) return;

  try {
    const res = await db.query(
      `SELECT id, input_json, output_json, created_at
       FROM cp_calc_history
       WHERE app = $1
       ORDER BY created_at DESC
       LIMIT 6`,
      [appName]
    );

    if (res.rows.length === 0) {
      targetEl.innerHTML =
        '<div class="cp-history-item" style="color: var(--cp-muted);">Nenhum cálculo salvo ainda.</div>';
      return;
    }

    targetEl.innerHTML = '';
    for (const row of res.rows) {
      const div = document.createElement('div');
      div.className = 'cp-history-item';

      const summary = document.createElement('span');
      const out = row.output_json;
      const inp = row.input_json;

      if (appName === 'rateio') {
        summary.textContent = `${brlFormatter.format(inp.total)} ÷ ${inp.pessoas} pessoas → ${brlFormatter.format(out.perPerson)}`;
      } else if (appName === 'porcentagem') {
        summary.textContent = `${out.label}: ${out.display}`;
      } else if (appName === 'juros') {
        summary.textContent = `${brlFormatter.format(inp.capital)} (${inp.months}m, ${inp.type === 'compound' ? 'compostos' : 'simples'}) → ${brlFormatter.format(out.montante)}`;
      } else if (appName === 'idade') {
        summary.textContent = `Nasc. ${inp.dob} → ${out.exact} (${out.zodiac})`;
      }

      const dateSpan = document.createElement('span');
      dateSpan.style.color = 'var(--cp-muted)';
      dateSpan.textContent = new Date(row.created_at).toLocaleString('pt-BR', {
        day: '2-digit',
        month: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
      });

      div.append(summary, dateSpan);
      targetEl.appendChild(div);
    }
  } catch (err) {
    console.error(err);
  }
}

/* ------------------------------------------------------------
   MICRO-APP 1: CALCULADORA DE RATEIO
   ------------------------------------------------------------ */
function setupRateio() {
  const rateioTotalEl = document.getElementById('rateio-total');
  const rateioPessoasEl = document.getElementById('rateio-pessoas');
  const rateioTipToggle = document.getElementById('rateio-tip-toggle');
  const rateioTipOptions = document.getElementById('rateio-tip-options');
  const rateioTipCustom = document.getElementById('rateio-tip-custom');
  const rateioExtraToggle = document.getElementById('rateio-extra-toggle');
  const rateioExtraBox = document.getElementById('rateio-extra-box');
  const rateioExtraSlider = document.getElementById('rateio-extra-slider');
  const rateioExtraLabel = document.getElementById('rateio-extra-label');
  const rateioErrorEl = document.getElementById('rateio-error');
  if (!rateioTotalEl) return;

  let currentTipPct = 10;
  let lastRateioSnapshot = null;

  function computeRateio() {
    const total = parseFloat(rateioTotalEl.value);
    const pessoas = parseInt(rateioPessoasEl.value, 10);
    const tipActive = rateioTipToggle.checked;
    const tipPct = tipActive ? Math.max(0, parseFloat(rateioTipCustom.value) || 0) : 0;
    const extraActive = rateioExtraToggle.checked;
    const extraPct = extraActive ? parseInt(rateioExtraSlider.value, 10) : 0;

    if (!Number.isFinite(total) || total <= 0) {
      rateioErrorEl.textContent = 'Informe um total da conta maior que zero.';
      rateioErrorEl.hidden = false;
      lastRateioSnapshot = null;
      return;
    }
    if (!Number.isInteger(pessoas) || pessoas < 2 || pessoas > 20) {
      rateioErrorEl.textContent = 'O número de pessoas deve ficar entre 2 e 20.';
      rateioErrorEl.hidden = false;
      lastRateioSnapshot = null;
      return;
    }
    rateioErrorEl.hidden = true;

    const tipValue = total * (tipPct / 100);
    const grandTotal = total + tipValue;

    let basePerPerson = grandTotal / pessoas;
    let extraPersonValue = basePerPerson;
    let diffValue = 0;

    if (extraActive) {
      const weightExtra = 1 + extraPct / 100;
      const totalWeight = pessoas - 1 + weightExtra;
      basePerPerson = grandTotal / totalWeight;
      extraPersonValue = basePerPerson * weightExtra;
      diffValue = extraPersonValue - basePerPerson;
    }

    document.getElementById('rateio-main-label').textContent = extraActive
      ? 'Valor para as demais pessoas'
      : 'Valor por pessoa';
    document.getElementById('rateio-per-person').textContent = brlFormatter.format(basePerPerson);
    document.getElementById('rateio-tip-value').textContent = brlFormatter.format(tipValue);
    document.getElementById('rateio-grand-total').textContent = brlFormatter.format(grandTotal);

    const diffCard = document.getElementById('rateio-diff-card');
    const deltaCard = document.getElementById('rateio-diff-delta-card');
    diffCard.hidden = !extraActive;
    deltaCard.hidden = !extraActive;

    if (extraActive) {
      document.getElementById('rateio-extra-person').textContent = brlFormatter.format(extraPersonValue);
      document.getElementById('rateio-diff-value').textContent = brlFormatter.format(diffValue);
    }

    lastRateioSnapshot = {
      input: { total, pessoas, tipPct, extraPct },
      output: {
        perPerson: Number(basePerPerson.toFixed(2)),
        tipValue: Number(tipValue.toFixed(2)),
        grandTotal: Number(grandTotal.toFixed(2)),
        extraPerson: Number(extraPersonValue.toFixed(2)),
        diff: Number(diffValue.toFixed(2)),
      },
    };
  }

  document.querySelectorAll('[data-tip]').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentTipPct = parseFloat(btn.dataset.tip);
      rateioTipCustom.value = String(currentTipPct);
      document.querySelectorAll('[data-tip]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      computeRateio();
    });
  });

  rateioTipCustom.addEventListener('input', () => {
    document.querySelectorAll('[data-tip]').forEach((b) => b.classList.remove('active'));
    computeRateio();
  });

  rateioTipToggle.addEventListener('change', () => {
    rateioTipOptions.hidden = !rateioTipToggle.checked;
    computeRateio();
  });

  rateioExtraToggle.addEventListener('change', () => {
    rateioExtraBox.hidden = !rateioExtraToggle.checked;
    computeRateio();
  });

  rateioExtraSlider.addEventListener('input', () => {
    rateioExtraLabel.textContent = `${rateioExtraSlider.value}%`;
    computeRateio();
  });

  rateioTotalEl.addEventListener('input', computeRateio);
  rateioPessoasEl.addEventListener('input', computeRateio);

  document.getElementById('rateio-save-btn').addEventListener('click', () => {
    if (!lastRateioSnapshot) return;
    saveCalcHistory('rateio', lastRateioSnapshot.input, lastRateioSnapshot.output);
  });

  computeRateio();
  renderHistoryFor('rateio');
}

/* ------------------------------------------------------------
   MICRO-APP 2: TERMÔMETRO DE HUMOR
   ------------------------------------------------------------ */
function setupMood() {
  const moodGrid = document.querySelector('.cp-mood-grid');
  if (!moodGrid) return;

  const MOOD_COLORS = {
    1: '#ef4444',
    2: '#f97316',
    3: '#eab308',
    4: '#38bdf8',
    5: '#00c9a7',
  };

  function renderMoodChart(orderedRows) {
    const svg = document.getElementById('mood-chart-svg');
    if (!svg) return;
    svg.innerHTML = '';

    if (orderedRows.length === 0) {
      const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      text.setAttribute('x', '300');
      text.setAttribute('y', '70');
      text.setAttribute('text-anchor', 'middle');
      text.setAttribute('fill', 'var(--cp-muted)');
      text.setAttribute('font-size', '13');
      text.textContent = 'Registre seu primeiro dia para visualizar o gráfico.';
      svg.appendChild(text);
      return;
    }

    const barWidth = 14;
    const gap = 5.5;
    const startX = Math.max(8, 600 - orderedRows.length * (barWidth + gap));

    orderedRows.forEach((row, index) => {
      const score = Number(row.score);
      const height = score * 20;
      const x = startX + index * (barWidth + gap);
      const y = 112 - height;

      const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
      rect.setAttribute('x', String(x));
      rect.setAttribute('y', String(y));
      rect.setAttribute('width', String(barWidth));
      rect.setAttribute('height', String(height));
      rect.setAttribute('rx', '4');
      rect.setAttribute('fill', MOOD_COLORS[score] || '#00c9a7');

      const title = document.createElementNS('http://www.w3.org/2000/svg', 'title');
      title.textContent = `${row.day}: ${row.emoji} (${score}/5)`;
      rect.appendChild(title);
      svg.appendChild(rect);
    });
  }

  async function loadMoodData() {
    if (!db) await initDatabase();
    if (!db) return;
    try {
      const todayKey = getLocalDateKey();
      const res = await db.query(`
        SELECT
          day::text AS day,
          score,
          emoji,
          ROUND(AVG(score) OVER (ORDER BY day ROWS BETWEEN 6 PRECEDING AND CURRENT ROW)::numeric, 2) AS moving_avg_7d
        FROM cp_mood
        ORDER BY day DESC
        LIMIT 30
      `);

      const rows = res.rows;
      const todayEntry = rows.find((r) => r.day === todayKey);

      document.querySelectorAll('.cp-mood-btn').forEach((btn) => {
        btn.setAttribute(
          'aria-pressed',
          String(Boolean(todayEntry && Number(btn.dataset.score) === Number(todayEntry.score)))
        );
      });

      document.getElementById('mood-today-status').textContent = todayEntry
        ? `Humor de hoje: ${todayEntry.emoji} (toque em outro para alterar)`
        : 'Toque em um emoji para registrar seu dia';

      document.getElementById('mood-avg-7d').textContent =
        rows.length > 0 ? `${rows[0].moving_avg_7d} / 5` : '—';

      const daySet = new Set(rows.map((r) => r.day));
      let streak = 0;
      const cursor = new Date();
      if (!daySet.has(getLocalDateKey(cursor))) {
        cursor.setDate(cursor.getDate() - 1);
      }
      while (daySet.has(getLocalDateKey(cursor))) {
        streak += 1;
        cursor.setDate(cursor.getDate() - 1);
      }
      document.getElementById('mood-streak').textContent =
        streak === 1 ? '1 dia' : `${streak} dias`;

      document.getElementById('mood-count-label').textContent =
        rows.length === 1 ? '1 registro' : `${rows.length} registros`;

      renderMoodChart([...rows].reverse());
    } catch (err) {
      console.error(err);
      showToast('Erro ao carregar registros de humor.', 'error');
    }
  }

  document.querySelectorAll('.cp-mood-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      if (!db) await initDatabase();
      if (!db) return;
      const score = Number(btn.dataset.score);
      const emoji = btn.dataset.emoji;
      const today = getLocalDateKey();

      try {
        await db.query(
          `INSERT INTO cp_mood (day, score, emoji)
           VALUES ($1::date, $2, $3)
           ON CONFLICT (day) DO UPDATE
           SET score = EXCLUDED.score,
               emoji = EXCLUDED.emoji,
               created_at = NOW()`,
          [today, score, emoji]
        );
        showToast(`Registrado hoje: ${emoji}`);
        await loadMoodData();
      } catch (err) {
        console.error(err);
        showToast('Erro ao salvar humor.', 'error');
      }
    });
  });

  loadMoodData();
}

/* ------------------------------------------------------------
   MICRO-APP 3: ÚLTIMA VEZ
   ------------------------------------------------------------ */
function setupLastTime() {
  const form = document.getElementById('lasttime-form');
  if (!form) return;

  async function loadLastTimeItems() {
    if (!db) await initDatabase();
    if (!db) return;
    const listEl = document.getElementById('lasttime-list');
    const suggestionsEl = document.getElementById('lasttime-suggestions');

    try {
      const res = await db.query(
        'SELECT id, item, last_done, interval_days FROM cp_lasttime ORDER BY last_done ASC'
      );

      suggestionsEl.hidden = res.rows.length > 0;
      listEl.innerHTML = '';

      if (res.rows.length === 0) {
        listEl.innerHTML =
          '<div class="cp-history-item" style="color: var(--cp-muted);">Nenhum item cadastrado. Adicione um acima ou use uma sugestão rápida.</div>';
        return;
      }

      const now = Date.now();
      for (const row of res.rows) {
        const doneMs = new Date(row.last_done).getTime();
        const daysAgo = Math.max(0, Math.floor((now - doneMs) / (1000 * 60 * 60 * 24)));
        const intervalDays = row.interval_days ? Number(row.interval_days) : null;
        const isOverdue = Boolean(intervalDays && daysAgo >= intervalDays);

        const itemEl = document.createElement('div');
        itemEl.className = 'cp-lasttime-row';
        itemEl.dataset.overdue = String(isOverdue);

        const left = document.createElement('div');
        const title = document.createElement('strong');
        title.textContent = row.item;
        title.style.display = 'block';

        const meta = document.createElement('span');
        meta.className = 'cp-lasttime-meta';
        const daysText =
          daysAgo === 0 ? 'Feito hoje' : daysAgo === 1 ? 'Há 1 dia' : `Há ${daysAgo} dias`;
        meta.textContent = intervalDays
          ? `${daysText} · meta: a cada ${intervalDays} dias`
          : daysText;

        left.append(title, meta);

        if (isOverdue) {
          const alertSpan = document.createElement('span');
          alertSpan.className = 'cp-overdue-alert';
          alertSpan.style.display = 'block';
          alertSpan.style.fontSize = '0.78rem';
          alertSpan.textContent = 'Passou do intervalo sugerido';
          left.appendChild(alertSpan);
        }

        const actions = document.createElement('div');
        actions.className = 'cp-btn-row';

        const doneBtn = document.createElement('button');
        doneBtn.type = 'button';
        doneBtn.className = 'cp-primary-btn';
        doneBtn.style.minHeight = '38px';
        doneBtn.style.padding = '6px 12px';
        doneBtn.style.fontSize = '0.82rem';
        doneBtn.textContent = 'Feito agora';
        doneBtn.addEventListener('click', async () => {
          await db.query('UPDATE cp_lasttime SET last_done = NOW() WHERE id = $1', [row.id]);
          showToast(`Atualizado: ${row.item}`);
          await loadLastTimeItems();
        });

        const delBtn = document.createElement('button');
        delBtn.type = 'button';
        delBtn.className = 'cp-secondary-btn';
        delBtn.style.minHeight = '38px';
        delBtn.style.padding = '6px 12px';
        delBtn.style.fontSize = '0.82rem';
        delBtn.textContent = 'Excluir';
        delBtn.setAttribute('aria-label', `Excluir ${row.item}`);
        delBtn.addEventListener('click', async () => {
          await db.query('DELETE FROM cp_lasttime WHERE id = $1', [row.id]);
          showToast('Item removido.');
          await loadLastTimeItems();
        });

        actions.append(doneBtn, delBtn);
        itemEl.append(left, actions);
        listEl.appendChild(itemEl);
      }
    } catch (err) {
      console.error(err);
      showToast('Erro ao carregar lista.', 'error');
    }
  }

  async function addLastTimeItem(itemText, intervalDays) {
    if (!db) await initDatabase();
    if (!db) return;
    const cleanItem = itemText.trim();
    if (!cleanItem) {
      showToast('Digite o nome do item.', 'error');
      return;
    }
    try {
      await db.query(
        `INSERT INTO cp_lasttime (item, interval_days)
         VALUES ($1, $2)
         ON CONFLICT (item) DO UPDATE
         SET last_done = NOW(),
             interval_days = COALESCE(EXCLUDED.interval_days, cp_lasttime.interval_days)`,
        [cleanItem, intervalDays || null]
      );
      showToast('Item adicionado!');
      await loadLastTimeItems();
    } catch (err) {
      console.error(err);
      showToast('Erro ao adicionar item.', 'error');
    }
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const itemInput = document.getElementById('lasttime-item');
    const intervalInput = document.getElementById('lasttime-interval');
    const parsedInterval = parseInt(intervalInput.value, 10);
    await addLastTimeItem(
      itemInput.value,
      Number.isInteger(parsedInterval) && parsedInterval > 0 ? parsedInterval : null
    );
    itemInput.value = '';
    intervalInput.value = '';
  });

  document.querySelectorAll('[data-suggest-item]').forEach((btn) => {
    btn.addEventListener('click', () => {
      addLastTimeItem(btn.dataset.suggestItem, parseInt(btn.dataset.suggestDays, 10));
    });
  });

  loadLastTimeItems();
}

/* ------------------------------------------------------------
   MICRO-APP 4: CALCULADORA DE PORCENTAGEM
   ------------------------------------------------------------ */
function setupPorcentagem() {
  const form = document.getElementById('pct-form');
  if (!form) return;

  let pctTab = 'of';
  let pctDir = 'up';
  let lastPctSnapshot = null;

  const pctLabelX = document.getElementById('pct-label-x');
  const pctLabelY = document.getElementById('pct-label-y');
  const pctChangeDirRow = document.getElementById('pct-change-mode-row');
  const pctErrorEl = document.getElementById('pct-error');
  const pctResultBox = document.getElementById('pct-result-box');

  function updatePctLabels() {
    pctChangeDirRow.hidden = pctTab !== 'change';
    if (pctTab === 'of') {
      pctLabelX.textContent = 'Porcentagem X (%)';
      pctLabelY.textContent = 'Valor Y';
    } else if (pctTab === 'is') {
      pctLabelX.textContent = 'Parte X';
      pctLabelY.textContent = 'Total Y';
    } else {
      pctLabelX.textContent = 'Percentual (%)';
      pctLabelY.textContent = 'Valor original';
    }
  }

  document.querySelectorAll('[data-pct-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      pctTab = btn.dataset.pctTab;
      document.querySelectorAll('[data-pct-tab]').forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      pctResultBox.hidden = true;
      pctErrorEl.hidden = true;
      updatePctLabels();
    });
  });

  document.querySelectorAll('[data-pct-dir]').forEach((btn) => {
    btn.addEventListener('click', () => {
      pctDir = btn.dataset.pctDir;
      document.querySelectorAll('[data-pct-dir]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const x = parseFloat(document.getElementById('pct-x').value);
    const y = parseFloat(document.getElementById('pct-y').value);

    if (!Number.isFinite(x) || !Number.isFinite(y)) {
      pctErrorEl.textContent = 'Preencha ambos os valores numéricos.';
      pctErrorEl.hidden = false;
      return;
    }
    if (pctTab === 'is' && y === 0) {
      pctErrorEl.textContent = 'O valor total Y não pode ser zero.';
      pctErrorEl.hidden = false;
      return;
    }
    pctErrorEl.hidden = true;

    let display = '';
    let detail = '';
    let label = '';

    if (pctTab === 'of') {
      const val = (x / 100) * y;
      label = `${numFormatter.format(x)}% de ${numFormatter.format(y)}`;
      display = numFormatter.format(val);
      detail = `Fórmula aplicada: (${x} / 100) × ${y}`;
    } else if (pctTab === 'is') {
      const val = (x / y) * 100;
      label = `${numFormatter.format(x)} de ${numFormatter.format(y)}`;
      display = `${numFormatter.format(val)}%`;
      detail = `Fórmula aplicada: (${x} / ${y}) × 100`;
    } else {
      const diff = y * (x / 100);
      const finalVal = pctDir === 'up' ? y + diff : y - diff;
      label = `${numFormatter.format(y)} ${pctDir === 'up' ? '+' : '-'} ${numFormatter.format(x)}%`;
      display = numFormatter.format(finalVal);
      detail = `Diferença (${pctDir === 'up' ? 'acréscimo' : 'desconto'}): ${numFormatter.format(diff)}`;
    }

    document.getElementById('pct-result-label').textContent = label;
    document.getElementById('pct-result-value').textContent = display;
    document.getElementById('pct-result-detail').textContent = detail;
    pctResultBox.hidden = false;

    lastPctSnapshot = {
      input: { mode: pctTab, dir: pctDir, x, y },
      output: { label, display, detail },
    };
  });

  document.getElementById('pct-save-btn').addEventListener('click', () => {
    if (!lastPctSnapshot) return;
    saveCalcHistory('porcentagem', lastPctSnapshot.input, lastPctSnapshot.output);
  });

  renderHistoryFor('porcentagem');
}

/* ------------------------------------------------------------
   MICRO-APP 5: CALCULADORA DE JUROS
   ------------------------------------------------------------ */
function setupJuros() {
  const form = document.getElementById('juros-form');
  if (!form) return;

  let jurosPeriod = 'month';
  let jurosType = 'compound';
  let lastJurosSnapshot = null;

  document.querySelectorAll('[data-juros-period]').forEach((btn) => {
    btn.addEventListener('click', () => {
      jurosPeriod = btn.dataset.jurosPeriod;
      document.querySelectorAll('[data-juros-period]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  document.querySelectorAll('[data-juros-type]').forEach((btn) => {
    btn.addEventListener('click', () => {
      jurosType = btn.dataset.jurosType;
      document.querySelectorAll('[data-juros-type]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  function simulateJuros() {
    const capital = parseFloat(document.getElementById('juros-capital').value);
    const rateInput = parseFloat(document.getElementById('juros-rate').value);
    const months = parseInt(document.getElementById('juros-months').value, 10);
    const errEl = document.getElementById('juros-error');

    if (!Number.isFinite(capital) || capital <= 0) {
      errEl.textContent = 'Informe um capital inicial maior que zero.';
      errEl.hidden = false;
      return;
    }
    if (!Number.isFinite(rateInput) || rateInput < 0) {
      errEl.textContent = 'Informe uma taxa de juros válida.';
      errEl.hidden = false;
      return;
    }
    if (!Number.isInteger(months) || months < 1 || months > 600) {
      errEl.textContent = 'O período deve ficar entre 1 e 600 meses.';
      errEl.hidden = false;
      return;
    }
    errEl.hidden = true;

    const rawRate = rateInput / 100;
    const monthlyRate =
      jurosPeriod === 'year'
        ? jurosType === 'compound'
          ? Math.pow(1 + rawRate, 1 / 12) - 1
          : rawRate / 12
        : rawRate;

    const tbody = document.getElementById('juros-table-body');
    tbody.innerHTML = '';

    let montante = capital;
    let prevMontante = capital;

    for (let m = 1; m <= months; m++) {
      if (jurosType === 'simple') {
        montante = capital * (1 + monthlyRate * m);
      } else {
        montante = capital * Math.pow(1 + monthlyRate, m);
      }
      const jurosMes = montante - prevMontante;
      const jurosAcum = montante - capital;
      prevMontante = montante;

      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>Mês ${m}</td>
        <td>${brlFormatter.format(jurosMes)}</td>
        <td>${brlFormatter.format(jurosAcum)}</td>
        <td><strong>${brlFormatter.format(montante)}</strong></td>
      `;
      tbody.appendChild(tr);
    }

    const totalInterest = montante - capital;
    document.getElementById('juros-montante').textContent = brlFormatter.format(montante);
    document.getElementById('juros-total-interest').textContent = brlFormatter.format(totalInterest);
    document.getElementById('juros-monthly-rate').textContent = `${numFormatter.format(monthlyRate * 100)}% a.m.`;
    document.getElementById('juros-result-box').hidden = false;

    lastJurosSnapshot = {
      input: { capital, rateInput, period: jurosPeriod, months, type: jurosType },
      output: {
        montante: Number(montante.toFixed(2)),
        totalInterest: Number(totalInterest.toFixed(2)),
      },
    };
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    simulateJuros();
  });

  document.getElementById('juros-save-btn').addEventListener('click', () => {
    if (!lastJurosSnapshot) return;
    saveCalcHistory('juros', lastJurosSnapshot.input, lastJurosSnapshot.output);
  });

  simulateJuros();
  renderHistoryFor('juros');
}

/* ------------------------------------------------------------
   MICRO-APP 6: CALCULADORA DE IDADE
   ------------------------------------------------------------ */
function setupIdade() {
  const form = document.getElementById('idade-form');
  if (!form) return;

  let lastIdadeSnapshot = null;

  function getZodiacSign(day, month) {
    const signs = [
      { name: 'Capricórnio', endDay: 19 },
      { name: 'Aquário', endDay: 18 },
      { name: 'Peixes', endDay: 20 },
      { name: 'Áries', endDay: 19 },
      { name: 'Touro', endDay: 20 },
      { name: 'Gêmeos', endDay: 20 },
      { name: 'Câncer', endDay: 22 },
      { name: 'Leão', endDay: 22 },
      { name: 'Virgem', endDay: 22 },
      { name: 'Libra', endDay: 22 },
      { name: 'Escorpião', endDay: 21 },
      { name: 'Sagitário', endDay: 21 },
      { name: 'Capricórnio', endDay: 31 },
    ];
    return day <= signs[month - 1].endDay ? signs[month - 1].name : signs[month].name;
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const dobVal = document.getElementById('idade-dob').value;
    const errEl = document.getElementById('idade-error');

    if (!dobVal) {
      errEl.textContent = 'Selecione uma data de nascimento.';
      errEl.hidden = false;
      return;
    }

    const [by, bm, bd] = dobVal.split('-').map(Number);
    const birthDate = new Date(by, bm - 1, bd);
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    if (birthDate > today) {
      errEl.textContent = 'A data de nascimento não pode ser no futuro.';
      errEl.hidden = false;
      return;
    }
    errEl.hidden = true;

    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();

    if (days < 0) {
      const prevMonthDays = new Date(today.getFullYear(), today.getMonth(), 0).getDate();
      days += prevMonthDays;
      months -= 1;
    }
    if (months < 0) {
      months += 12;
      years -= 1;
    }

    const daysLived = Math.floor((today - birthDate) / (1000 * 60 * 60 * 24));

    let nextYear = today.getFullYear();
    let nextBday = new Date(nextYear, bm - 1, bd);
    if (nextBday < today) {
      nextYear += 1;
      nextBday = new Date(nextYear, bm - 1, bd);
    }
    const daysToNext = Math.round((nextBday - today) / (1000 * 60 * 60 * 24));
    const nextBdayLabel =
      daysToNext === 0
        ? 'Hoje! Feliz aniversário!'
        : `${nextBday.toLocaleDateString('pt-BR')} (${daysToNext} dias)`;

    const weekday = birthDate.toLocaleDateString('pt-BR', { weekday: 'long' });
    const zodiac = getZodiacSign(bd, bm);
    const exactText = `${years} anos, ${months} meses e ${days} dias`;

    document.getElementById('idade-exact').textContent = exactText;
    document.getElementById('idade-days-lived').textContent = `${numFormatter.format(daysLived)} dias`;
    document.getElementById('idade-next-bday').textContent = nextBdayLabel;
    document.getElementById('idade-weekday').textContent = weekday;
    document.getElementById('idade-zodiac').textContent = zodiac;
    document.getElementById('idade-result-box').hidden = false;

    lastIdadeSnapshot = {
      input: { dob: birthDate.toLocaleDateString('pt-BR') },
      output: { exact: exactText, daysLived, zodiac },
    };
  });

  document.getElementById('idade-save-btn').addEventListener('click', () => {
    if (!lastIdadeSnapshot) return;
    saveCalcHistory('idade', lastIdadeSnapshot.input, lastIdadeSnapshot.output);
  });

  renderHistoryFor('idade');
}

/* ------------------------------------------------------------
   CARREGADOR DINÂMICO DE BIBLIOTECAS EXTERNAS (SOB DEMANDA)
   ------------------------------------------------------------ */
const loadedScriptPromises = new Map();

function loadExternalScript(src) {
  if (loadedScriptPromises.has(src)) {
    return loadedScriptPromises.get(src);
  }
  const existing = document.querySelector(`script[src="${src}"]`);
  if (existing && existing.dataset.loaded === 'true') {
    return Promise.resolve();
  }

  const promise = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = src;
    script.async = true;
    script.crossOrigin = 'anonymous';
    script.onload = () => {
      script.dataset.loaded = 'true';
      resolve();
    };
    script.onerror = () => {
      loadedScriptPromises.delete(src);
      script.remove();
      reject(new Error(`Falha ao carregar script: ${src}`));
    };
    document.head.appendChild(script);
  });

  loadedScriptPromises.set(src, promise);
  return promise;
}

/* ------------------------------------------------------------
   MICRO-APP 7: GERADOR DE TIMES ALEATÓRIO (APENAS EM MEMÓRIA)
   ------------------------------------------------------------ */
function setupGeradorTimes() {
  const singleInput = document.getElementById('times-single-input');
  const singleAddBtn = document.getElementById('times-single-add');
  const batchInput = document.getElementById('times-batch-input');
  const batchAddBtn = document.getElementById('times-batch-add');
  const counterEl = document.getElementById('times-counter');
  const clearBtn = document.getElementById('times-clear-btn');
  const dupWarnEl = document.getElementById('times-dup-warn');
  const playersListEl = document.getElementById('times-players-list');
  const balanceToggle = document.getElementById('times-balance-toggle');
  const errorEl = document.getElementById('times-error');
  const drawBtn = document.getElementById('times-draw-btn');
  const drawingStateEl = document.getElementById('times-drawing-state');
  const resultBox = document.getElementById('times-result-box');
  const gridEl = document.getElementById('times-grid');
  const redrawBtn = document.getElementById('times-redraw-btn');
  const copyBtn = document.getElementById('times-copy-btn');
  const imgBtn = document.getElementById('times-img-btn');
  if (!singleInput || !drawBtn) return;

  // Todo estado vive exclusivamente na memória desta aba
  let players = [];
  let nextPlayerId = 1;
  let teamCount = 2;
  let balanceByLevel = false;
  let lastDrawnTeams = [];

  const LOWER_WORDS = new Set(['da', 'de', 'do', 'das', 'dos', 'e']);

  function normalizeName(raw) {
    const cleaned = raw.trim().replace(/\s+/g, ' ');
    if (!cleaned) return '';
    return cleaned
      .split(' ')
      .map((word, idx) => {
        const low = word.toLocaleLowerCase('pt-BR');
        if (idx > 0 && LOWER_WORDS.has(low)) {
          return low;
        }
        return low.charAt(0).toLocaleUpperCase('pt-BR') + low.slice(1);
      })
      .join(' ');
  }

  function fisherYatesShuffle(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function renderPlayersList() {
    const count = players.length;
    counterEl.textContent =
      count === 1 ? '1 nome adicionado' : `${count} nomes adicionados`;

    const nameCounts = new Map();
    for (const p of players) {
      const key = p.name.toLocaleLowerCase('pt-BR');
      nameCounts.set(key, (nameCounts.get(key) || 0) + 1);
    }

    let hasDuplicates = false;
    for (const freq of nameCounts.values()) {
      if (freq > 1) {
        hasDuplicates = true;
        break;
      }
    }
    dupWarnEl.hidden = !hasDuplicates;

    playersListEl.innerHTML = '';
    for (const player of players) {
      const chip = document.createElement('div');
      const isDup = (nameCounts.get(player.name.toLocaleLowerCase('pt-BR')) || 0) > 1;
      chip.className = `cp-times-player-chip${isDup ? ' is-dup' : ''}`;

      const nameSpan = document.createElement('span');
      nameSpan.textContent = player.name;
      chip.appendChild(nameSpan);

      if (balanceByLevel) {
        const levelGroup = document.createElement('div');
        levelGroup.className = 'cp-times-level-group';
        levelGroup.setAttribute('aria-label', `Nível de ${player.name}`);
        for (const lvl of [1, 2, 3]) {
          const lvlBtn = document.createElement('button');
          lvlBtn.type = 'button';
          lvlBtn.className = 'cp-times-level-btn';
          lvlBtn.textContent = String(lvl);
          lvlBtn.title = `Nível ${lvl}`;
          lvlBtn.setAttribute('aria-pressed', String(player.level === lvl));
          lvlBtn.addEventListener('click', () => {
            player.level = lvl;
            renderPlayersList();
          });
          levelGroup.appendChild(lvlBtn);
        }
        chip.appendChild(levelGroup);
      }

      const removeBtn = document.createElement('button');
      removeBtn.type = 'button';
      removeBtn.className = 'cp-times-remove-btn';
      removeBtn.textContent = '✕';
      removeBtn.setAttribute('aria-label', `Remover ${player.name}`);
      removeBtn.addEventListener('click', () => {
        players = players.filter((item) => item.id !== player.id);
        errorEl.hidden = true;
        renderPlayersList();
      });
      chip.appendChild(removeBtn);

      playersListEl.appendChild(chip);
    }
  }

  function addNames(rawNames) {
    let added = 0;
    for (const raw of rawNames) {
      const formatted = normalizeName(raw);
      if (!formatted) continue;
      players.push({
        id: nextPlayerId++,
        name: formatted,
        level: 2,
      });
      added += 1;
    }
    if (added > 0) {
      errorEl.hidden = true;
      renderPlayersList();
    }
    return added;
  }

  singleAddBtn.addEventListener('click', () => {
    const added = addNames([singleInput.value]);
    if (added > 0) {
      singleInput.value = '';
      singleInput.focus();
    } else {
      showToast('Digite um nome antes de adicionar.', 'error');
    }
  });

  singleInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      singleAddBtn.click();
    }
  });

  batchAddBtn.addEventListener('click', () => {
    const lines = batchInput.value.split(/\r?\n/);
    const added = addNames(lines);
    if (added > 0) {
      batchInput.value = '';
      showToast(`${added} ${added === 1 ? 'nome importado' : 'nomes importados'}!`);
    } else {
      showToast('Nenhum nome válido encontrado nas linhas.', 'error');
    }
  });

  clearBtn.addEventListener('click', () => {
    players = [];
    lastDrawnTeams = [];
    singleInput.value = '';
    batchInput.value = '';
    errorEl.hidden = true;
    resultBox.hidden = true;
    drawingStateEl.hidden = true;
    gridEl.innerHTML = '';
    renderPlayersList();
  });

  document.querySelectorAll('[data-times-count]').forEach((btn) => {
    btn.addEventListener('click', () => {
      teamCount = parseInt(btn.dataset.timesCount, 10) || 2;
      document.querySelectorAll('[data-times-count]').forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');
      errorEl.hidden = true;
    });
  });

  balanceToggle.addEventListener('change', () => {
    balanceByLevel = balanceToggle.checked;
    renderPlayersList();
  });

  function computeTeams() {
    const teams = Array.from({ length: teamCount }, () => []);

    if (!balanceByLevel) {
      const shuffled = fisherYatesShuffle(players);
      shuffled.forEach((player, idx) => {
        teams[idx % teamCount].push(player);
      });
      return teams;
    }

    // Balanceamento por nível: distribui nível 1, depois nível 2, depois nível 3 em round-robin contínuo
    let cursor = 0;
    for (const lvl of [1, 2, 3]) {
      const group = fisherYatesShuffle(players.filter((p) => p.level === lvl));
      for (const player of group) {
        teams[cursor % teamCount].push(player);
        cursor += 1;
      }
    }
    return teams;
  }

  function renderTeams(teams) {
    const teamLetters = ['A', 'B', 'C', 'D'];
    gridEl.innerHTML = '';

    teams.forEach((members, idx) => {
      const card = document.createElement('article');
      card.className = 'cp-times-card';
      card.dataset.team = String(idx);

      const head = document.createElement('div');
      head.className = 'cp-times-card-head';

      const title = document.createElement('span');
      title.textContent = `Time ${teamLetters[idx] || idx + 1}`;

      const badge = document.createElement('span');
      badge.style.fontSize = '0.78rem';
      badge.style.opacity = '0.92';
      badge.textContent =
        members.length === 1 ? '1 participante' : `${members.length} participantes`;

      head.append(title, badge);

      const ul = document.createElement('ul');
      ul.className = 'cp-times-card-list';
      for (const member of members) {
        const li = document.createElement('li');
        const nameSpan = document.createElement('span');
        nameSpan.textContent = member.name;
        li.appendChild(nameSpan);

        if (balanceByLevel) {
          const lvlPill = document.createElement('span');
          lvlPill.className = 'cp-times-level-pill';
          lvlPill.textContent = `Nível ${member.level}`;
          li.appendChild(lvlPill);
        }
        ul.appendChild(li);
      }

      card.append(head, ul);
      gridEl.appendChild(card);
    });
  }

  function executeDraw() {
    if (players.length < 2) {
      errorEl.textContent = 'Adicione pelo menos 2 nomes para sortear os times.';
      errorEl.hidden = false;
      return;
    }
    if (players.length < teamCount) {
      errorEl.textContent = `Adicione pelo menos ${teamCount} nomes para dividir em ${teamCount} times.`;
      errorEl.hidden = false;
      return;
    }

    errorEl.hidden = true;
    drawBtn.disabled = true;
    redrawBtn.disabled = true;
    resultBox.hidden = true;
    drawingStateEl.hidden = false;

    setTimeout(() => {
      lastDrawnTeams = computeTeams();
      renderTeams(lastDrawnTeams);
      drawingStateEl.hidden = true;
      resultBox.hidden = false;
      drawBtn.disabled = false;
      redrawBtn.disabled = false;
    }, 300);
  }

  drawBtn.addEventListener('click', executeDraw);
  redrawBtn.addEventListener('click', executeDraw);

  copyBtn.addEventListener('click', async () => {
    if (lastDrawnTeams.length === 0) return;
    const teamLetters = ['A', 'B', 'C', 'D'];
    const lines = lastDrawnTeams.map((members, idx) => {
      const header = `🎲 Time ${teamLetters[idx] || idx + 1} (${members.length})`;
      const namesList = members
        .map((m) => (balanceByLevel ? `- ${m.name} (Nível ${m.level})` : `- ${m.name}`))
        .join('\n');
      return `${header}\n${namesList}`;
    });
    const text = `${lines.join('\n\n')}\n\nSorteado com CaixaPrática (F2APPS)`;
    try {
      await navigator.clipboard.writeText(text);
      showToast('Resultado copiado!');
    } catch {
      showToast('Não foi possível acessar a área de transferência.', 'error');
    }
  });

  imgBtn.addEventListener('click', async () => {
    if (lastDrawnTeams.length === 0) return;
    imgBtn.disabled = true;
    try {
      await loadExternalScript(
        'https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js'
      );
      if (typeof window.html2canvas !== 'function') {
        throw new Error('html2canvas indisponível.');
      }
      const canvas = await window.html2canvas(gridEl, {
        backgroundColor: '#0f1115',
        scale: 2,
      });
      canvas.toBlob((blob) => {
        if (!blob) {
          showToast('Falha ao gerar imagem dos times.', 'error');
          imgBtn.disabled = false;
          return;
        }
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'times-sorteados-caixapratica.png';
        link.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        showToast('Imagem baixada!');
        imgBtn.disabled = false;
      }, 'image/png');
    } catch {
      showToast('Conecte-se uma vez à internet para baixar o exportador de imagem.', 'error');
      imgBtn.disabled = false;
    }
  });

  renderPlayersList();
}

/* ------------------------------------------------------------
   MICRO-APP 8: GERADOR DE ORÇAMENTO EM PDF (APENAS EM MEMÓRIA)
   ------------------------------------------------------------ */
function setupGeradorOrcamento() {
  const form = document.getElementById('orc-form');
  if (!form) return;

  // Alternância Simples / Completo
  const modeSimpleBtn = document.getElementById('orc-mode-simple-btn');
  const modeCompleteBtn = document.getElementById('orc-mode-complete-btn');
  const proWrapperEl = document.getElementById('orc-pro-wrapper');
  const profBlockEl = document.getElementById('orc-prof-block');
  const clientBlockEl = document.getElementById('orc-client-block');
  const metaBlockEl = document.getElementById('orc-meta-block');
  const extrasBlockEl = document.getElementById('orc-extras-block');
  const brandToggleRowEl = document.getElementById('orc-brand-toggle-row');
  const summarySubtotalRowEl = document.getElementById('orc-summary-subtotal-row');
  const summaryDiscountRowEl = document.getElementById('orc-summary-discount-row');
  const itemsTitleEl = document.getElementById('orc-items-title');

  const profNameInput = document.getElementById('orc-prof-name');
  const profNameErr = document.getElementById('orc-prof-name-err');
  const profPhoneInput = document.getElementById('orc-prof-phone');
  const profEmailInput = document.getElementById('orc-prof-email');
  const profCityInput = document.getElementById('orc-prof-city');
  const clientNameInput = document.getElementById('orc-client-name');
  const clientContactInput = document.getElementById('orc-client-contact');
  const numberInput = document.getElementById('orc-number');
  const dateInput = document.getElementById('orc-date');
  const validityInput = document.getElementById('orc-validity');
  const itemsListEl = document.getElementById('orc-items-list');
  const addItemBtn = document.getElementById('orc-add-item-btn');
  const itemsErrEl = document.getElementById('orc-items-err');
  const discountValInput = document.getElementById('orc-discount-value');
  const paymentSelect = document.getElementById('orc-payment-method');
  const notesInput = document.getElementById('orc-notes');
  const includeBrandCheckbox = document.getElementById('orc-include-brand');
  const brandHelpEl = document.getElementById('orc-brand-help');
  const subtotalDisplay = document.getElementById('orc-subtotal-display');
  const discountDisplay = document.getElementById('orc-discount-display');
  const totalDisplay = document.getElementById('orc-total-display');
  const offlineWarnEl = document.getElementById('orc-offline-warn');
  const generateBtn = document.getElementById('orc-generate-btn');
  const resetBtn = document.getElementById('orc-reset-btn');

  // Controles de Versão Grátis / Pro
  const planBadgeEl = document.getElementById('orc-plan-badge');
  const unlockOpenBtn = document.getElementById('orc-unlock-open-btn');
  const lockResetBtn = document.getElementById('orc-lock-reset-btn');
  const proPanelEl = document.getElementById('orc-pro-panel');
  const proStatusPill = document.getElementById('orc-pro-status-pill');
  const logoInput = document.getElementById('orc-logo-input');
  const logoPreview = document.getElementById('orc-logo-preview');
  const logoClearBtn = document.getElementById('orc-logo-clear-btn');
  const colorPrimaryInput = document.getElementById('orc-color-primary');
  const colorSecondaryInput = document.getElementById('orc-color-secondary');

  // Modal de licença
  const licenseModal = document.getElementById('orc-license-modal');
  const licenseInput = document.getElementById('orc-license-input');
  const licenseErr = document.getElementById('orc-license-error');
  const licenseSubmitBtn = document.getElementById('orc-license-submit');
  const licenseCancelBtn = document.getElementById('orc-license-cancel');

  // Paleta oficial F2 APPS (Manual da Marca)
  const F2_DARK_BLUE = [23, 26, 59];     // #171A3B
  const F2_GREEN_MAIN = [0, 201, 167];   // #00C9A7
  const F2_GREEN_SOFT = [127, 198, 164]; // #7FC6A4
  const F2_YELLOW_SOFT = [244, 220, 76]; // #F4DC4C
  const F2_GRAY_MUTED = [126, 134, 157]; // #7E869D

  // Estado em memória (nunca salvo em PGlite / localStorage / banco)
  let quoteMode = 'simples'; // 'simples' | 'completo'
  let items = [];
  let nextItemId = 1;
  let discountType = 'percent'; // 'percent' | 'fixed'
  let isPro = false;
  let customLogo = null; // { dataUrl, format, width, height } apenas em memória
  let licenseApiPromise = null;
  let f2LogoCachePromise = null;

  function getLicenseApi() {
    if (!licenseApiPromise) {
      licenseApiPromise = import('/caixa-pratica/license-validator.js');
    }
    return licenseApiPromise;
  }

  function loadF2WhiteLogo() {
    if (f2LogoCachePromise) return f2LogoCachePromise;
    f2LogoCachePromise = new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        try {
          const cv = document.createElement('canvas');
          cv.width = img.naturalWidth || 256;
          cv.height = img.naturalHeight || 256;
          const ctx = cv.getContext('2d');
          ctx.drawImage(img, 0, 0);
          resolve({
            dataUrl: cv.toDataURL('image/png'),
            width: cv.width,
            height: cv.height,
          });
        } catch {
          resolve(null);
        }
      };
      img.onerror = () => resolve(null);
      img.src = '/assets/aistudio/Branca_92f6e2e5.png';
    });
    return f2LogoCachePromise;
  }

  function generateQuoteNumber() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    const rand = String(Math.floor(1000 + Math.random() * 9000));
    return `ORC-${y}${m}${day}-${rand}`;
  }

  function hexToRgb(hex, fallback = F2_GREEN_MAIN) {
    const clean = (hex || '').replace('#', '');
    const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
    const num = parseInt(full, 16);
    if (!Number.isFinite(num)) return fallback;
    return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
  }

  function formatBrDate(isoDate) {
    if (!isoDate || !isoDate.includes('-')) return new Date().toLocaleDateString('pt-BR');
    const [y, m, d] = isoDate.split('-').map(Number);
    return new Date(y, m - 1, d).toLocaleDateString('pt-BR');
  }

  function computeValidUntilDate(isoDate, days) {
    const base = isoDate && isoDate.includes('-')
      ? (() => {
          const [y, m, d] = isoDate.split('-').map(Number);
          return new Date(y, m - 1, d);
        })()
      : new Date();
    const safeDays = Math.max(1, parseInt(days, 10) || 15);
    base.setDate(base.getDate() + safeDays);
    return base.toLocaleDateString('pt-BR');
  }

  function slugify(str, fallback = 'cliente') {
    const clean = (str || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
    return clean || fallback;
  }

  function setQuoteMode(nextMode) {
    quoteMode = nextMode === 'completo' ? 'completo' : 'simples';
    const isSimple = quoteMode === 'simples';

    if (modeSimpleBtn) modeSimpleBtn.setAttribute('aria-pressed', String(isSimple));
    if (modeCompleteBtn) modeCompleteBtn.setAttribute('aria-pressed', String(!isSimple));

    if (proWrapperEl) proWrapperEl.hidden = isSimple;
    if (profBlockEl) profBlockEl.hidden = isSimple;
    if (clientBlockEl) clientBlockEl.hidden = isSimple;
    if (metaBlockEl) metaBlockEl.hidden = isSimple;
    if (extrasBlockEl) extrasBlockEl.hidden = isSimple;
    if (brandToggleRowEl) brandToggleRowEl.hidden = isSimple;
    if (summarySubtotalRowEl) summarySubtotalRowEl.hidden = isSimple;
    if (summaryDiscountRowEl) summaryDiscountRowEl.hidden = isSimple;

    if (itemsTitleEl) {
      itemsTitleEl.textContent = isSimple ? 'Item e valor *' : '4. Itens do orçamento *';
    }
    if (addItemBtn) {
      addItemBtn.textContent = '➕ Adicionar item';
    }
    if (resetBtn) {
      resetBtn.textContent = isSimple ? '🔄 Limpar' : '🔄 Novo orçamento';
    }

    itemsErrEl.hidden = true;
    profNameErr.hidden = true;
    profNameInput.classList.remove('cp-input-error');

    renderItems();
    computeTotals();
  }

  function applyPlanUI(activeLicense) {
    isPro = Boolean(activeLicense);
    if (isPro) {
      planBadgeEl.textContent = `Versão Pro Ativa (${activeLicense.displayId}) · Marca personalizada liberada`;
      unlockOpenBtn.hidden = true;
      lockResetBtn.hidden = false;
      proPanelEl.dataset.locked = 'false';
      proStatusPill.textContent = 'ATIVO';
      logoInput.disabled = false;
      colorPrimaryInput.disabled = false;
      colorSecondaryInput.disabled = false;
      includeBrandCheckbox.disabled = false;
      brandHelpEl.textContent = 'Versão Pro ativa: você pode desmarcar para gerar PDF sem marca F2APPS.';
    } else {
      planBadgeEl.textContent = 'Versão Grátis · Marca F2APPS inclusa';
      unlockOpenBtn.hidden = false;
      lockResetBtn.hidden = true;
      proPanelEl.dataset.locked = 'true';
      proStatusPill.textContent = 'BLOQUEADO NO GRÁTIS';
      logoInput.disabled = true;
      colorPrimaryInput.disabled = true;
      colorSecondaryInput.disabled = true;
      colorPrimaryInput.value = '#00C9A7';
      colorSecondaryInput.value = '#171A3B';
      customLogo = null;
      logoPreview.hidden = true;
      logoPreview.removeAttribute('src');
      logoClearBtn.hidden = true;
      logoInput.value = '';
      includeBrandCheckbox.checked = true;
      includeBrandCheckbox.disabled = true;
      brandHelpEl.textContent = 'Obrigatório na versão grátis (desmarcável na versão Pro).';
    }
  }

  function computeTotals() {
    const isSimple = quoteMode === 'simples';
    let subtotal = 0;

    for (const item of items) {
      const q = isSimple ? 1 : parseFloat(item.qty);
      const u = parseFloat(item.unit);
      if (Number.isFinite(q) && q > 0 && Number.isFinite(u) && u > 0) {
        subtotal += q * u;
      }
    }

    let discountAmount = 0;
    if (!isSimple) {
      const rawDiscount = Math.max(0, parseFloat(discountValInput.value) || 0);
      if (discountType === 'percent') {
        const pct = Math.min(100, rawDiscount);
        discountAmount = subtotal * (pct / 100);
      } else {
        discountAmount = Math.min(subtotal, rawDiscount);
      }
    }

    const total = Math.max(0, subtotal - discountAmount);
    subtotalDisplay.textContent = brlFormatter.format(subtotal);
    discountDisplay.textContent = `- ${brlFormatter.format(discountAmount)}`;
    totalDisplay.textContent = brlFormatter.format(total);

    return { subtotal, discountAmount, total };
  }

  function renderItems() {
    const isSimple = quoteMode === 'simples';
    itemsListEl.innerHTML = '';

    for (const item of items) {
      const row = document.createElement('div');
      row.className = isSimple ? 'cp-orcamento-item-row is-simple' : 'cp-orcamento-item-row';
      row.dataset.itemId = String(item.id);

      // Item / Descrição
      const descField = document.createElement('div');
      descField.className = 'cp-field';
      const descLabel = document.createElement('label');
      descLabel.className = 'cp-label';
      descLabel.htmlFor = `orc-item-desc-${item.id}`;
      descLabel.textContent = isSimple ? 'Item' : 'Descrição do item';
      const descInput = document.createElement('input');
      descInput.id = `orc-item-desc-${item.id}`;
      descInput.type = 'text';
      descInput.className = 'cp-input';
      descInput.placeholder = isSimple
        ? 'Ex.: Produto, peça ou serviço'
        : 'Ex.: Produto, instalação ou entrega';
      descInput.value = item.desc;
      descField.append(descLabel, descInput);

      descInput.addEventListener('input', () => {
        item.desc = descInput.value;
        descInput.classList.remove('cp-input-error');
        itemsErrEl.hidden = true;
      });

      // Valor (Unitário no Completo / Valor único no Simples)
      const unitField = document.createElement('div');
      unitField.className = 'cp-field';
      const unitLabel = document.createElement('label');
      unitLabel.className = 'cp-label';
      unitLabel.htmlFor = `orc-item-unit-${item.id}`;
      unitLabel.textContent = isSimple ? 'Valor (R$)' : 'Unitário (R$)';
      const unitInput = document.createElement('input');
      unitInput.id = `orc-item-unit-${item.id}`;
      unitInput.type = 'number';
      unitInput.min = '0.01';
      unitInput.step = '0.01';
      unitInput.inputMode = 'decimal';
      unitInput.placeholder = '0,00';
      unitInput.className = 'cp-input';
      unitInput.value = item.unit;
      unitField.append(unitLabel, unitInput);

      // Remover
      const removeBtn = document.createElement('button');
      removeBtn.type = 'button';
      removeBtn.className = 'cp-secondary-btn';
      removeBtn.style.minHeight = '44px';
      removeBtn.style.padding = '8px 12px';
      removeBtn.textContent = '🗑️ Remover';
      removeBtn.setAttribute('aria-label', 'Remover item');

      removeBtn.addEventListener('click', () => {
        if (items.length <= 1) {
          itemsErrEl.textContent = 'O orçamento precisa ter pelo menos 1 item.';
          itemsErrEl.hidden = false;
          return;
        }
        items = items.filter((entry) => entry.id !== item.id);
        itemsErrEl.hidden = true;
        renderItems();
        computeTotals();
      });

      if (isSimple) {
        unitInput.addEventListener('input', () => {
          item.unit = unitInput.value;
          unitInput.classList.remove('cp-input-error');
          itemsErrEl.hidden = true;
          computeTotals();
        });

        row.append(descField, unitField, removeBtn);
      } else {
        // Quantidade
        const qtyField = document.createElement('div');
        qtyField.className = 'cp-field';
        const qtyLabel = document.createElement('label');
        qtyLabel.className = 'cp-label';
        qtyLabel.htmlFor = `orc-item-qty-${item.id}`;
        qtyLabel.textContent = 'Qtd';
        const qtyInput = document.createElement('input');
        qtyInput.id = `orc-item-qty-${item.id}`;
        qtyInput.type = 'number';
        qtyInput.min = '0.01';
        qtyInput.step = 'any';
        qtyInput.inputMode = 'decimal';
        qtyInput.className = 'cp-input';
        qtyInput.value = String(item.qty);
        qtyField.append(qtyLabel, qtyInput);

        // Subtotal linha
        const subField = document.createElement('div');
        subField.className = 'cp-field';
        const subLabel = document.createElement('span');
        subLabel.className = 'cp-label';
        subLabel.textContent = 'Subtotal';
        const subVal = document.createElement('div');
        subVal.className = 'cp-orcamento-line-sub';
        const qNum = parseFloat(item.qty);
        const uNum = parseFloat(item.unit);
        subVal.textContent = brlFormatter.format(
          Number.isFinite(qNum) && qNum > 0 && Number.isFinite(uNum) && uNum > 0 ? qNum * uNum : 0
        );
        subField.append(subLabel, subVal);

        const refreshLine = () => {
          const q = parseFloat(qtyInput.value);
          const u = parseFloat(unitInput.value);
          subVal.textContent = brlFormatter.format(
            Number.isFinite(q) && q > 0 && Number.isFinite(u) && u > 0 ? q * u : 0
          );
          computeTotals();
        };

        qtyInput.addEventListener('input', () => {
          item.qty = qtyInput.value;
          qtyInput.classList.remove('cp-input-error');
          itemsErrEl.hidden = true;
          refreshLine();
        });

        unitInput.addEventListener('input', () => {
          item.unit = unitInput.value;
          unitInput.classList.remove('cp-input-error');
          itemsErrEl.hidden = true;
          refreshLine();
        });

        row.append(descField, qtyField, unitField, subField, removeBtn);
      }

      itemsListEl.appendChild(row);
    }
  }

  function addEmptyItem() {
    items.push({ id: nextItemId++, desc: '', qty: '1', unit: '' });
    renderItems();
    computeTotals();
  }

  function resetQuoteForm() {
    form.reset();
    profNameInput.classList.remove('cp-input-error');
    profNameErr.hidden = true;
    itemsErrEl.hidden = true;
    offlineWarnEl.hidden = true;

    numberInput.value = generateQuoteNumber();
    dateInput.value = getLocalDateKey();
    validityInput.value = '15';
    discountType = 'percent';
    document.querySelectorAll('[data-orc-discount-type]').forEach((b) => {
      const active = b.dataset.orcDiscountType === 'percent';
      b.classList.toggle('active', active);
      b.setAttribute('aria-pressed', String(active));
    });
    discountValInput.value = '0';

    customLogo = null;
    logoPreview.hidden = true;
    logoPreview.removeAttribute('src');
    logoClearBtn.hidden = true;
    logoInput.value = '';
    if (!isPro) {
      includeBrandCheckbox.checked = true;
    }

    items = [{ id: nextItemId++, desc: '', qty: '1', unit: '' }];
    renderItems();
    computeTotals();
  }

  // Eventos de UI
  if (modeSimpleBtn) {
    modeSimpleBtn.addEventListener('click', () => setQuoteMode('simples'));
  }
  if (modeCompleteBtn) {
    modeCompleteBtn.addEventListener('click', () => setQuoteMode('completo'));
  }

  addItemBtn.addEventListener('click', addEmptyItem);
  resetBtn.addEventListener('click', () => {
    resetQuoteForm();
    showToast('Formulário limpo em memória.');
  });

  profNameInput.addEventListener('input', () => {
    profNameInput.classList.remove('cp-input-error');
    profNameErr.hidden = true;
  });

  document.querySelectorAll('[data-orc-discount-type]').forEach((btn) => {
    btn.addEventListener('click', () => {
      discountType = btn.dataset.orcDiscountType === 'fixed' ? 'fixed' : 'percent';
      document.querySelectorAll('[data-orc-discount-type]').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      computeTotals();
    });
  });

  discountValInput.addEventListener('input', computeTotals);

  // Upload de logo (apenas em memória via FileReader, nunca enviado nem persistido)
  logoInput.addEventListener('change', () => {
    if (!isPro) return;
    const file = logoInput.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      showToast('Selecione um arquivo de imagem válido (PNG, JPG ou WebP).', 'error');
      logoInput.value = '';
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      showToast('A logo deve ter no máximo 2 MB.', 'error');
      logoInput.value = '';
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result || '');
      const probe = new Image();
      probe.onload = () => {
        const isJpeg = file.type === 'image/jpeg';
        if (file.type === 'image/webp') {
          const cv = document.createElement('canvas');
          cv.width = probe.naturalWidth;
          cv.height = probe.naturalHeight;
          const ctx = cv.getContext('2d');
          ctx.drawImage(probe, 0, 0);
          customLogo = {
            dataUrl: cv.toDataURL('image/png'),
            format: 'PNG',
            width: probe.naturalWidth,
            height: probe.naturalHeight,
          };
        } else {
          customLogo = {
            dataUrl,
            format: isJpeg ? 'JPEG' : 'PNG',
            width: probe.naturalWidth,
            height: probe.naturalHeight,
          };
        }
        logoPreview.src = customLogo.dataUrl;
        logoPreview.hidden = false;
        logoClearBtn.hidden = false;
      };
      probe.src = dataUrl;
    };
    reader.readAsDataURL(file);
  });

  logoClearBtn.addEventListener('click', () => {
    customLogo = null;
    logoPreview.hidden = true;
    logoPreview.removeAttribute('src');
    logoClearBtn.hidden = true;
    logoInput.value = '';
  });

  // Fluxo do Modal de Licença Pro
  unlockOpenBtn.addEventListener('click', () => {
    licenseErr.hidden = true;
    licenseInput.value = '';
    licenseModal.hidden = false;
    licenseInput.focus();
  });

  licenseCancelBtn.addEventListener('click', () => {
    licenseModal.hidden = true;
  });

  licenseSubmitBtn.addEventListener('click', async () => {
    licenseErr.hidden = true;
    licenseSubmitBtn.disabled = true;
    try {
      const api = await getLicenseApi();
      const res = await api.activateLicense(licenseInput.value);
      if (!res.valid) {
        licenseErr.textContent = res.reason || 'Chave inválida.';
        licenseErr.hidden = false;
        return;
      }
      applyPlanUI({ ...res.record, displayId: res.displayId });
      licenseModal.hidden = true;
      showToast('Versão Pro desbloqueada neste navegador!');
    } finally {
      licenseSubmitBtn.disabled = false;
    }
  });

  lockResetBtn.addEventListener('click', async () => {
    const api = await getLicenseApi();
    await api.deactivateLicense();
    applyPlanUI(null);
    showToast('Licença removida deste dispositivo.');
  });

  function validateQuoteForm() {
    const isSimple = quoteMode === 'simples';
    let valid = true;

    if (!isSimple) {
      if (!profNameInput.value.trim()) {
        profNameInput.classList.add('cp-input-error');
        profNameErr.textContent = 'Informe o nome do profissional ou empresa.';
        profNameErr.hidden = false;
        valid = false;
      } else {
        profNameInput.classList.remove('cp-input-error');
        profNameErr.hidden = true;
      }
    }

    if (items.length === 0) {
      itemsErrEl.textContent = 'Adicione pelo menos 1 item ao orçamento.';
      itemsErrEl.hidden = false;
      valid = false;
    } else {
      let itemIssue = '';
      for (const item of items) {
        const descEl = document.getElementById(`orc-item-desc-${item.id}`);
        const qtyEl = document.getElementById(`orc-item-qty-${item.id}`);
        const unitEl = document.getElementById(`orc-item-unit-${item.id}`);
        const q = isSimple ? 1 : parseFloat(item.qty);
        const u = parseFloat(item.unit);

        if (!item.desc.trim()) {
          descEl?.classList.add('cp-input-error');
          itemIssue = isSimple
            ? 'Informe o nome de todos os itens.'
            : 'Preencha a descrição de todos os itens.';
          valid = false;
        }
        if (!isSimple && (!Number.isFinite(q) || q <= 0)) {
          qtyEl?.classList.add('cp-input-error');
          itemIssue = itemIssue || 'Quantidade e valor unitário devem ser maiores que zero.';
          valid = false;
        }
        if (!Number.isFinite(u) || u <= 0) {
          unitEl?.classList.add('cp-input-error');
          itemIssue = itemIssue || (isSimple
            ? 'Informe um valor maior que zero para cada item.'
            : 'Quantidade e valor unitário devem ser maiores que zero.');
          valid = false;
        }
      }
      if (itemIssue) {
        itemsErrEl.textContent = itemIssue;
        itemsErrEl.hidden = false;
      } else {
        itemsErrEl.hidden = true;
      }
    }

    return valid;
  }

  function createLocalQrDataUrl(targetUrl) {
    if (typeof window.qrcode !== 'function') return null;
    try {
      const qr = window.qrcode(0, 'M');
      qr.addData(targetUrl);
      qr.make();
      return qr.createDataURL(3, 1);
    } catch {
      return null;
    }
  }

  function drawHeaderBand(doc, { f2Logo, useProIdentity }) {
    // Qualquer orçamento gerado sai do Verde (#00C9A7) e vai para o Azul Escuro F2 APPS (#171A3B)
    const startRgb = F2_GREEN_MAIN;
    const endRgb = F2_DARK_BLUE;
    const steps = 56;
    const bandW = 210;
    const bandH = 28;
    const sliceW = bandW / steps;

    for (let i = 0; i < steps; i += 1) {
      const t = i / (steps - 1);
      const r = Math.round(startRgb[0] + (endRgb[0] - startRgb[0]) * t);
      const g = Math.round(startRgb[1] + (endRgb[1] - startRgb[1]) * t);
      const b = Math.round(startRgb[2] + (endRgb[2] - startRgb[2]) * t);
      doc.setFillColor(r, g, b);
      doc.rect(i * sliceW, 0, sliceW + 0.35, bandH, 'F');
    }

    // Assinatura geométrica do Manual da Marca F2 APPS (traços sutis em Verde Claro e Amarelo Suave)
    doc.setDrawColor(...F2_GREEN_SOFT);
    doc.setLineWidth(0.35);
    doc.line(156, 3.2, 202, 3.2);
    doc.line(202, 3.2, 202, 24.5);

    doc.setDrawColor(...F2_YELLOW_SOFT);
    doc.setLineWidth(0.35);
    doc.line(164, 24.8, 198, 24.8);
    doc.line(158, 6.2, 158, 21.5);

    // Faixa dupla F2 APPS logo abaixo do cabeçalho (Verde Claro + Amarelo Suave)
    doc.setFillColor(...F2_GREEN_SOFT);
    doc.rect(0, bandH, 138, 1.6, 'F');
    doc.setFillColor(...F2_YELLOW_SOFT);
    doc.rect(138, bandH, 72, 1.6, 'F');

    if (useProIdentity && customLogo) {
      const maxLogoW = 34;
      const maxLogoH = 16;
      const ratio = Math.min(maxLogoW / customLogo.width, maxLogoH / customLogo.height);
      const drawW = customLogo.width * ratio;
      const drawH = customLogo.height * ratio;
      doc.setFillColor(255, 255, 255);
      doc.roundedRect(20, 5, drawW + 4, 18, 2, 2, 'F');
      doc.addImage(
        customLogo.dataUrl,
        customLogo.format,
        22,
        5 + (18 - drawH) / 2,
        drawW,
        drawH
      );

      doc.setTextColor(255, 255, 255);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(14);
      doc.text(profNameInput.value.trim(), 20 + drawW + 10, 14);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      doc.text('Proposta Comercial / Orçamento', 20 + drawW + 10, 19.5);
    } else if (useProIdentity) {
      doc.setTextColor(255, 255, 255);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(17);
      doc.text(profNameInput.value.trim(), 20, 14);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9.5);
      doc.text('Orçamento Comercial', 20, 20.5);
    } else {
      // Identidade oficial F2 APPS
      doc.setTextColor(255, 255, 255);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(16.5);
      doc.text('F2 APPS · Soluções para Negócios', 20, 13);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(232, 245, 240);
      doc.text('Micro e macro soluções para o dia a dia  |  CaixaPrática', 20, 19.5);

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.5);
      doc.setTextColor(...F2_YELLOW_SOFT);
      doc.text('f2apps.com  ·  @f2.apps', 20, 24.3);
    }

    // Logo oficial branca F2 APPS posicionada sobre o lado azul escuro (#171A3B)
    const shouldShowF2Mark = !useProIdentity || includeBrandCheckbox.checked;
    if (shouldShowF2Mark && f2Logo) {
      const targetH = 16;
      const ratio = targetH / f2Logo.height;
      const targetW = f2Logo.width * ratio;
      const logoX = Math.min(190 - targetW, 188 - targetW);
      doc.addImage(f2Logo.dataUrl, 'PNG', logoX, 6, targetW, targetH);
    }
  }

  function drawF2Footer(doc, { includeF2Footer, validUntilBr, isSimple, qrDataUrl }) {
    const totalPages = doc.getNumberOfPages();
    for (let pageIdx = 1; pageIdx <= totalPages; pageIdx += 1) {
      doc.setPage(pageIdx);

      // Linha superior do rodapé com detalhe nas cores F2 APPS
      doc.setFillColor(...F2_GREEN_SOFT);
      doc.rect(20, 271.5, 110, 0.7, 'F');
      doc.setFillColor(...F2_YELLOW_SOFT);
      doc.rect(130, 271.5, 60, 0.7, 'F');

      if (includeF2Footer) {
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(8.8);
        doc.setTextColor(...F2_DARK_BLUE);
        doc.text('F2 APPS — Soluções para Negócios', 20, 277.5);

        doc.setFont('helvetica', 'normal');
        doc.setFontSize(8);
        doc.setTextColor(...F2_GRAY_MUTED);
        doc.text('Micro e macro soluções para o dia a dia  ·  f2apps.com  ·  @f2.apps', 20, 282.2);

        const bottomNote = isSimple
          ? 'Documento gerado 100% no navegador com CaixaPrática (nenhum dado enviado a servidores)'
          : `Orçamento válido até ${validUntilBr}  ·  Gerado localmente com CaixaPrática`;
        doc.text(bottomNote, 20, 286.8);

        if (qrDataUrl) {
          doc.addImage(qrDataUrl, 'GIF', 176, 274.5, 14, 14);
        }
        if (totalPages > 1) {
          doc.text(`Página ${pageIdx} de ${totalPages}`, qrDataUrl ? 172 : 190, 277.5, {
            align: 'right',
          });
        }
      } else {
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(8.2);
        doc.setTextColor(...F2_GRAY_MUTED);
        const footerPro = [profNameInput.value.trim(), profPhoneInput.value.trim()]
          .filter(Boolean)
          .join(' · ');
        doc.text(footerPro, 20, 278.5);
        doc.text(`Orçamento válido até ${validUntilBr}`, 20, 284);
        if (totalPages > 1) {
          doc.text(`Página ${pageIdx} de ${totalPages}`, 190, 278.5, { align: 'right' });
        }
      }
    }
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!validateQuoteForm()) {
      showToast('Verifique os campos obrigatórios destacados.', 'error');
      return;
    }

    const isSimple = quoteMode === 'simples';
    offlineWarnEl.hidden = true;
    generateBtn.disabled = true;
    const originalBtnLabel = generateBtn.textContent;
    generateBtn.textContent = '⏳ Gerando PDF...';

    const useProIdentity = !isSimple && isPro;
    const includeF2Footer = isSimple ? true : (isPro ? includeBrandCheckbox.checked : true);

    try {
      const [_, __, f2Logo] = await Promise.all([
        loadExternalScript('https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js'),
        includeF2Footer
          ? loadExternalScript('https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.min.js').catch(
              () => null
            )
          : Promise.resolve(null),
        loadF2WhiteLogo(),
      ]);

      if (!window.jspdf || typeof window.jspdf.jsPDF !== 'function') {
        throw new Error('jsPDF indisponível.');
      }

      const { jsPDF } = window.jspdf;
      const doc = new jsPDF({ unit: 'mm', format: 'a4', orientation: 'portrait' });

      const accentRgb = useProIdentity ? hexToRgb(colorPrimaryInput.value, F2_GREEN_MAIN) : F2_GREEN_MAIN;
      const darkRgb = F2_DARK_BLUE;
      const mutedRgb = F2_GRAY_MUTED;

      drawHeaderBand(doc, { f2Logo, useProIdentity });

      const emissionBr = formatBrDate(isSimple ? getLocalDateKey() : dateInput.value);
      const qrDataUrl = includeF2Footer ? createLocalQrDataUrl('https://f2apps.com') : null;

      if (isSimple) {
        // ============================================================
        // MODO SIMPLES: Só Serviço(s) e Valor(es) + Identidade F2 APPS
        // ============================================================
        let y = 37;
        doc.setFillColor(244, 246, 250);
        doc.setDrawColor(220, 224, 232);
        doc.roundedRect(20, y, 170, 16, 2.5, 2.5, 'FD');

        // Detalhe lateral verde claro F2 APPS
        doc.setFillColor(...F2_GREEN_SOFT);
        doc.rect(20, y, 2.6, 16, 'F');

        doc.setTextColor(...darkRgb);
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(13.5);
        doc.text('ORÇAMENTO', 27, y + 7.8);

        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9);
        doc.setTextColor(...mutedRgb);
        doc.text('Documento gerado via CaixaPrática · F2 APPS', 27, y + 13);

        doc.setFont('helvetica', 'bold');
        doc.setFontSize(9.5);
        doc.setTextColor(...darkRgb);
        doc.text(`Emitido em ${emissionBr}`, 185, y + 9.5, { align: 'right' });

        y += 23;

        function drawSimpleTableHeader(posY) {
          doc.setFillColor(...darkRgb);
          doc.rect(20, posY, 170, 9.5, 'F');
          doc.setTextColor(255, 255, 255);
          doc.setFont('helvetica', 'bold');
          doc.setFontSize(9.2);
          doc.text('#', 24, posY + 6.2);
          doc.text('Item', 34, posY + 6.2);
          doc.text('Valor', 186, posY + 6.2, { align: 'right' });
          return posY + 9.5;
        }

        y = drawSimpleTableHeader(y);

        items.forEach((item, index) => {
          const descLines = doc.splitTextToSize(item.desc.trim(), 114);
          const rowH = Math.max(9.5, descLines.length * 4.8 + 4.2);

          if (y + rowH > 250) {
            doc.addPage();
            y = 22;
            y = drawSimpleTableHeader(y);
          }

          if (index % 2 === 1) {
            doc.setFillColor(248, 250, 252);
            doc.rect(20, y, 170, rowH, 'F');
          }
          doc.setDrawColor(230, 234, 240);
          doc.line(20, y + rowH, 190, y + rowH);

          const u = parseFloat(item.unit);
          doc.setFont('helvetica', 'normal');
          doc.setFontSize(9.5);
          doc.setTextColor(...mutedRgb);
          doc.text(String(index + 1), 24, y + 6);

          doc.setTextColor(...darkRgb);
          doc.text(descLines, 34, y + 6);

          doc.setFont('helvetica', 'bold');
          doc.text(brlFormatter.format(u), 186, y + 6, { align: 'right' });

          y += rowH;
        });

        y += 10;
        if (y + 24 > 264) {
          doc.addPage();
          y = 24;
        }

        const { total } = computeTotals();

        // Card de Total com paleta oficial F2 APPS
        doc.setFillColor(244, 246, 250);
        doc.setDrawColor(...darkRgb);
        doc.roundedRect(108, y, 82, 20, 2.5, 2.5, 'FD');

        doc.setFillColor(...F2_GREEN_SOFT);
        doc.rect(108, y, 52, 1.5, 'F');
        doc.setFillColor(...F2_YELLOW_SOFT);
        doc.rect(160, y, 30, 1.5, 'F');

        doc.setFont('helvetica', 'bold');
        doc.setFontSize(9.5);
        doc.setTextColor(...mutedRgb);
        doc.text('VALOR TOTAL', 113, y + 8.5);

        doc.setFontSize(13.5);
        doc.setTextColor(...darkRgb);
        doc.text(brlFormatter.format(total), 185, y + 14.5, { align: 'right' });

        drawF2Footer(doc, {
          includeF2Footer: true,
          validUntilBr: emissionBr,
          isSimple: true,
          qrDataUrl,
        });

        const firstItemSlug = slugify(items[0]?.desc, 'item');
        const dateTag = getLocalDateKey().replace(/-/g, '');
        doc.save(`orcamento-simples-${dateTag}-${firstItemSlug}.pdf`);
      } else {
        // ============================================================
        // MODO COMPLETO: Profissional, Cliente, Qtd, Desconto e Notas
        // ============================================================
        const quoteNumber = (numberInput.value || generateQuoteNumber()).trim();
        const validDays = Math.max(1, parseInt(validityInput.value, 10) || 15);
        const validUntilBr = computeValidUntilDate(dateInput.value, validDays);

        let y = 36;
        doc.setFillColor(244, 246, 250);
        doc.setDrawColor(220, 224, 232);
        doc.roundedRect(20, y, 170, 17, 2.5, 2.5, 'FD');

        // Barra lateral nas cores da F2 APPS
        doc.setFillColor(...F2_GREEN_SOFT);
        doc.rect(20, y, 2.6, 17, 'F');

        doc.setTextColor(...darkRgb);
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(13);
        doc.text(`ORÇAMENTO Nº ${quoteNumber}`, 26.5, y + 7.5);

        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9.2);
        doc.setTextColor(...mutedRgb);
        doc.text(`Emissão: ${emissionBr}   |   Validade: ${validDays} dias (até ${validUntilBr})`, 26.5, y + 13.5);

        y += 24;

        // Coluna esquerda: Profissional | Coluna direita: Cliente
        const profLines = [profNameInput.value.trim()];
        if (profPhoneInput.value.trim()) profLines.push(`Tel/WhatsApp: ${profPhoneInput.value.trim()}`);
        if (profEmailInput.value.trim()) profLines.push(`E-mail: ${profEmailInput.value.trim()}`);
        if (profCityInput.value.trim()) profLines.push(`Cidade: ${profCityInput.value.trim()}`);

        const clientLines = [clientNameInput.value.trim() || 'Cliente não informado'];
        if (clientContactInput.value.trim()) clientLines.push(`Contato: ${clientContactInput.value.trim()}`);

        doc.setFont('helvetica', 'bold');
        doc.setFontSize(8.5);
        doc.setTextColor(...accentRgb);
        doc.text('DE (PROFISSIONAL)', 20, y);
        doc.text('PARA (CLIENTE)', 110, y);

        y += 4.5;
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9.5);
        doc.setTextColor(...darkRgb);

        let profY = y;
        for (const line of profLines) {
          const wrapped = doc.splitTextToSize(line, 80);
          doc.text(wrapped, 20, profY);
          profY += wrapped.length * 4.5;
        }

        let clientY = y;
        for (const line of clientLines) {
          const wrapped = doc.splitTextToSize(line, 80);
          doc.text(wrapped, 110, clientY);
          clientY += wrapped.length * 4.5;
        }

        y = Math.max(profY, clientY) + 7;

        function drawTableHeader(posY) {
          doc.setFillColor(...darkRgb);
          doc.rect(20, posY, 170, 8.5, 'F');
          doc.setTextColor(255, 255, 255);
          doc.setFont('helvetica', 'bold');
          doc.setFontSize(8.8);
          doc.text('#', 23, posY + 5.7);
          doc.text('Descrição', 32, posY + 5.7);
          doc.text('Qtd', 124, posY + 5.7, { align: 'right' });
          doc.text('Unit.', 154, posY + 5.7, { align: 'right' });
          doc.text('Subtotal', 187, posY + 5.7, { align: 'right' });
          return posY + 8.5;
        }

        y = drawTableHeader(y);

        items.forEach((item, index) => {
          const descLines = doc.splitTextToSize(item.desc.trim(), 78);
          const rowH = Math.max(8, descLines.length * 4.5 + 3.5);

          if (y + rowH > 256) {
            doc.addPage();
            y = 20;
            y = drawTableHeader(y);
          }

          if (index % 2 === 1) {
            doc.setFillColor(248, 250, 252);
            doc.rect(20, y, 170, rowH, 'F');
          }
          doc.setDrawColor(230, 234, 240);
          doc.line(20, y + rowH, 190, y + rowH);

          const q = parseFloat(item.qty);
          const u = parseFloat(item.unit);
          const lineSub = q * u;

          doc.setFont('helvetica', 'normal');
          doc.setFontSize(9);
          doc.setTextColor(...darkRgb);
          doc.text(String(index + 1), 23, y + 5.2);
          doc.text(descLines, 32, y + 5.2);
          doc.text(numFormatter.format(q), 124, y + 5.2, { align: 'right' });
          doc.text(brlFormatter.format(u), 154, y + 5.2, { align: 'right' });
          doc.setFont('helvetica', 'bold');
          doc.text(brlFormatter.format(lineSub), 187, y + 5.2, { align: 'right' });

          y += rowH;
        });

        y += 8;

        const { subtotal, discountAmount, total } = computeTotals();
        const notesText = notesInput.value.trim();
        const wrappedNotes = notesText ? doc.splitTextToSize(notesText, 162) : [];
        const neededHeight = 36 + (wrappedNotes.length > 0 ? wrappedNotes.length * 4.5 + 16 : 16);

        if (y + neededHeight > 264) {
          doc.addPage();
          y = 24;
        }

        doc.setFillColor(244, 246, 250);
        doc.setDrawColor(220, 224, 232);
        const totalsH = discountAmount > 0 ? 27 : 20;
        doc.roundedRect(114, y, 76, totalsH, 2, 2, 'FD');

        doc.setFillColor(...F2_GREEN_SOFT);
        doc.rect(114, y, 48, 1.2, 'F');
        doc.setFillColor(...F2_YELLOW_SOFT);
        doc.rect(162, y, 28, 1.2, 'F');

        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9.5);
        doc.setTextColor(...mutedRgb);
        doc.text('Subtotal:', 118, y + 7);
        doc.setTextColor(...darkRgb);
        doc.text(brlFormatter.format(subtotal), 186, y + 7, { align: 'right' });

        let totalRowY = y + 15;
        if (discountAmount > 0) {
          const rawDiscVal = parseFloat(discountValInput.value) || 0;
          const discLabel =
            discountType === 'percent' ? `Desconto (${numFormatter.format(rawDiscVal)}%):` : 'Desconto:';
          doc.setTextColor(...mutedRgb);
          doc.text(discLabel, 118, y + 13);
          doc.setTextColor(185, 28, 28);
          doc.text(`- ${brlFormatter.format(discountAmount)}`, 186, y + 13, { align: 'right' });
          totalRowY = y + 22;
        }

        doc.setFont('helvetica', 'bold');
        doc.setFontSize(11.5);
        doc.setTextColor(...darkRgb);
        doc.text('TOTAL:', 118, totalRowY);
        doc.setTextColor(...accentRgb);
        doc.text(brlFormatter.format(total), 186, totalRowY, { align: 'right' });

        y += totalsH + 9;

        doc.setFont('helvetica', 'bold');
        doc.setFontSize(9.5);
        doc.setTextColor(...darkRgb);
        doc.text(`Forma de pagamento: ${paymentSelect.value}`, 20, y);

        if (wrappedNotes.length > 0) {
          y += 6.5;
          doc.setFont('helvetica', 'bold');
          doc.setFontSize(9);
          doc.setTextColor(...mutedRgb);
          doc.text('Observações / condições:', 20, y);
          y += 4.5;
          doc.setFont('helvetica', 'normal');
          doc.setTextColor(...darkRgb);
          doc.text(wrappedNotes, 20, y);
        }

        drawF2Footer(doc, {
          includeF2Footer,
          validUntilBr,
          isSimple: false,
          qrDataUrl,
        });

        const fileNumSlug = slugify(quoteNumber, 'orcamento');
        const clientSlug = slugify(clientNameInput.value, 'cliente');
        doc.save(`orcamento-${fileNumSlug}-${clientSlug}.pdf`);
      }

      showToast('PDF gerado! Nenhum dado foi enviado.');
    } catch (err) {
      console.error('Erro ao gerar PDF:', err);
      offlineWarnEl.hidden = false;
      showToast('Conecte-se à internet uma vez para baixar o gerador de PDF.', 'error');
    } finally {
      generateBtn.disabled = false;
      generateBtn.textContent = originalBtnLabel;
    }
  });

  // Inicialização do estado em memória + verificação apenas do status de licença
  setQuoteMode('simples');
  resetQuoteForm();
  getLicenseApi()
    .then((api) => api.getActiveLicense())
    .then((active) => applyPlanUI(active))
    .catch(() => applyPlanUI(null));

  // Pré-carrega o gerador de PDF e a logo F2APPS em segundo plano para funcionar offline
  if (navigator.onLine) {
    const idleFn = window.requestIdleCallback || ((cb) => setTimeout(cb, 800));
    idleFn(() => {
      loadF2WhiteLogo().catch(() => {});
      loadExternalScript('https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js').catch(
        () => {}
      );
      loadExternalScript(
        'https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.min.js'
      ).catch(() => {});
    });
  }
}

/* ------------------------------------------------------------
   MICRO-APP 9: CALCULADORA DE IMC (APENAS EM MEMÓRIA)
   ------------------------------------------------------------ */
function setupCalculadoraImc() {
  const form = document.getElementById('imc-form');
  if (!form) return;

  const weightInput = document.getElementById('imc-weight');
  const heightInput = document.getElementById('imc-height');
  const heightLabel = document.getElementById('imc-height-label');
  const weightErr = document.getElementById('imc-weight-err');
  const heightErr = document.getElementById('imc-height-err');
  const ageInput = document.getElementById('imc-age');
  const sexSelect = document.getElementById('imc-sex');
  const resultCard = document.getElementById('imc-result-card');
  const imcValueEl = document.getElementById('imc-value');
  const categoryBadge = document.getElementById('imc-category-badge');
  const healthyRangeEl = document.getElementById('imc-healthy-range');
  const formulaDisplayEl = document.getElementById('imc-formula-display');
  const contextNoteEl = document.getElementById('imc-context-note');
  const markerPin = document.getElementById('imc-marker-pin');
  const copyBtn = document.getElementById('imc-copy-btn');

  let heightUnit = 'cm'; // 'cm' | 'm'
  let lastImcSummary = '';

  const oneDecFormatter = new Intl.NumberFormat('pt-BR', {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });

  function classifyImc(imc) {
    if (imc < 18.5) {
      return {
        level: 'under',
        label: 'Abaixo do peso',
        badgeBg: 'rgba(56, 189, 248, 0.2)',
        badgeColor: '#7dd3fc',
      };
    }
    if (imc < 25) {
      return {
        level: 'normal',
        label: 'Peso normal',
        badgeBg: 'rgba(16, 185, 129, 0.2)',
        badgeColor: '#6ee7b7',
      };
    }
    if (imc < 30) {
      return {
        level: 'over',
        label: 'Sobrepeso',
        badgeBg: 'rgba(234, 179, 8, 0.2)',
        badgeColor: '#fde047',
      };
    }
    if (imc < 35) {
      return {
        level: 'ob1',
        label: 'Obesidade Grau I',
        badgeBg: 'rgba(249, 115, 22, 0.22)',
        badgeColor: '#fdba74',
      };
    }
    if (imc < 40) {
      return {
        level: 'ob2',
        label: 'Obesidade Grau II',
        badgeBg: 'rgba(239, 68, 68, 0.22)',
        badgeColor: '#fca5a5',
      };
    }
    return {
      level: 'ob3',
      label: 'Obesidade Grau III',
      badgeBg: 'rgba(220, 38, 38, 0.28)',
      badgeColor: '#fecaca',
    };
  }

  function computeScalePercent(imc) {
    if (imc <= 12) return 0;
    if (imc < 18.5) return ((imc - 12) / 6.5) * 19.7;
    if (imc < 25) return 19.7 + ((imc - 18.5) / 6.5) * 19.7;
    if (imc < 30) return 39.4 + ((imc - 25) / 5) * 15.15;
    if (imc < 35) return 54.55 + ((imc - 30) / 5) * 15.15;
    if (imc < 40) return 69.7 + ((imc - 35) / 5) * 15.15;
    return 84.85 + Math.min(1, (imc - 40) / 5) * 15.15;
  }

  document.querySelectorAll('[data-imc-unit]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextUnit = btn.dataset.imcUnit === 'm' ? 'm' : 'cm';
      if (nextUnit === heightUnit) return;

      const currentVal = parseFloat(heightInput.value);
      if (Number.isFinite(currentVal) && currentVal > 0) {
        if (nextUnit === 'm' && currentVal > 3) {
          heightInput.value = (currentVal / 100).toFixed(2);
        } else if (nextUnit === 'cm' && currentVal <= 3) {
          heightInput.value = String(Math.round(currentVal * 100));
        }
      }

      heightUnit = nextUnit;
      heightLabel.textContent = heightUnit === 'cm' ? 'Altura (cm)' : 'Altura (m)';
      heightInput.placeholder = heightUnit === 'cm' ? 'Ex.: 175' : 'Ex.: 1.75';

      document.querySelectorAll('[data-imc-unit]').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      heightErr.hidden = true;
      heightInput.classList.remove('cp-input-error');
    });
  });

  weightInput.addEventListener('input', () => {
    weightInput.classList.remove('cp-input-error');
    weightErr.hidden = true;
  });

  heightInput.addEventListener('input', () => {
    heightInput.classList.remove('cp-input-error');
    heightErr.hidden = true;
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const weight = parseFloat(weightInput.value);
    const rawHeight = parseFloat(heightInput.value);

    let hasError = false;
    if (!Number.isFinite(weight) || weight <= 0 || weight > 500) {
      weightInput.classList.add('cp-input-error');
      weightErr.textContent = 'Informe um peso válido em kg (ex.: 72).';
      weightErr.hidden = false;
      hasError = true;
    }

    const heightM = heightUnit === 'cm' ? rawHeight / 100 : rawHeight;
    if (!Number.isFinite(heightM) || heightM < 0.4 || heightM > 2.6) {
      heightInput.classList.add('cp-input-error');
      heightErr.textContent =
        heightUnit === 'cm'
          ? 'Informe uma altura válida em centímetros (ex.: 175).'
          : 'Informe uma altura válida em metros (ex.: 1.75).';
      heightErr.hidden = false;
      hasError = true;
    }

    if (hasError) return;

    const imc = weight / (heightM * heightM);
    const info = classifyImc(imc);
    const minKg = 18.5 * heightM * heightM;
    const maxKg = 24.9 * heightM * heightM;

    resultCard.dataset.level = info.level;
    imcValueEl.textContent = oneDecFormatter.format(imc);
    categoryBadge.textContent = info.label;

    healthyRangeEl.textContent = `${oneDecFormatter.format(minKg)} kg – ${oneDecFormatter.format(maxKg)} kg`;
    formulaDisplayEl.textContent = `${oneDecFormatter.format(weight)} ÷ ${numFormatter.format(heightM)}²`;
    markerPin.style.left = `${computeScalePercent(imc).toFixed(2)}%`;

    const age = parseInt(ageInput.value, 10);
    const sex = sexSelect.value;
    const notes = [];
    if (Number.isInteger(age) && age > 0) {
      if (age < 18) {
        notes.push('Para menores de 18 anos, a avaliação ideal usa curvas de percentil pediátricas por idade e sexo.');
      } else if (age >= 60) {
        notes.push('Para pessoas com 60 anos ou mais, alguns protocolos clínicos adotam faixa eutrófica entre 22 e 27 kg/m².');
      }
    }
    if (sex) {
      notes.push(`Contexto informado: ${sex}. O cálculo considera massa total sem diferenciar músculo e gordura.`);
    }

    if (notes.length > 0) {
      contextNoteEl.textContent = notes.join(' ');
      contextNoteEl.hidden = false;
    } else {
      contextNoteEl.hidden = true;
    }

    lastImcSummary = `IMC: ${oneDecFormatter.format(imc)} (${info.label}) | Peso: ${oneDecFormatter.format(weight)} kg | Altura: ${numFormatter.format(heightM)} m | Faixa saudável: ${oneDecFormatter.format(minKg)} kg a ${oneDecFormatter.format(maxKg)} kg`;

    resultCard.hidden = false;
  });

  copyBtn.addEventListener('click', async () => {
    if (!lastImcSummary) return;
    try {
      await navigator.clipboard.writeText(lastImcSummary);
      showToast('Resultado do IMC copiado!');
    } catch {
      showToast('Não foi possível acessar a área de transferência.', 'error');
    }
  });
}

/* ------------------------------------------------------------
   BOOTSTRAP POR PÁGINA
   ------------------------------------------------------------ */
initThemeToggle();
initConnectivityBadge();
initPWA();

const page = document.body.dataset.cpPage;

if (page === 'rateio') setupRateio();
if (page === 'mood') setupMood();
if (page === 'lasttime') setupLastTime();
if (page === 'porcentagem') setupPorcentagem();
if (page === 'juros') setupJuros();
if (page === 'idade') setupIdade();
if (page === 'gerador-times') setupGeradorTimes();
if (page === 'gerador-orcamento') setupGeradorOrcamento();
if (page === 'calculadora-imc') setupCalculadoraImc();

// Os 3 novos apps são 100% em memória e NÃO inicializam nem gravam no PGlite.
const PGLITE_PAGES = new Set([
  'hub',
  'rateio',
  'mood',
  'lasttime',
  'porcentagem',
  'juros',
  'idade',
]);

if (PGLITE_PAGES.has(page)) {
  const scheduleIdle = window.requestIdleCallback
    ? (cb) => window.requestIdleCallback(cb, { timeout: 1500 })
    : (cb) => setTimeout(cb, 150);

  scheduleIdle(() => {
    initDatabase();
  });
}

