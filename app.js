(function () {
  "use strict";
  const D = window.PORTFOLIO;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const root = document.documentElement;

  /* ---------- Theme ---------- */
  let saved = null;
  try { saved = localStorage.getItem("theme"); } catch (e) {}
  root.dataset.theme = saved || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  $("#theme").onclick = () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
  };

  /* ---------- Basics ---------- */
  document.title = D.name + " · Portfolio";
  $("#brandName").textContent = D.name;
  $("#logo").textContent = D.name.trim()[0];
  $("#footName").textContent = D.name;
  $("#year").textContent = new Date().getFullYear();
  $("#burger").onclick = () => $("#links").classList.toggle("open");
  $$("#links a").forEach(a => a.onclick = () => $("#links").classList.remove("open"));

  const avatarHTML = () => `<img src="${esc(D.photo)}" alt="${esc(D.name)}" onerror="this.remove()"><span class="initials">${esc(D.initials)}</span>`;

  /* ---------- Hero ---------- */
  $("#hero").innerHTML = `
    <div class="hero-text">
      <span class="pill reveal"><i class="dot"></i> ${esc(D.availability)}</span>
      <h1 class="reveal">Hi, I'm <span class="grad">${esc(D.name)}</span></h1>
      <h2 class="reveal"><span id="typed" class="typed"></span><span class="caret">|</span></h2>
      <p class="lead reveal">${esc(D.intro)}</p>
      <div class="cta reveal">
        <a href="#contact" class="btn primary">Get in touch</a>
        <a href="#work" class="btn ghost">View my work</a>
        <a href="${esc(D.links.cv)}" class="btn ghost" download>⬇ Download CV</a>
        ${D.links.github ? `<a href="${esc(D.links.github)}" target="_blank" rel="noopener" class="btn ghost">GitHub</a>` : `<a href="${esc(D.links.linkedin)}" target="_blank" rel="noopener" class="btn ghost">LinkedIn</a>`}
      </div>
    </div>
    <div class="hero-visual reveal">
      <div class="ring"><div class="avatar">${avatarHTML()}</div></div>
      ${D.floats.map((f, i) => `<div class="float f${i + 1} glass"><b>${esc(f.t)}</b><small>${esc(f.s)}</small></div>`).join("")}
    </div>`;
  $("#marquee").innerHTML = [...D.marquee, ...D.marquee].map(m => `<span>${esc(m)}</span>`).join("");

  /* ---------- Snapshot ---------- */
  $("#stats").innerHTML = D.stats.map(s => `
    <div class="stat glass tilt reveal"><b data-count="${s.v}" data-suffix="${esc(s.s)}">0</b><span>${esc(s.l)}</span></div>`).join("");
  $("#facts").innerHTML = D.facts.map(f => `<div class="fact"><small>${esc(f[0])}</small><b>${esc(f[1])}</b></div>`).join("");
  $("#looking").innerHTML = `
    <h4>What I'm looking for</h4>
    <p>${esc(D.looking.text)}</p>
    <ul>${D.looking.bullets.map(b => `<li>${esc(b)}</li>`).join("")}</ul>
    <a href="#contact" class="btn primary">Start a conversation</a>`;
  $("#logos").innerHTML = `<small>Worked at</small>` + D.companies.map(c => `<span>${esc(c)}</span>`).join("");

  /* ---------- Ask ---------- */
  $("#miniAvatar").innerHTML = avatarHTML();
  $("#chatTitle").textContent = D.short + "'s quick answers";
  const log = $("#log");
  $("#qlist").innerHTML = D.ask.map((a, i) => `<button data-i="${i}"><span>💬</span>${esc(a.q)}</button>`).join("");
  let typing = 0;
  function bubble(cls, text) {
    const d = document.createElement("div");
    d.className = "msg " + cls; d.textContent = text;
    log.appendChild(d); log.scrollTop = log.scrollHeight; return d;
  }
  function typeInto(el, text) {
    const id = ++typing; let i = 0; el.textContent = "";
    el.classList.add("typing");
    (function tick() {
      if (id !== typing) { el.textContent = text; el.classList.remove("typing"); return; }
      i += 2; el.textContent = text.slice(0, i); log.scrollTop = log.scrollHeight;
      if (i < text.length) setTimeout(tick, 16); else el.classList.remove("typing");
    })();
  }
  function ask(i) {
    $$("#qlist button").forEach((b, j) => b.classList.toggle("on", j === i));
    bubble("me", D.ask[i].q);
    typeInto(bubble("bot", ""), D.ask[i].a);
  }
  $("#qlist").addEventListener("click", e => { const b = e.target.closest("button"); if (b) ask(+b.dataset.i); });
  bubble("bot", "Hi! I'm " + D.short + ". Pick a question on the left and I'll answer.");

  /* ---------- Skills explorer ---------- */
  let active = 0;
  const toolCount = it => D.projects.filter(p => p.tags.some(t => it[1].some(k => t.toLowerCase().includes(k)))).length;
  const usedCount = id => D.projects.filter(p => p.areas.includes(id)).length;
  function renderTabs() {
    $("#tabs").innerHTML = D.skills.map((s, i) => `<button role="tab" aria-selected="${i === active}" class="${i === active ? "on" : ""}" data-i="${i}">${esc(s.label)}</button>`).join("");
  }
  function renderGraph() {
    const n = D.skills.length, cx = 210, cy = 170, R = 125;
    const others = D.skills.map((s, i) => i).filter(i => i !== active);
    let svg = "";
    others.forEach((idx, k) => {
      const a = (-90 + (360 / others.length) * k) * Math.PI / 180;
      const x = cx + R * 1.2 * Math.cos(a), y = cy + R * 0.95 * Math.sin(a);
      svg += `<line class="edge" x1="${cx}" y1="${cy}" x2="${x}" y2="${y}"/>`;
      svg += `<g class="node" data-i="${idx}" transform="translate(${x},${y})" tabindex="0" role="button" aria-label="${esc(D.skills[idx].label)}"><circle r="30"/><text y="4" text-anchor="middle">${esc((D.skills[idx].short || D.skills[idx].label.split(" ")[0]))}</text></g>`;
    });
    D.skills[active].items.forEach((it, k) => {
      const a = (360 / D.skills[active].items.length) * k * Math.PI / 180 + 0.4;
      svg += `<circle class="orb" cx="${cx + 62 * Math.cos(a)}" cy="${cy + 62 * Math.sin(a)}" r="4"><title>${esc(it[0])}</title></circle>`;
    });
    svg += `<circle class="halo" cx="${cx}" cy="${cy}" r="48"/><g class="hub" transform="translate(${cx},${cy})"><circle r="38"/><text y="4" text-anchor="middle">${esc((D.skills[active].short || D.skills[active].label.split(" ")[0]))}</text></g>`;
    $("#graph").innerHTML = svg;
  }
  function renderCard() {
    const s = D.skills[active], used = usedCount(s.id), total = D.projects.length;
    const related = D.projects.filter(p => p.areas.includes(s.id)).slice(0, 4).map(p => esc(p.title)).join(", ");
    $("#skillcard").innerHTML = `
      <h4>${esc(s.label)}</h4>
      <p>${esc(s.desc)}</p>
      <div class="bars">${s.items.map(it => {
        const c = toolCount(it);
        return c ? `<div class="bar-row"><span>${esc(it[0])}</span><i><u data-w="${Math.max(10, Math.round(c / total * 100))}"></u></i><em>${c} project${c > 1 ? "s" : ""}</em></div>`
                 : `<div class="bar-row none"><span>${esc(it[0])}</span><i></i><em>also use</em></div>`;
      }).join("")}</div>
      <small class="legend">Bars show how many of my ${total} projects use each tool.</small>
      <div class="used">Used in <b>${used} of ${total} projects</b>${related ? `, including ${related}` : ""}.</div>`;
    requestAnimationFrame(() => requestAnimationFrame(() => $$("#skillcard u").forEach(u => u.style.width = u.dataset.w + "%")));
  }
  function selectSkill(i) { active = i; renderTabs(); renderGraph(); renderCard(); }
  $("#tabs").addEventListener("click", e => { const b = e.target.closest("button"); if (b) selectSkill(+b.dataset.i); });
  $("#graph").addEventListener("click", e => { const g = e.target.closest(".node"); if (g) selectSkill(+g.dataset.i); });
  $("#graph").addEventListener("keydown", e => { const g = e.target.closest(".node"); if (g && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); selectSkill(+g.dataset.i); } });
  selectSkill(0);

  /* ---------- Experience ---------- */
  $("#timeline").innerHTML = D.experience.map(x => `
    <div class="t-item reveal"><i></i>
      <div class="glass t-card">
        <div class="t-meta"><span class="when">${esc(x.when)} · ${esc(x.place)}</span><h4>${esc(x.role)}</h4><small>${esc(x.org)}</small></div>
        <div class="t-body"><ul>${x.bullets.map(b => `<li>${esc(b)}</li>`).join("")}</ul>
          <div class="tags">${x.tags.map(t => `<span>${esc(t)}</span>`).join("")}</div></div>
      </div>
    </div>`).join("");

  /* ---------- Projects ---------- */
  const cats = ["All", ...new Set(D.projects.map(p => p.cat))];
  let cat = "All";
  $("#workSub").textContent = `${D.projects.length} projects across ${cats.length - 1} areas. Open any project for the problem, what I built and the stack.`;
  const gradients = [["#6366f1", "#ec4899"], ["#14b8a6", "#3b82f6"], ["#f5a623", "#ef4444"], ["#22c55e", "#0ea5e9"], ["#a855f7", "#f43f5e"], ["#06b6d4", "#6366f1"]];
  function renderFilters() {
    $("#filters").innerHTML = cats.map(c => {
      const n = c === "All" ? D.projects.length : D.projects.filter(p => p.cat === c).length;
      return `<button class="${c === cat ? "on" : ""}" data-c="${esc(c)}">${esc(c)} (${n})</button>`;
    }).join("");
  }
  function renderProjects() {
    const list = D.projects.map((p, i) => ({ p, i })).filter(o => cat === "All" || o.p.cat === cat);
    $("#work-grid").innerHTML = list.map(({ p, i }) => {
      const g = gradients[i % gradients.length];
      return `<button class="proj glass tilt in" data-i="${i}">
        <div class="shot" style="--a:${g[0]};--b:${g[1]}"><span class="live">${esc(p.when)}</span>
          <div class="mock"><s></s><s></s><s></s><em></em><em></em></div></div>
        <h4>${esc(p.title)}</h4><small>${esc(p.sub)}</small><p>${esc(p.desc)}</p>
        <div class="tags">${p.tags.map(t => `<span>${esc(t)}</span>`).join("")}</div></button>`;
    }).join("");
    bindTilt();
  }
  $("#filters").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; cat = b.dataset.c; renderFilters(); renderProjects(); });
  renderFilters(); renderProjects();

  const modal = $("#modal");
  let lastFocus = null;
  function openModal(i) {
    const p = D.projects[i]; lastFocus = document.activeElement;
    $("#mBody").innerHTML = `
      <p class="eyebrow">${esc(p.cat)}</p><h3 id="mTitle" class="title sm">${esc(p.title)}</h3>
      <p class="muted">${esc(p.sub)}</p>
      <div class="m-grid">
        <div><h5>Summary</h5><p>${esc(p.summary)}</p></div>
        <div><h5>What I did</h5><ul class="m-list">${p.bullets.map(b => `<li>${esc(b)}</li>`).join("")}</ul></div>
      </div>
      <div class="tags">${p.tags.map(t => `<span>${esc(t)}</span>`).join("")}</div>
      ${p.link ? `<div class="cta"><a class="btn primary" href="${esc(p.link)}" target="_blank" rel="noopener">View project ↗</a></div>` : ""}`;
    modal.hidden = false; document.body.style.overflow = "hidden"; $("#mClose").focus();
  }
  function closeModal() { modal.hidden = true; document.body.style.overflow = ""; if (lastFocus) lastFocus.focus(); }
  $("#work-grid").addEventListener("click", e => { const b = e.target.closest(".proj"); if (b) openModal(+b.dataset.i); });
  $("#mClose").onclick = closeModal;
  modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
  addEventListener("keydown", e => { if (e.key === "Escape" && !modal.hidden) closeModal(); });

  $("#quote").innerHTML = `<p>“${esc(D.quote.text)}”</p><cite>${esc(D.quote.by)}</cite>`;
  $("#awards").innerHTML = D.awards.map(a => `<div class="award glass reveal"><span>${a.icon}</span><div><b>${esc(a.t)}</b><small>${esc(a.o)}</small></div></div>`).join("");

  /* ---------- Process + contact ---------- */
  $("#steps").innerHTML = D.process.map((s, i) => `<div class="step glass reveal"><b>0${i + 1}</b><h4>${esc(s.t)}</h4><p>${esc(s.d)}</p></div>`).join("");
  $("#contactLinks").innerHTML = `
    <a class="btn ghost" href="mailto:${esc(D.email)}">✉ ${esc(D.email)}</a>
    ${D.links.github ? `<a class="btn ghost" href="${esc(D.links.github)}" target="_blank" rel="noopener">GitHub</a>` : ""}
    <a class="btn ghost" href="${esc(D.links.linkedin)}" target="_blank" rel="noopener">LinkedIn</a>`;
  $("#form").addEventListener("submit", e => {
    e.preventDefault();
    const f = new FormData(e.target);
    const body = `${f.get("msg")}\n\n— ${f.get("name")} (${f.get("email")})`;
    location.href = `mailto:${D.email}?subject=${encodeURIComponent("Portfolio message from " + f.get("name"))}&body=${encodeURIComponent(body)}`;
  });

  /* ---------- Demo notice ---------- */
  if (D.demo) { $("#demoBar").hidden = false; $("#demoX").onclick = () => $("#demoBar").hidden = true; }

  /* ---------- Typed roles ---------- */
  const typed = $("#typed"); let ri = 0, ci = 0, del = false;
  (function type() {
    const w = D.roles[ri];
    typed.textContent = w.slice(0, ci);
    if (!del && ci === w.length) { del = true; return setTimeout(type, 1600); }
    if (del && ci === 0) { del = false; ri = (ri + 1) % D.roles.length; }
    ci += del ? -1 : 1;
    setTimeout(type, del ? 35 : 75);
  })();

  /* ---------- Reveal + counters ---------- */
  function count(el) {
    const target = +el.dataset.count, suf = el.dataset.suffix || "", t0 = performance.now();
    (function step(t) {
      const p = Math.min((t - t0) / 1400, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))) + (p === 1 ? suf : "");
      if (p < 1) requestAnimationFrame(step);
    })(t0);
  }
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add("in");
    const c = e.target.querySelector("[data-count]"); if (c) count(c);
    io.unobserve(e.target);
  }), { threshold: .12 });
  $$(".reveal").forEach((el, i) => { el.style.transitionDelay = (i % 4) * 70 + "ms"; io.observe(el); });

  /* ---------- Scroll: progress, active link, to-top ---------- */
  const bar = $("#progress"), secs = $$("main section[id]"), toTop = $("#toTop");
  addEventListener("scroll", () => {
    const h = root;
    bar.style.width = (h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)) * 100 + "%";
    let cur = ""; secs.forEach(s => { if (scrollY >= s.offsetTop - 170) cur = s.id; });
    $$("#links a").forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + cur));
    toTop.classList.toggle("show", scrollY > 700);
  }, { passive: true });
  toTop.onclick = () => scrollTo({ top: 0, behavior: "smooth" });

  /* ---------- 3D tilt ---------- */
  function bindTilt() {
    $$(".tilt").forEach(el => {
      if (el._t) return; el._t = 1;
      el.addEventListener("mousemove", e => {
        const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        el.style.transform = `perspective(800px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg) translateY(-4px)`;
      });
      el.addEventListener("mouseleave", () => el.style.transform = "");
    });
  }
  bindTilt();

  /* ---------- Network background ---------- */
  const cv = $("#bg"), ctx = cv.getContext("2d");
  let W, H, pts = [], mouse = { x: -999, y: -999 };
  function resize() {
    W = cv.width = innerWidth; H = cv.height = innerHeight;
    pts = Array.from({ length: Math.min(90, Math.floor(W * H / 16000)) }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35 }));
  }
  addEventListener("resize", resize); resize();
  addEventListener("mousemove", e => { mouse.x = e.clientX; mouse.y = e.clientY; });
  (function draw() {
    ctx.clearRect(0, 0, W, H);
    const col = root.dataset.theme === "dark" ? "150,160,255" : "20,140,130";
    pts.forEach((p, i) => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1;
      ctx.fillStyle = `rgba(${col},.7)`; ctx.beginPath(); ctx.arc(p.x, p.y, 1.8, 0, 7); ctx.fill();
      for (let j = i + 1; j < pts.length; j++) {
        const q = pts[j], d = Math.hypot(p.x - q.x, p.y - q.y);
        if (d < 130) { ctx.strokeStyle = `rgba(${col},${.16 * (1 - d / 130)})`; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke(); }
      }
      const dm = Math.hypot(p.x - mouse.x, p.y - mouse.y);
      if (dm < 170) { ctx.strokeStyle = `rgba(245,166,35,${.4 * (1 - dm / 170)})`; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke(); }
    });
    requestAnimationFrame(draw);
  })();
})();
