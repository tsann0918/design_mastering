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
            <div class="cno">${c.id}</div>
            <h3>${c.title}</h3>
            <div class="sub">${[c.type, c.client].filter(Boolean).join(' ・ ')}</div>
            <div class="go">開啟案例 ↗</div>
          </div>
        </a>`).join('');
      const fill = (3 - (items.length % 3)) % 3;
      const empties = Array.from({ length: fill }, () => '<div class="card empty">下一個案例</div>').join('');
      return `
        <div class="row" id="style-${s.no}">
          <button class="row-btn" aria-expanded="false">
            <span class="no">${s.no}/</span>
            <span class="zh"><span class="fam">${s.family} →</span>${s.name}</span>
            <span class="count">${pad(items.length)}</span>
          </button>
          <div class="panel">
            <div class="style-hero">
              <div class="name">
                <h2>${s.name}</h2>
                <div class="en">${s.nameEn}</div>
                <div class="family">風格家族　${s.family}</div>
              </div>
              <div>
                <p class="intro">${s.intro}</p>
                <ol class="traits">
                  ${s.traits.map((t, i) => `
                    <li><span class="tn">${pad(i + 1)}</span>
                      <div><b>${t[0]}</b></div>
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
            ${c.client ? `<div><dt>客戶</dt><dd>${c.client}</dd></div>` : ''}
            <div><dt>類型</dt><dd>${c.type}</dd></div>
            <div><dt>風格</dt><dd><a href="index.html#style-${s.no}">${s.name || ''}</a></dd></div>
            <div><dt>收錄</dt><dd>${c.added}</dd></div>
          </dl>
        </div>
      </section>

      <section class="viewer">
        <div class="tabs"${c.overlays.length ? '' : ' hidden'}>
          ${c.overlays.map((o, i) => `<button class="tab${i === 0 ? ' on' : ''}" data-i="${i}"><b>${o.code}</b>${o.label}</button>`).join('')}
        </div>
        <div class="stage" id="stage">
          <aside class="fp fp-left" id="fp-left"></aside>
          <div class="frame"><img id="stage-img" src="${views[0].src}" alt="${views[0].label}"><div class="boxes" id="boxes"></div></div>
          <aside class="fp fp-right" id="fp-right"></aside>
        </div>
        <div class="strip" style="grid-template-columns: repeat(${Math.min(Math.max(c.images.length, 5), 7)}, 1fr)">
          ${c.images.map((src, i) => `<button data-i="${c.overlays.length + i}" aria-label="原圖 ${i + 1}"><img src="${src}" alt="" loading="lazy"><span>P${i + 1}</span></button>`).join('')}
        </div>
        <div class="viewer-note">${c.overlays.length ? '上方分頁為參考線圖解，下方為原始截圖；點原始截圖會在兩側顯示美的形式原理與感受詞。' : '點下方圖片切換；兩側為美的形式原理與感受詞。'}${c.note || ''}</div>
      </section>

      <section class="palette">
        <div class="lbl">色票</div>
        <div class="swatches">${c.palette.map(h => `<div><i style="background:${h}"></i><span>${h}</span></div>`).join('')}</div>
      </section>

      ${c.analysis.map(sec => `
        <section class="sec${sec.key === 'E' ? ' extend' : ''}">
          <div class="sec-head">
            <div class="sec-key">${sec.key}</div>
            <h2>${sec.zh}</h2>
          </div>
          <ul class="items">
            ${sec.items.map(it => `<li><div class="f">${it[0]}</div><p>${it[2]}</p></li>`).join('')}
          </ul>
        </section>`).join('')}

      <nav class="case-nav">
        ${prev ? `<a href="case.html?id=${prev.id}">← ${prev.id} ${prev.title}</a>` : '<a href="index.html">← 回到索引</a>'}
        ${next ? `<a href="case.html?id=${next.id}">${next.id} ${next.title} →</a>` : '<a href="index.html">回到索引 →</a>'}
      </nav>`;

    const img = document.getElementById('stage-img');
    const stage = document.getElementById('stage');
    const buttons = main.querySelectorAll('.tab, .strip button');
    const show = i => {
      const v = views[i];
      img.src = v.src; img.alt = v.label;
      buttons.forEach(x => x.classList.toggle('on', +x.dataset.i === i));
      const p = i - c.overlays.length;               // 原圖序號；參考線圖解為負數
      stage.classList.toggle('with-panels', p >= 0);
      if (p >= 0) renderFormal(c, p);
      else clearBoxes();
    };
    buttons.forEach(b => b.addEventListener('click', () => show(+b.dataset.i)));
    show(0);
  }


  /* ---------- 美的形式原理＋感受詞 ---------- */
  const AXES = window.AXES || [];
  const ZH = {};
  AXES.forEach(a => { a.left.forEach((w, i) => ZH[w] = a.leftZh[i]); a.right.forEach((w, i) => ZH[w] = a.rightZh[i]); });
  const zh = w => ZH[w] || w;
  function clearBoxes() { const b = document.getElementById('boxes'); if (b) b.innerHTML = ''; }
  function drawBoxes(list) {
    const b = document.getElementById('boxes');
    b.innerHTML = (list || []).map(([x, y, w, h]) =>
      `<i style="left:${x}%;top:${y}%;width:${w}%;height:${h}%"></i>`).join('');
  }
  function principleItem(pr, k, isMain) {
    return `<li class="pr${isMain ? ' main' : ''}" data-k="${k}">
      <h4>${pr.name}</h4>
      <dl><dt>WHERE</dt><dd>${pr.where}</dd><dt>WHY</dt><dd>${pr.effect}</dd></dl>
    </li>`;
  }
  function renderFormal(c, p) {
    const f = (c.formal || [])[p];
    const L = document.getElementById('fp-left');
    const R = document.getElementById('fp-right');
    clearBoxes();
    if (!f) {
      L.innerHTML = `<h3 class="fp-head">美的形式原理</h3><p class="fp-empty">P${p + 1} 尚未討論</p>`;
      R.innerHTML = `<h3 class="fp-head">感受詞</h3><p class="fp-empty">P${p + 1} 尚未討論</p>`;
      return;
    }
    const all = [f.main, ...(f.others || [])];
    L.innerHTML = `<h3 class="fp-head">美的形式原理</h3>
      <ul class="prs">${all.map((pr, k) => principleItem(pr, k, k === 0)).join('')}</ul>
      <p class="fp-hint">滑過原理，圖上會標出位置</p>`;
    L.querySelectorAll('.pr').forEach(li => {
      li.addEventListener('mouseenter', () => { drawBoxes(all[+li.dataset.k].box); li.classList.add('hl'); });
      li.addEventListener('mouseleave', () => { clearBoxes(); li.classList.remove('hl'); });
    });
    const scale = f.scale || [];
    R.innerHTML = `<h3 class="fp-head">感受詞</h3>
      <div class="tags">${(f.tags || []).map(t => `<span>${zh(t)}</span>`).join('')}</div>
      <button class="fp-toggle" aria-expanded="false">詳細刻度 <span>＋</span></button>
      <ol class="axes">${AXES.map((a, k) => {
        const v = scale[k];
        return `<li><span>${a.leftZh[0]}</span>
          <span class="track">${[1, 2, 3, 4, 5].map(n => `<b class="${n === v ? 'on' : ''}"></b>`).join('')}</span>
          <span>${a.rightZh[0]}</span></li>`;
      }).join('')}</ol>`;
    const tg = R.querySelector('.fp-toggle');
    tg.addEventListener('click', () => {
      const open = R.classList.toggle('open');
      tg.setAttribute('aria-expanded', open);
      tg.querySelector('span').textContent = open ? '－' : '＋';
    });
  }

  if (page === 'index') renderIndex();
  if (page === 'case') renderCase();
})();
