(() => {
  const $ = id => document.getElementById(id);
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  };

  /* メニュー */
  const nav = $('nav'), menuBtn = $('menuBtn');
  const setMenu = open => {
    nav.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', open);
    menuBtn.textContent = open ? '閉じる' : 'メニュー';
  };
  menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  nav.querySelectorAll('li a').forEach(a => a.addEventListener('click', () => setMenu(false)));

  /* 実績データ（サンプルは手元でのみ表示） */
  const local = ['localhost', '127.0.0.1', ''].includes(location.hostname);
  const works = (window.ORION_WORKS || []).filter(w => local || !w.sample);
  const d = new Date();
  const today = [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-');
  const past = works.filter(w => w.date < today).sort((a, b) => b.date.localeCompare(a.date));
  const next = works.filter(w => w.date >= today).sort((a, b) => a.date.localeCompare(b.date));
  const fmt = s => s.replace(/-/g, '.');

  const flyers = w => [].concat(w.flyer || []);
  const flyer = (w, src = flyers(w)[0]) => {
    const f = el('span', 'flyer');
    if (src) {
      f.classList.add('photo');
      const img = el('img');
      img.src = src; img.alt = w.title + ' のフライヤー'; img.loading = 'lazy';
      f.append(img);
    } else {
      const b = el('span', 'blank');
      b.append(el('b', '', w.title), el('small', '', 'フライヤー準備中'));
      f.append(b);
    }
    return f;
  };
  const meta = w => {
    const m = el('span', 'meta');
    m.append(el('span', '', fmt(w.date)));
    if (w.type === '制作') m.append(el('span', 'type', '制作案件'));
    return m;
  };

  /* 詳細 */
  const dialog = $('detail');
  const open = w => {
    const body = el('div', 'detail-body');
    body.append(meta(w), el('h3', '', w.title));
    if (w.note) body.append(el('p', '', w.note));
    const dl = el('dl');
    [['主催', w.host], ['会場', w.venue.join('\n')], ['担当', w.role], ['出演', w.cast]].forEach(([k, v]) => {
      if (v) dl.append(el('dt', '', k), el('dd', '', v));
    });
    body.append(dl);
    if (w.link) {
      const a = el('a', 'btn', 'チケット・詳細を見る');
      a.href = w.link; a.target = '_blank'; a.rel = 'noopener';
      body.append(a);
    }
    const close = el('button', 'close', '閉じる');
    close.type = 'button';
    close.addEventListener('click', () => dialog.close());
    const box = el('div', 'detail');
    const images = el('div', 'images');
    images.append(...(flyers(w).length ? flyers(w).map(src => flyer(w, src)) : [flyer(w)]));
    box.append(images, body);
    dialog.replaceChildren(close, box);
    dialog.setAttribute('aria-label', w.title);
    dialog.showModal();
    dialog.scrollTop = 0;
  };
  dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });

  const button = (w, ...kids) => {
    const li = el('li'), b = el('button', 'work');
    b.type = 'button';
    b.append(...kids);
    b.addEventListener('click', () => open(w));
    li.append(b);
    return li;
  };

  /* 横スライド（開催予定・実績で共通） */
  const card = w => button(w, flyer(w), meta(w), el('strong', '', w.title), el('span', 'venue', w.venue.join('、')));
  const makeSlider = list => {
    const box = list.closest('section').querySelector('.slide-btns');
    const [prev, fwd] = box.children;
    const update = () => {
      const max = list.scrollWidth - list.clientWidth;
      box.hidden = max < 2;
      prev.disabled = list.scrollLeft < 2;
      fwd.disabled = list.scrollLeft > max - 2;
    };
    const slide = dir => {
      const step = list.firstElementChild.offsetWidth + parseFloat(getComputedStyle(list).columnGap);
      list.scrollBy({ left: dir * step * Math.max(1, Math.floor(list.clientWidth / step)) });
    };
    prev.addEventListener('click', () => slide(-1));
    fwd.addEventListener('click', () => slide(1));
    list.addEventListener('scroll', update, { passive: true });
    addEventListener('resize', update);
    return items => {
      list.replaceChildren(...items.map(card));
      list.scrollTo({ left: 0, behavior: 'instant' });
      update();
    };
  };

  /* 開催予定：近い順 */
  if (next.length) {
    $('noNext').hidden = true;
    makeSlider($('nextList'))(next);
  } else {
    $('nextList').hidden = true;
  }

  /* 実績：新しい順、月で選択 */
  const showWorks = makeSlider($('worksGrid'));
  const showMonth = month => showWorks(past.filter(w => !month || w.date.startsWith(month)));

  let year = '';
  ['', ...new Set(past.map(w => w.date.slice(0, 7)))].forEach(month => {
    const [y, m] = month.split('-');
    const b = el('button', '', month ? (y !== year ? y + '年' : '') + Number(m) + '月' : 'すべて');
    if (month) { year = y; b.setAttribute('aria-label', y + '年' + Number(m) + '月'); }
    b.type = 'button';
    b.setAttribute('aria-pressed', !month);
    b.addEventListener('click', () => {
      $('months').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
      showMonth(month);
    });
    $('months').append(b);
  });
  showMonth('');

  /* ボタンに応じて、お問い合わせ種別を選んだ状態にする */
  const category = $('category');
  const updateNote = () => { $('talentNote').hidden = category.value !== 'グループオーディションへの応募'; };
  category.addEventListener('change', updateNote);
  $('contactForm').addEventListener('reset', () => setTimeout(updateNote));
  document.querySelectorAll('[data-category]').forEach(a => a.addEventListener('click', () => {
    category.value = a.dataset.category;
    updateNote();
  }));

  /* お問い合わせ（Netlify Forms） */
  $('contactForm').addEventListener('submit', async e => {
    e.preventDefault();
    const form = e.target, btn = form.querySelector('button'), status = $('formStatus');
    btn.disabled = true; btn.textContent = '送信中…'; status.textContent = '';
    try {
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(new FormData(form)).toString()
      });
      if (!res.ok) throw new Error(res.status);
      form.reset();
      status.textContent = '送信しました。3営業日以内にご返答いたします。';
    } catch {
      status.textContent = '送信できませんでした。お手数ですが info@orion2026.jp までメールでご連絡ください。';
    }
    btn.disabled = false; btn.textContent = '送信する';
  });
})();
