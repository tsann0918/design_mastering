/* 美感提升｜Design Case Archive — 頁面渲染
   資料都在 data.js；這支檔案負責把資料畫成首頁與案例頁 */

(function () {
  const STYLES = window.STYLES || [];
  const CASES = window.CASES || [];
  const page = document.body.dataset.page;
  const pad = n => String(n).padStart(2, '0');
  const styleOf = id => STYLES.find(s => s.id === id);
  const casesOf = id => CASES.filter(c => c.style === id);

  /* ---------- 首頁 ---------- */
  function renderIndex() {
    document.getElementById('stat-cases').textContent = pad(CASES.length);
    document.getElementById('stat-styles').textContent = pad(STYLES.length);
    const dates = CASES.map(c => c.added).filter(Boolean).sort();
    document.getElementById('stat-updated').textContent = dates.length ? dates[dates.length - 1] : '—';

    const list = document.getElementById('style-list');
    list.innerHTML = STYLES.map(s => {
      const items = casesOf(s.id);
      const cards = items.map(c => `
        <a class="card" href="case.html?id=${c.id}" target="_blank" rel="noopener">
          <div class="thumb"><img src="${c.cover}" alt="${c.title}" loading="lazy"></div>
          <div class="meta">
            <div class="cno">Case ${c.id}</div>
            <h3>${c.title}</h3>
            <div class="sub">${c.type} ${c.typeEn} ・ ${c.client}</div>
            <div class="go">開啟案例 Open case ↗</div>
          </div>
        </a>`).join('');
      const fill = (3 - (items.length % 3)) % 3;
      const empties = Array.from({ length: fill }, () => '<div class="card empty">下一個案例 Next case</div>').join('');
      return `
        <div class="row" id="style-${s.no}">
          <button class="row-btn" aria-expanded="false">
            <span class="no">${s.no}/</span>
            <span class="zh"><small>${s.family} →</small>${s.name}</span>
            <span class="en">${s.familyEn} → ${s.nameEn}</span>
            <span class="count">${pad(items.length)}</span>
          </button>
          <div class="panel">
            <div class="style-hero">
              <div class="name">
                <h2>${s.name}</h2>
                <div class="en">${s.nameEn}</div>
                <div class="family">風格家族 Family　${s.family} ${s.familyEn}</div>
              </div>
              <div>
                <p class="intro">${s.intro}</p>
                <ol class="traits">
                  ${s.traits.map((t, i) => `
                    <li><span class="tn">${pad(i + 1)}</span>
                      <div><b>${t[0]}</b><span class="ten">${t[1]}</span></div>
                      <p>${t[2]}</p></li>`).join('')}
                </ol>
              </div>
            </div>
            <div class="cards">${cards}${empties}</div>
          </div>
        </div>`;
    }).join('');

    list.querySelectorAll('.row-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const row = btn.parentElement;
        const open = row.classList.toggle('open');
        btn.setAttribute('aria-expanded', open);
      });
    });

    // 網址帶 #style-01 時自動展開
    const hash = location.hash && document.querySelector(location.hash);
    if (hash && hash.classList.contains('row')) hash.querySelector('.row-btn').click();
  }

  /* ---------- 案例頁 ---------- */
  function renderCase() {
    const id = new URLSearchParams(location.search).get('id') || (CASES[0] && CASES[0].id);
    const c = CASES.find(x => x.id === id);
    const main = document.getElementById('case');
    if (!c) { main.innerHTML = '<p style="padding:24px">找不到這個案例。<a href="index.html">回到索引</a></p>'; return; }
    const s = styleOf(c.style) || {};
    document.title = `${c.id} ${c.title}｜Design Case Archive`;

    const views = [
      ...c.overlays.map(o => ({ src: o.src, tag: o.code, label: o.label })),
      ...c.images.map((src, i) => ({ src, tag: `P${i + 1}`, label: `原圖 ${i + 1}` }))
    ];
    const idx = CASES.indexOf(c);
    const prev = CASES[idx - 1], next = CASES[idx + 1];

    main.innerHTML = `
      <section class="case-hero">
        <div class="case-no">${c.id}</div>
        <div class="case-title">
          <h1>${c.title}</h1>
          <dl class="case-meta">
            <div><dt>客戶 Client</dt><dd>${c.client}</dd></div>
            <div><dt>類型 Type</dt><dd>${c.type} ${c.typeEn}</dd></div>
            <div><dt>風格 Style</dt><dd><a href="index.html#style-${s.no}">${s.name || ''}</a></dd></div>
            <div><dt>收錄 Added</dt><dd>${c.added}</dd></div>
          </dl>
        </div>
      </section>

      <section class="viewer">
        <div class="tabs">
          ${c.overlays.map((o, i) => `<button class="tab${i === 0 ? ' on' : ''}" data-i="${i}"><b>${o.code}</b>${o.label}</button>`).join('')}
        </div>
        <div class="stage"><img id="stage-img" src="${views[0].src}" alt="${views[0].label}"></div>
        <div class="strip">
          ${c.images.map((src, i) => `<button data-i="${c.overlays.length + i}" aria-label="原圖 ${i + 1}"><img src="${src}" alt="" loading="lazy"><span>P${i + 1}</span></button>`).join('')}
        </div>
        <div class="viewer-note">參考線圖解 Grid overlays ・ 下方為原始截圖 Original spreads。${c.note || ''}</div>
      </section>

      <section class="palette">
        <div class="lbl">色票<small>Palette</small></div>
        <div class="swatches">${c.palette.map(h => `<div><i style="background:${h}"></i><span>${h}</span></div>`).join('')}</div>
      </section>

      ${c.analysis.map(sec => `
        <section class="sec${sec.key === 'E' ? ' extend' : ''}">
          <div class="sec-head">
            <div class="sec-key">${sec.key}</div>
            <h2>${sec.zh}</h2>
            <div class="en">${sec.en}</div>
          </div>
          <ul class="items">
            ${sec.items.map(it => `<li><div class="f">${it[0]}<small>${it[1]}</small></div><p>${it[2]}</p></li>`).join('')}
          </ul>
        </section>`).join('')}

      <nav class="case-nav">
        ${prev ? `<a href="case.html?id=${prev.id}">← ${prev.id} ${prev.title}</a>` : '<a href="index.html">← 回到索引 Index</a>'}
        ${next ? `<a href="case.html?id=${next.id}">${next.id} ${next.title} →</a>` : '<a href="index.html">回到索引 Index →</a>'}
      </nav>`;

    const img = document.getElementById('stage-img');
    const buttons = main.querySelectorAll('.tab, .strip button');
    buttons.forEach(b => b.addEventListener('click', () => {
      const v = views[+b.dataset.i];
      img.src = v.src; img.alt = v.label;
      buttons.forEach(x => x.classList.toggle('on', x === b));
    }));
  }

  if (page === 'index') renderIndex();
  if (page === 'case') renderCase();
})();
