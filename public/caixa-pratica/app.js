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
      text.setAttribute('fill', '#9ca3af');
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
   BOOTSTRAP POR PÁGINA
   ------------------------------------------------------------ */
initConnectivityBadge();
initPWA();

const page = document.body.dataset.cpPage;

if (page === 'rateio') setupRateio();
if (page === 'mood') setupMood();
if (page === 'lasttime') setupLastTime();
if (page === 'porcentagem') setupPorcentagem();
if (page === 'juros') setupJuros();
if (page === 'idade') setupIdade();

const scheduleIdle = window.requestIdleCallback
  ? (cb) => window.requestIdleCallback(cb, { timeout: 1500 })
  : (cb) => setTimeout(cb, 150);

scheduleIdle(() => {
  initDatabase();
});
