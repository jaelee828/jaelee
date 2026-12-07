// 공통: 헤더 그리기
function renderHeader(current) {
  const links = [
    ["index.html", "Work", "work"],
    ["not-work.html", "Not Work Work", "notwork"],
    ["archive.html", "Archive", "archive"],
    ["about.html", "About", "about"],
  ];
  const header = document.createElement("header");
  header.className = "site-header";
  header.innerHTML =
    `<a class="name" href="index.html">${SITE.name}</a>` +
    `<nav>${links.map(([href, label, key]) =>
      `<a href="${href}"${key === current ? ' class="current"' : ""}>${label}</a>`).join("")}</nav>`;
  document.body.prepend(header);
}

// 이미지(.jpg/.png/.webp)는 그림으로, 영상(.mp4)은 자동재생 영상으로
function media(src) {
  // 유튜브/비메오: "youtube:영상ID" 또는 "vimeo:영상ID"
  if (/^youtube:/.test(src)) return `<div class="embed"><iframe src="https://www.youtube-nocookie.com/embed/${src.slice(8)}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen loading="lazy"></iframe></div>`;
  if (/^vimeo:/.test(src)) return `<div class="embed"><iframe src="https://player.vimeo.com/video/${src.slice(6)}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen loading="lazy"></iframe></div>`;
  if (/^autofilm:/.test(src)) { const f = src.slice(9); return `<video class="film" src="films/${f}.mp4" poster="films/${f}.jpg" autoplay muted loop controls playsinline></video>`; }
  if (/^film:/.test(src)) { const f = src.slice(5); return `<video class="film" src="films/${f}.mp4" poster="films/${f}.jpg" controls playsinline preload="none"></video>`; }
  return /\.(mp4|webm)$/i.test(src)
    ? `<video src="${src}" autoplay muted loop playsinline></video>`
    : `<img src="${src}" alt="" loading="lazy">`;
}

// ── 갤러리: 이미지를 자르지 않고, 줄마다 높이를 맞춰 정렬 ──
// 묶음(어떤 이미지끼리 나란히 둘지)은 원래 Squarespace 배치(layout.js)를 따르고,
// 크기는 실제 이미지 비율(dims.js)로 계산해서 잘리는 부분이 없어요.
const GAP = 18;
function ratioOf(src) {
  if (/^(youtube|vimeo|film|autofilm):/.test(src)) return 16 / 9;
  const D = typeof DIMS !== "undefined" ? DIMS : {};
  const L = typeof LAYOUT !== "undefined" ? LAYOUT : {};
  if (D[src]) return D[src][0] / D[src][1];
  if (L[src]) return L[src][2] / L[src][3];
  return null; // 모르면 이미지가 로드된 뒤 계산
}

// 블록 → 묶음(group) → 세로 칸(column) → 이미지
function planBlock(b) {
  const L = typeof LAYOUT !== "undefined" ? LAYOUT : {};
  const srcs = b.images;
  if (!b.grid && srcs.every(s => L[s])) {
    const items = srcs.map(src => ({ src, x: L[src][0], y: L[src][1], w: L[src][2], h: L[src][3] }))
      .sort((a, b) => a.y - b.y || a.x - b.x);
    const groups = [];
    items.forEach(it => {
      const g = groups[groups.length - 1];
      if (g && it.y < g.bottom - Math.max(8, it.h * 0.3)) { g.items.push(it); g.bottom = Math.max(g.bottom, it.y + it.h); }
      else groups.push({ items: [it], bottom: it.y + it.h });
    });
    return groups.map(g => {
      const cols = [];
      g.items.slice().sort((a, b) => a.x - b.x).forEach(it => {
        const c = cols.find(c => Math.abs(c.x - it.x) < 60);
        if (c) c.items.push(it); else cols.push({ x: it.x, items: [it] });
      });
      cols.forEach(c => c.items.sort((a, b) => a.y - b.y));
      return cols.map(c => c.items.map(it => ({ src: it.src, lw: it.w })));
    });
  }
  // 배치 정보가 없으면: grid는 3개씩(4개면 2개씩), 나머지는 한 장씩
  const n = srcs.length;
  const per = b.cols || (b.grid ? (n % 3 === 0 ? 3 : n % 2 === 0 ? 2 : 3) : 1);
  const groups = [];
  for (let i = 0; i < srcs.length; i += per) groups.push(srcs.slice(i, i + per).map(src => [{ src }]));
  return groups;
}

function galleryHTML(b) {
  const cls = ["gallery", b.feed && "feed", b.bleed && "bleed", b.space && "space", b.small && "small", b.wide && "wide", b.narrow && "narrow"].filter(Boolean).join(" ");
  return `<div class="${cls}">` + planBlock(b).map(cols =>
    `<div class="g-row">` + cols.map(col =>
      `<div class="g-col">` + col.map(it => {
        const r = ratioOf(it.src);
        return `<div class="g-item${/fifa-play\.mp4$/.test(it.src) ? " overlay-logo" : ""}" data-r="${r || ""}" data-lw="${it.lw || ""}"${r ? ` style="aspect-ratio:${r}"` : ""}>${media(it.src)}</div>`;
      }).join("") + `</div>`).join("") + `</div>`).join("") + `</div>`;
}

function layoutGalleries() {
  const mobile = window.innerWidth < 720;
  const maxH = window.innerHeight * 0.85;
  document.querySelectorAll(".gallery").forEach(gal => {
    const W = gal.clientWidth;
    const GAP = gal.classList.contains("feed") ? 0 : 18;
    gal.querySelectorAll(".g-row").forEach(row => {
      const cols = [...row.children].map(c => ({ el: c, items: [...c.children].map(el => ({ el, r: parseFloat(el.dataset.r) || 1.5, lw: parseFloat(el.dataset.lw) || 0 })) }));
      if (mobile) { row.classList.add("stack"); row.style.width = ""; cols.forEach(c => c.el.style.width = ""); return; }
      row.classList.remove("stack");
      // 칸마다 높이가 같아지도록 너비 계산 (이미지 비율 그대로 → 잘림 없음)
      const s = cols.map(c => c.items.reduce((t, i) => t + 1 / i.r, 0));
      const k = cols.map(c => c.items.length);
      const n = cols.length;
      let H = (W - GAP * (n - 1) + cols.reduce((t, c, i) => t + GAP * (k[i] - 1) / s[i], 0)) / s.reduce((t, v) => t + 1 / v, 0);
      // 그리드 규칙: 모든 줄은 본문 폭(W)을 양끝 꽉 맞춰 정렬.
      // 단, 한 장짜리 세로 이미지는 가운데 절반 폭, 원래 작게 쓰인 띠 이미지는 원래 크기 비율 유지.
      if (n === 1 && k[0] === 1) {
        const r = cols[0].items[0].r, lw = cols[0].items[0].lw;
        let w = W;
        const wide = gal.classList.contains("wide") || gal.classList.contains("feed");
        if (r < 1.15 && !wide) w = Math.min(W, (W - GAP) / 2, maxH * r);
        if (wide && r < 1.15) w = W * 0.8;
        if (gal.classList.contains("feed")) w = W * 0.8;
        if (gal.classList.contains("small")) w = Math.min(w, W * 0.42);
        if (lw && lw < 400 && !wide) w = Math.min(w, Math.round(W * lw / 1240));
        H = w / r;
      }
      const widths = cols.map((c, i) => (H - GAP * (k[i] - 1)) / s[i]);
      const total = widths.reduce((a, b) => a + b, 0) + GAP * (n - 1);
      row.style.width = Math.min(W, total) + "px";
      cols.forEach((c, i) => c.el.style.width = widths[i] + "px");
    });
  });
}
window.addEventListener("resize", () => { clearTimeout(window._lg); window._lg = setTimeout(layoutGalleries, 80); });
// 비율을 모르는 이미지(외부 링크)는 로드되면 다시 계산
document.addEventListener("load", e => {
  const it = e.target.closest && e.target.closest(".g-item");
  if (it && !it.dataset.r && e.target.naturalWidth) {
    it.dataset.r = e.target.naturalWidth / e.target.naturalHeight; it.style.aspectRatio = it.dataset.r; layoutGalleries();
  }
}, true);

// ── 책: 펼친 면(spread) 이미지를 한 장씩 넘기는 플립북 (클릭 / ← → 키) ──
function bookHTML(spreads) {
  return `<div class="book-wrap"><div class="book" data-at="0" tabindex="0" style="--img:url('${spreads[0]}')">
    <div class="spread base"></div>
    <div class="turn"><div class="side front"></div><div class="side back"></div></div>
    <button class="nav prev" aria-label="Previous page">←</button><button class="nav next" aria-label="Next page">→</button>
  </div><p class="book-hint"><span class="count">1 / ${spreads.length}</span> · Click or use ← → to turn the page</p></div>`;
}
function turnBook(book, dir) {
  if (book._busy) return;
  const spreads = book._spreads; let at = +book.dataset.at; const to = at + dir;
  if (to < 0 || to >= spreads.length) return;
  book._busy = true;
  const base = book.querySelector(".base"), turn = book.querySelector(".turn");
  const front = turn.querySelector(".front"), back = turn.querySelector(".back");
  const url = s => `url('${s}')`;
  // 넘어가는 종이: 앞(현재 면의 한쪽) / 뒤(다음 면의 반대쪽)
  turn.className = "turn " + (dir > 0 ? "fwd" : "bwd");
  front.style.backgroundImage = url(spreads[at]);
  back.style.backgroundImage = url(spreads[to]);
  // 바닥: 넘기는 동안 보이는 쪽은 다음 면, 가려진 쪽은 현재 면
  base.style.backgroundImage = `${url(spreads[to])}`;
  base.dataset.keep = dir > 0 ? "left" : "right";
  base.style.setProperty("--keep", url(spreads[at]));
  base.classList.add("split");
  void turn.offsetWidth;
  turn.classList.add("go");
  setTimeout(() => {
    base.classList.remove("split"); base.style.backgroundImage = url(spreads[to]);
    turn.className = "turn";
    book.dataset.at = to; book._busy = false;
    const c = book.parentNode.querySelector(".count"); if (c) c.textContent = `${to + 1} / ${spreads.length}`;
  }, 950);
}
function initBooks() {
  document.querySelectorAll(".book").forEach(book => {
    const p = PROJECTS.find(x => x.blocks.some(b => b.book && b.book[0] && book.style.getPropertyValue("--img").includes(b.book[0])));
    book._spreads = p.blocks.find(b => b.book).book;
    book._spreads.forEach(s => { const i = new Image(); i.src = s; });
    book.querySelector(".base").style.backgroundImage = `url('${book._spreads[0]}')`;
    book.addEventListener("click", e => {
      if (e.target.closest(".prev")) return turnBook(book, -1);
      if (e.target.closest(".next")) return turnBook(book, 1);
      const r = book.getBoundingClientRect();
      turnBook(book, e.clientX < r.left + r.width / 2 ? -1 : 1);
    });
  });
}
document.addEventListener("keydown", e => {
  const book = document.querySelector(".book"); if (!book) return;
  if (e.key === "ArrowRight") turnBook(book, 1);
  if (e.key === "ArrowLeft") turnBook(book, -1);
});

// ── 오브제: 커서를 움직이면 사진 프레임이 넘어가며 돌아가는 (조금 서툰) 360° 뷰 ──
function objectHTML(o) {
  if (o.type === "clock") return `<div class="obj obj-clock" data-type="clock">
      <div class="clock-card"><div class="clock-face" style="background-image:url('${o.face}')">
        <svg class="hands" viewBox="0 0 ${o.w} ${o.h}"><g transform="translate(${o.cx} ${o.cy})">
          <line class="h" x1="0" y1="18" x2="0" y2="-${o.r * 0.5}"/><line class="m" x1="0" y1="24" x2="0" y2="-${o.r * 0.8}"/>
          <line class="s" x1="0" y1="34" x2="0" y2="-${o.r * 0.88}"/><circle r="9"/></g></svg>
      </div><div class="clock-back" style="background-image:url('${o.back}')"></div></div>
      <div class="obj-shadow"></div></div><p class="obj-hint">Move your cursor. It shows the time right now.</p>`;
  const frames = [];
  for (let i = 0; i < o.n; i++) frames.push(`${o.dir}/${String(i).padStart(2, "0")}.webp`);
  const lit = o.lit ? Array.from({ length: o.litN }, (_, i) => `${o.lit}/${String(i).padStart(2, "0")}.webp`) : null;
  return `<div class="obj" data-frames='${JSON.stringify(frames)}'${lit ? ` data-lit='${JSON.stringify(lit)}'` : ""}>
    <img class="obj-img" src="${frames[0]}" alt="" draggable="false"><div class="obj-shadow"></div>
    ${lit ? `<button class="obj-switch">Turn the light on</button>` : ""}</div>
    <p class="obj-hint">Move your cursor to turn it around.</p>`;
}
function initObjects() {
  document.querySelectorAll(".obj").forEach(el => {
    let angle = 0, lastX = null;
    const turn = dx => { angle = (angle + dx * 0.5) % 360; if (angle < 0) angle += 360; draw(); };
    const onMove = x => { if (lastX !== null) turn(x - lastX); lastX = x; };
    addEventListener("mousemove", e => onMove(e.clientX));
    el.addEventListener("touchmove", e => onMove(e.touches[0].clientX), { passive: true });
    el.addEventListener("touchend", () => lastX = null);
    let draw;
    if (el.dataset.type === "clock") {
      const card = el.querySelector(".clock-card");
      // 서툰 느낌: 각도를 15° 단위로 끊고, 살짝 흔들림
      draw = () => { const a = Math.round(angle / 15) * 15; card.style.transform = `rotateY(${a}deg) rotateZ(${Math.sin(a / 40) * 2}deg)`; };
      const h = el.querySelector(".h"), m = el.querySelector(".m"), s = el.querySelector(".s");
      const tick = () => {
        const d = new Date(), sec = d.getSeconds(), min = d.getMinutes() + sec / 60, hr = (d.getHours() % 12) + min / 60;
        h.setAttribute("transform", `rotate(${hr * 30})`); m.setAttribute("transform", `rotate(${min * 6})`);
        s.setAttribute("transform", `rotate(${sec * 6})`);
      };
      tick(); setInterval(tick, 1000);
    } else {
      const img = el.querySelector(".obj-img");
      let frames = JSON.parse(el.dataset.frames), on = false;
      const lit = el.dataset.lit ? JSON.parse(el.dataset.lit) : null;
      [...frames, ...(lit || [])].forEach(f => { const i = new Image(); i.src = f; });
      let cur = -1;
      draw = () => {
        const set = on ? lit : frames, i = Math.floor(angle / 360 * set.length) % set.length;
        if (i === cur) return; cur = i;
        img.src = set[i];
        // 프레임마다 조금씩 삐뚤게
        const j = (i * 7919) % 5 - 2;
        img.style.transform = `translateX(-50%) rotate(${j * 0.6}deg) translateY(${(i % 3) * 2}px)`;
      };
      const sw = el.querySelector(".obj-switch");
      if (sw) sw.addEventListener("click", () => { on = !on; cur = -1; el.classList.toggle("lit", on); sw.textContent = on ? "Turn the light off" : "Turn the light on"; draw(); });
    }
    draw();
  });
}

function esc(s) {
  return String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
}

// 리스트 페이지 (Work / Not Work Work)
function renderList(category) {
  renderHeader(category);
  const items = PROJECTS.filter(p => p.category === category);
  const years = [...new Set(items.map(p => p.year))].sort((a, b) => b - a);

  const stage = document.createElement("div");
  stage.id = "stage";
  document.body.prepend(stage);

  const main = document.querySelector("main");
  let html = `<div class="list-head"><span>Year ↓</span><span>Title</span><span class="client">Client</span></div>`;
  years.forEach(y => {
    items.filter(p => p.year === y).forEach((p, i) => {
      html += `<a class="row" href="project.html?id=${p.id}" data-id="${p.id}">
        <span class="year">${i === 0 ? y : ""}</span>
        <span class="title">${esc(p.title)}</span>
        <span class="client">${esc(p.client || "")}</span>
      </a>`;
    });
  });
  main.innerHTML = html;

  // ── 배경 영상 ──
  // 마우스를 올리면: 첫 장면(poster)이 바로 뜨고 → 영상이 준비되면 이어서 재생 (소리 없음, 반복)
  // 로딩: 처음 열 때 영상을 동시에 받지 않고, 페이지가 다 뜬 뒤 위에서부터 하나씩 미리 받아둬요.
  const canHover = window.matchMedia("(hover: hover)").matches;
  const vids = {};
  items.forEach(p => {
    const t = p.poster || p.thumb || p.cover;
    if (t) { const im = new Image(); im.src = t; }
    if (p.video && canHover) {
      const v = document.createElement("video");
      v.muted = true; v.loop = true; v.playsInline = true; v.preload = "none";
      v.setAttribute("muted", ""); v.setAttribute("playsinline", "");
      v.dataset.src = p.video;
      v.addEventListener("playing", () => v.classList.add("on"));
      stage.appendChild(v); vids[p.id] = v;
    }
  });
  const load = v => { if (!v.src) { v.src = v.dataset.src; v.preload = "auto"; v.load(); } };
  const queue = items.filter(p => vids[p.id]).map(p => vids[p.id]);
  const conn = navigator.connection || {};
  if (queue.length && !conn.saveData) {
    const next = () => {
      const v = queue.shift(); if (!v) return;
      if (v.src) return next();
      load(v);
      let done = false; const go = () => { if (!done) { done = true; setTimeout(next, 150); } };
      v.addEventListener("canplaythrough", go, { once: true });
      v.addEventListener("error", go, { once: true });
      setTimeout(go, 8000);
    };
    if (document.readyState === "complete") setTimeout(next, 300);
    else window.addEventListener("load", () => setTimeout(next, 300));
  }
  let current = null;

  main.querySelectorAll(".row").forEach(row => {
    const p = items.find(x => x.id === row.dataset.id);
    row.addEventListener("mouseenter", () => {
      const t = p.poster || p.thumb || p.cover;
      stage.style.backgroundImage = t ? `url("${t}")` : "none";
      stage.style.backgroundSize = p.poster ? "cover" : (p.fit || "cover");
      stage.style.backgroundColor = p.poster ? "#111" : (p.thumbColor || p.color || "#111");
      if (current && current !== vids[p.id]) { current.pause(); current.classList.remove("on"); }
      current = vids[p.id] || null;
      if (current) {
        load(current);
        try { current.currentTime = 0; } catch (e) {}
        const pr = current.play(); if (pr) pr.catch(() => {});
      }
      row.classList.add("active");
      document.body.classList.toggle("light", !p.poster && p.thumbColor === "#ffffff");
      document.body.classList.add("hovering");
    });
    row.addEventListener("mouseleave", () => {
      row.classList.remove("active");
      document.body.classList.remove("hovering");
    });
  });
  // 목록 밖으로 나가면 영상 멈춤
  main.addEventListener("mouseleave", () => { if (current) { current.pause(); current.classList.remove("on"); current = null; } });
}

// 작업 상세 페이지
function renderProject() {
  const id = new URLSearchParams(location.search).get("id");
  const p = PROJECTS.find(x => x.id === id);
  renderHeader(p ? p.category : "");
  const main = document.querySelector("main");
  if (!p) { main.innerHTML = `<div class="project"><p class="empty">Not found. <a href="index.html">Back to work</a></p></div>`; return; }

  document.title = `${p.title} — ${SITE.name}`;
  document.body.classList.toggle("dark", !!p.dark);
  const group = PROJECTS.filter(x => x.category === p.category);
  const i = group.indexOf(p);
  const prev = group[(i - 1 + group.length) % group.length];
  const next = group[(i + 1) % group.length];

  const heroSrc = p.noHero ? "" : (p.hero || p.cover);
  let html = heroSrc ? `<div class="project-hero${p.heroRatio ? " crop" : ""}${p.heroFit ? " fit" : ""}"${p.heroRatio ? ` style="aspect-ratio:${p.heroRatio}"` : ""}>${media(heroSrc)}</div>` : "";
  html += `<div class="project"><div class="project-meta">
    <h1>${esc(p.title)}</h1>
    <div><dl>
      ${p.client ? `<dt>Client</dt><dd>${esc(p.client)}</dd>` : ""}
      <dt>Year</dt><dd>${p.year}</dd>
    </dl>
    ${p.awards ? `<div class="awards">${p.awards.map(a => `<img src="${a}" alt="">`).join("")}</div>` : ""}
    </div></div>`;

  if (!p.blocks.length) html += `<p class="empty">Coming soon.</p>`;
  p.blocks.forEach(b => {
    if (b.heading || b.text) {
      html += `<div class="block-text"><h2>${esc(b.heading || "")}</h2>${b.text ? `<p>${esc(b.text)}</p>` : ""}</div>`;
    }
    if (b.book) html += bookHTML(b.book);
    if (b.object) html += objectHTML(b.object);
    if (b.images) {
      const imgs = b.images.filter(x => x !== heroSrc);
      if (imgs.length) html += galleryHTML({ ...b, images: imgs });
    }
  });

  html += `<nav class="pager">
    <a href="project.html?id=${prev.id}"><span>Previous</span>${esc(prev.title)}</a>
    <a href="project.html?id=${next.id}"><span>Next</span>${esc(next.title)}</a>
  </nav></div>`;
  main.innerHTML = html;
  layoutGalleries();
  initBooks();
  initObjects();
  window.scrollTo(0, 0);
}
