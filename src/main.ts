import "./styles.css";
import { CATEGORIES, EDUCATION, EXPERIENCE, GALLERY, PROJECTS, SITE, SKILLS, SOCIAL } from "./data";
import type { CategoryId, IconName, Project } from "./types";

/* ---------- helpers ---------- */
const $ = <T extends HTMLElement = HTMLElement>(sel: string): T => {
  const el = document.querySelector<T>(sel);
  if (!el) throw new Error(`Missing element: ${sel}`);
  return el;
};
const esc = (s: unknown): string =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

const youtubeId = (url: string): string | null => {
  const m = url.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);
  return m ? m[1] : null;
};
const thumbOf = (p: Project): string => {
  if (p.image) return p.image;
  const id = youtubeId(p.video);
  return id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : "";
};
const catLabel = (id: CategoryId): string => CATEGORIES.find((c) => c.id === id)?.label ?? "";
const whatsappLink = (text = ""): string =>
  `https://wa.me/${SITE.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

/* ---------- icons ---------- */
const ICONS: Record<IconName | "mail" | "phone" | "whatsapp" | "linkedin" | "instagram" | "youtube" | "play", string> = {
  film: '<path d="M4 5h16v14H4zM4 9h16M4 15h16M8 5v4M12 5v4M16 5v4M8 15v4M12 15v4M16 15v4"/>',
  pen: '<path d="M4 20l4-1 11-11-3-3L5 16l-1 4zM14 6l3 3"/>',
  signal: '<path d="M4 18a8 8 0 0 1 16 0M7.5 18a4.5 4.5 0 0 1 9 0M12 18h.01M3 10a13 13 0 0 1 18 0"/>',
  cube: '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3zM12 12l8-4.5M12 12v9M12 12L4 7.5"/>',
  stack: '<path d="M12 3l9 5-9 5-9-5 9-5zM3 13l9 5 9-5M3 17.5l9 5 9-5"/>',
  spark: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16z"/>',
  mail: '<path d="M3 6h18v12H3zM3 7l9 6 9-6"/>',
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
  whatsapp: '<path d="M4 20l1.3-4A8 8 0 1 1 8.4 19L4 20z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8a4 4 0 0 1-2-2l.8-1-1-2L9 9.5z"/>',
  linkedin: '<path d="M4 4h16v16H4zM8 10v6M8 7.5v.01M12 16v-6M12 13a2.5 2.5 0 0 1 5 0v3"/>',
  instagram: '<rect x="4" y="4" width="16" height="16" rx="4.5"/><circle cx="12" cy="12" r="3.5"/><path d="M16.5 7.5v.01"/>',
  youtube: '<rect x="3" y="6" width="18" height="12" rx="3.5"/><path d="M10.5 9.5v5l4-2.5-4-2.5z"/>',
  play: '<path d="M8 5v14l11-7L8 5z" fill="currentColor"/>',
};
const icon = (name: keyof typeof ICONS): string =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name]}</svg>`;

/* ---------- Dubai skyline (SVG) ---------- */
function skyline(id: string): string {
  const H = 320;
  // Back layer: generic towers
  const back: [number, number, number][] = [
    [0, 60, 180], [70, 40, 210], [120, 55, 160], [300, 45, 200], [355, 30, 230], [520, 50, 190], [580, 36, 240],
    [630, 40, 175], [790, 44, 220], [845, 30, 185], [960, 52, 205], [1020, 26, 235], [1180, 48, 195], [1240, 38, 225],
    [1290, 60, 170], [1360, 80, 205],
  ];
  const backRects = back.map(([x, w, h]) => `<rect x="${x}" y="${H - h}" width="${w}" height="${h}"/>`).join("");

  const front = [
    // Dubai Frame
    `<path fill-rule="evenodd" d="M215 ${H}V150h80v${H - 150}h-14V164h-52v${H - 164}z"/>`,
    // Emirates Towers
    `<path d="M405 ${H}V150l16-38 16 38v${H - 150}zM448 ${H}V178l13-28 13 28v${H - 178}z"/>`,
    // Burj Khalifa (stepped spire)
    `<path d="M684 ${H}V236h7v-62h7v-58h6v-46h5V36h4l3-36 3 36h4v34h5v46h6v58h7v62h7v${H - 236}z"/>`,
    // Museum of the Future (torus)
    `<path fill-rule="evenodd" d="M890 ${H}v-12a50 44 0 1 1 100 0v12zM918 ${H - 30}a22 22 0 1 0 44 0a22 22 0 1 0 -44 0z"/>`,
    // Burj Al Arab (sail)
    `<path d="M1098 ${H}V112l-4-18 8 0 0 14c48 34 70 110 54 ${H - 108}z"/>`,
    // Mid towers
    `<rect x="560" y="${H - 150}" width="34" height="150"/><rect x="780" y="${H - 165}" width="36" height="165"/><rect x="1205" y="${H - 140}" width="40" height="140"/><rect x="140" y="${H - 120}" width="44" height="120"/><rect x="1320" y="${H - 115}" width="50" height="115"/>`,
  ].join("");

  // Window lights
  let lights = "";
  let seed = 7;
  const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  for (let i = 0; i < 90; i++) {
    const [x, w, h] = back[Math.floor(rnd() * back.length)];
    lights += `<rect x="${(x + 6 + rnd() * (w - 12)).toFixed(1)}" y="${(H - h + 10 + rnd() * (h - 20)).toFixed(1)}" width="2" height="3"/>`;
  }

  return `<svg viewBox="0 0 1440 ${H}" preserveAspectRatio="xMidYMax slice" role="presentation">
    <defs>
      <linearGradient id="${id}-b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b2440"/><stop offset="1" stop-color="#0b1020"/></linearGradient>
      <linearGradient id="${id}-f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#121a30"/><stop offset="1" stop-color="#070a13"/></linearGradient>
      <linearGradient id="${id}-g" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d4af6a" stop-opacity="0"/><stop offset=".5" stop-color="#f3d9a0"/><stop offset="1" stop-color="#d4af6a" stop-opacity="0"/></linearGradient>
    </defs>
    <g fill="url(#${id}-b)" opacity=".85">${backRects}</g>
    <g fill="#f3d9a0" opacity=".35" class="sky-lights">${lights}</g>
    <g fill="url(#${id}-f)" stroke="#d4af6a" stroke-opacity=".55" stroke-width="1">${front}</g>
    <rect x="0" y="${H - 1.5}" width="1440" height="1.5" fill="url(#${id}-g)"/>
  </svg>`;
}

/* ---------- hero ---------- */
function renderHero(): void {
  $("#availability").textContent = SITE.availability;
  $("#heroAr").textContent = SITE.nameArabic;
  const [first, ...rest] = SITE.name.split(" ");
  $("#heroName").innerHTML = `${esc(first)} <span class="gold-text">${esc(rest.join(" "))}</span>`;
  $("#heroQuote").textContent = `“${SITE.tagline}”`;
  $("#heroIntro").textContent = SITE.intro;
  $<HTMLAnchorElement>("#heroWhatsapp").href = whatsappLink("Hi Amir, I saw your portfolio and would like to connect.");
  $<HTMLImageElement>("#heroPortrait").src = SITE.portrait;
  $("#heroSkyline").innerHTML = skyline("hs");
  $("#footSkyline").innerHTML = skyline("fs");

  // Rotating roles
  const rot = $("#roleRotator");
  rot.innerHTML = SITE.roles.map((r, i) => `<span class="${i === 0 ? "on" : ""}">${esc(r)}</span>`).join("");
  $(".roles-static").remove();
  if (!reduceMotion) {
    let i = 0;
    const spans = [...rot.children] as HTMLElement[];
    setInterval(() => {
      spans[i].classList.remove("on");
      spans[i].classList.add("out");
      const prev = spans[i];
      setTimeout(() => prev.classList.remove("out"), 700);
      i = (i + 1) % spans.length;
      spans[i].classList.add("on");
    }, 2600);
  }
}

/* ---------- starfield ---------- */
function starfield(): void {
  const cv = $<HTMLCanvasElement>("#stars");
  const cx = cv.getContext("2d");
  if (!cx) return;
  type Star = { x: number; y: number; r: number; p: number; s: number };
  let stars: Star[] = [];
  const size = () => {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    cv.width = cv.offsetWidth * dpr;
    cv.height = cv.offsetHeight * dpr;
    cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round((cv.offsetWidth * cv.offsetHeight) / 9000);
    stars = Array.from({ length: n }, () => ({
      x: Math.random() * cv.offsetWidth,
      y: Math.random() * cv.offsetHeight * 0.75,
      r: Math.random() * 1.2 + 0.2,
      p: Math.random() * Math.PI * 2,
      s: Math.random() * 0.02 + 0.005,
    }));
  };
  const draw = () => {
    cx.clearRect(0, 0, cv.offsetWidth, cv.offsetHeight);
    for (const st of stars) {
      st.p += st.s;
      cx.globalAlpha = 0.35 + Math.sin(st.p) * 0.35;
      cx.fillStyle = st.r > 1 ? "#f3d9a0" : "#ffffff";
      cx.beginPath();
      cx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
      cx.fill();
    }
    if (!reduceMotion && !document.hidden) requestAnimationFrame(draw);
  };
  size();
  draw();
  addEventListener("resize", () => { size(); if (reduceMotion) draw(); });
  document.addEventListener("visibilitychange", () => { if (!document.hidden && !reduceMotion) draw(); });
}

/* ---------- marquee + stats ---------- */
function renderMarquee(): void {
  const items = ["Multimedia Production", "Film Direction", "Documentary Filmmaking", "Scriptwriting", "Creative Storytelling", "Digital Content", "Camera & Lighting", "Public Relations"];
  const row = items.map((t) => `<span>${esc(t)}</span><i></i>`).join("");
  $("#marquee").innerHTML = row + row;
}

function renderStats(): void {
  const stats = [
    { n: PROJECTS.length, suffix: "+", label: "Projects produced" },
    { n: PROJECTS.filter((p) => p.cat === "films").length, suffix: "", label: "Films & documentaries" },
    { n: EXPERIENCE.length, suffix: "", label: "Credited roles" },
    { n: SKILLS.reduce((a, s) => a + s.items.length, 0), suffix: "+", label: "Production skills" },
  ];
  $("#stats").innerHTML = stats
    .map((s) => `<div class="stat"><b data-count="${s.n}">0</b><span class="suf">${s.suffix}</span><p>${esc(s.label)}</p></div>`)
    .join("");
}

function countUp(el: HTMLElement): void {
  const target = Number(el.dataset.count ?? 0);
  if (reduceMotion) { el.textContent = String(target); return; }
  const t0 = performance.now();
  const step = (t: number) => {
    const k = Math.min(1, (t - t0) / 1400);
    el.textContent = String(Math.round(target * (1 - Math.pow(1 - k, 3))));
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/* ---------- work ---------- */
let currentCat: CategoryId = "all";

function renderFilters(): void {
  $("#filters").innerHTML = CATEGORIES.map((c) => {
    const n = c.id === "all" ? PROJECTS.length : PROJECTS.filter((p) => p.cat === c.id).length;
    const on = c.id === currentCat;
    return `<button role="tab" aria-selected="${on}" class="${on ? "on" : ""}" data-cat="${c.id}">${esc(c.label)}<sup>${n}</sup></button>`;
  }).join("");
}

function renderGrid(): void {
  const list = PROJECTS.map((p, i) => ({ p, i })).filter(({ p }) => currentCat === "all" || p.cat === currentCat);
  $("#grid").innerHTML = list
    .map(({ p, i }) => {
      const thumb = thumbOf(p);
      return `<button class="card${p.feature ? " feature" : ""}" data-i="${i}" style="--d:${(list.findIndex((x) => x.i === i) % 6) * 70}ms">
        <div class="card-media">
          ${thumb ? `<img src="${esc(thumb)}" alt="" loading="lazy">` : `<div class="card-ph">${icon("film")}</div>`}
          <span class="card-tag">${esc(catLabel(p.cat))}</span>
          ${p.video ? `<span class="card-play">${icon("play")}</span>` : ""}
        </div>
        <div class="card-body">
          <p class="card-kind">${esc(p.kind)}${p.year ? ` <span>· ${esc(p.year)}</span>` : ""}</p>
          <h3>${esc(p.title || p.kind)}</h3>
          <p class="card-role">${esc(p.role)}${p.org ? ` · ${esc(p.org)}` : ""}</p>
          <span class="card-more">${p.video ? "Watch film" : "View project"} <span aria-hidden="true">→</span></span>
        </div>
      </button>`;
    })
    .join("");
}

/* ---------- modal ---------- */
let lastFocus: HTMLElement | null = null;

function trapFocus(container: HTMLElement, e: KeyboardEvent): void {
  if (e.key !== "Tab") return;
  const f = [...container.querySelectorAll<HTMLElement>("a[href],button:not([disabled]),iframe")];
  if (!f.length) return;
  if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
  else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
}

function openProject(i: number): void {
  const p = PROJECTS[i];
  lastFocus = document.activeElement as HTMLElement;
  const vid = youtubeId(p.video);
  const thumb = thumbOf(p);
  const media = vid
    ? `<div class="m-video"><iframe src="https://www.youtube-nocookie.com/embed/${vid}?autoplay=1&rel=0" title="${esc(p.title || p.kind)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>`
    : thumb ? `<div class="m-video"><img src="${esc(thumb)}" alt=""></div>` : "";
  $("#modalBox").innerHTML = `
    <button class="m-close" id="mClose" aria-label="Close">✕</button>
    ${media}
    <div class="m-body">
      <div>
        <p class="eyebrow"><span>✦</span> ${esc(catLabel(p.cat))}</p>
        <h3 id="mTitle">${esc(p.title || p.kind)}</h3>
        <p class="m-desc">${esc(p.description || "Project synopsis to be added: the story, the audience, and what the film set out to say.")}</p>
        ${p.work.length ? `<ul class="m-work">${p.work.map((w) => `<li>${esc(w)}</li>`).join("")}</ul>` : ""}
      </div>
      <dl class="m-meta">
        <div><dt>Format</dt><dd>${esc(p.kind)}</dd></div>
        <div><dt>Role</dt><dd>${esc(p.role)}</dd></div>
        <div><dt>For</dt><dd>${esc(p.org || "To be added")}</dd></div>
        <div><dt>Year</dt><dd>${esc(p.year || "To be added")}</dd></div>
        ${p.video ? `<a class="btn btn-gold btn-sm" href="${esc(p.video)}" target="_blank" rel="noopener">Open on YouTube ↗</a>` : ""}
      </dl>
    </div>`;
  $("#modal").hidden = false;
  document.body.classList.add("locked");
  $("#mClose").focus();
}

function closeProject(): void {
  $("#modal").hidden = true;
  $("#modalBox").innerHTML = ""; // stops video playback
  document.body.classList.remove("locked");
  lastFocus?.focus();
}

/* ---------- timeline / skills / education ---------- */
function renderTimeline(): void {
  $("#timeline").innerHTML = EXPERIENCE.map(
    (x) => `<li class="tl-item reveal">
      <div class="tl-when">${esc(x.when)}${x.now ? ' <span class="now">Present</span>' : ""}</div>
      <div class="tl-card">
        <h3>${esc(x.title)}</h3>
        <p class="tl-org">${esc(x.org)}</p>
        <ul>${x.points.map((pt) => `<li>${esc(pt)}</li>`).join("")}</ul>
      </div>
    </li>`,
  ).join("");
}

function renderSkills(): void {
  $("#skillGrid").innerHTML = SKILLS.map(
    (s, i) => `<article class="skill reveal" style="--d:${i * 80}ms">
      <div class="skill-ic">${icon(s.icon)}</div>
      <h3>${esc(s.name)}</h3>
      <ul>${s.items.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
    </article>`,
  ).join("");
  $("#eduList").innerHTML = EDUCATION.map(
    (e) => `<li><span class="edu-yr">${esc(e.years)}</span><div><b>${esc(e.degree)}</b><span>${esc(e.school)}</span></div></li>`,
  ).join("");
}

/* ---------- gallery + lightbox ---------- */
let lbIndex = 0;
function renderGallery(): void {
  $("#galleryGrid").innerHTML = GALLERY.map(
    (g, i) => `<button class="g-item reveal" data-g="${i}" style="--d:${(i % 4) * 80}ms">
      <img src="${esc(g.src)}" alt="${esc(g.caption)}" loading="lazy">
      <span class="g-cap">${esc(g.caption)}</span>
    </button>`,
  ).join("");
}
function showLightbox(i: number): void {
  lbIndex = (i + GALLERY.length) % GALLERY.length;
  const g = GALLERY[lbIndex];
  const img = $<HTMLImageElement>("#lbImg");
  img.src = g.src;
  img.alt = g.caption;
  $("#lbCap").textContent = `${g.caption} — ${lbIndex + 1} / ${GALLERY.length}`;
}
function openLightbox(i: number): void {
  lastFocus = document.activeElement as HTMLElement;
  showLightbox(i);
  $("#lightbox").hidden = false;
  document.body.classList.add("locked");
  $("#lbClose").focus();
}
function closeLightbox(): void {
  $("#lightbox").hidden = true;
  document.body.classList.remove("locked");
  lastFocus?.focus();
}

/* ---------- contact ---------- */
async function copyText(text: string, btn: HTMLElement): Promise<void> {
  try {
    await navigator.clipboard.writeText(text);
    btn.textContent = "Copied ✓";
  } catch {
    btn.textContent = text;
  }
  setTimeout(() => (btn.textContent = "Copy"), 1800);
}

function renderChannels(): void {
  const socialIcon = (label: string): keyof typeof ICONS =>
    (label.toLowerCase() as keyof typeof ICONS) in ICONS ? (label.toLowerCase() as keyof typeof ICONS) : "spark";
  const items = [
    `<li><a class="ch" href="mailto:${esc(SITE.email)}"><span class="ch-ic">${icon("mail")}</span><span class="ch-t"><small>Email</small>${esc(SITE.email)}</span></a><button class="copy" data-copy="${esc(SITE.email)}">Copy</button></li>`,
    `<li><a class="ch" href="${whatsappLink("Hi Amir, I saw your portfolio and would like to connect.")}" target="_blank" rel="noopener"><span class="ch-ic">${icon("whatsapp")}</span><span class="ch-t"><small>WhatsApp</small>${esc(SITE.phone)}</span></a><button class="copy" data-copy="${esc(SITE.phone)}">Copy</button></li>`,
    ...SOCIAL.filter((s) => s.url).map(
      (s) => `<li><a class="ch" href="${esc(s.url)}" target="_blank" rel="noopener"><span class="ch-ic">${icon(socialIcon(s.label))}</span><span class="ch-t"><small>${esc(s.label)}</small>${esc(s.url.replace(/^https?:\/\/(www\.)?/, ""))}</span></a><span class="ch-arrow" aria-hidden="true">↗</span></li>`,
    ),
  ];
  $("#channels").innerHTML = items.join("");
}

function bindForm(): void {
  const form = $<HTMLFormElement>("#contactForm");
  form.addEventListener("submit", (e: SubmitEvent) => {
    e.preventDefault();
    const via = (e.submitter as HTMLButtonElement | null)?.dataset.via ?? "email";
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const msg = String(data.get("message") ?? "").trim();
    const type = String(data.get("type") ?? "");
    const problems: string[] = [];
    if (!name) problems.push("your name");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) problems.push("a valid email");
    if (!msg) problems.push("a message");
    const err = $("#formErr");
    if (problems.length) {
      err.textContent = `Please add ${problems.join(", ")}.`;
      err.hidden = false;
      return;
    }
    err.hidden = true;
    const subject = `${type} — enquiry from ${name}`;
    const body = `Hi Amir,\n\n${msg}\n\n${name}\n${email}`;
    if (via === "whatsapp") {
      window.open(whatsappLink(`${subject}\n\n${body}`), "_blank", "noopener");
    } else {
      location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    }
  });
}

/* ---------- nav ---------- */
function bindNav(): void {
  const nav = $("#nav");
  const btn = $("#menuBtn");
  const setOpen = (o: boolean) => {
    nav.classList.toggle("open", o);
    btn.setAttribute("aria-expanded", String(o));
    btn.setAttribute("aria-label", o ? "Close menu" : "Open menu");
  };
  btn.addEventListener("click", () => setOpen(!nav.classList.contains("open")));
  $("#navLinks").addEventListener("click", (e) => { if ((e.target as HTMLElement).tagName === "A") setOpen(false); });
  const onScroll = () => nav.classList.toggle("scrolled", scrollY > 30);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const links = [...document.querySelectorAll<HTMLAnchorElement>(".links a")];
  const io = new IntersectionObserver(
    (entries) => entries.forEach((en) => {
      if (en.isIntersecting) links.forEach((a) => a.classList.toggle("on", a.getAttribute("href") === `#${en.target.id}`));
    }),
    { rootMargin: "-45% 0px -50% 0px" },
  );
  ["about", "work", "experience", "skills", "gallery", "contact"].forEach((id) => io.observe($(`#${id}`)));
}

/* ---------- reveal on scroll ---------- */
function bindReveal(): void {
  const io = new IntersectionObserver(
    (entries) => entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const el = en.target as HTMLElement;
      el.classList.add("in");
      el.querySelectorAll<HTMLElement>("[data-count]").forEach(countUp);
      io.unobserve(el);
    }),
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
  );
  document.querySelectorAll(".reveal:not(.in)").forEach((el) => io.observe(el));
}

/* ---------- global events ---------- */
function bindEvents(): void {
  $("#filters").addEventListener("click", (e) => {
    const b = (e.target as HTMLElement).closest<HTMLButtonElement>("button[data-cat]");
    if (!b) return;
    currentCat = b.dataset.cat as CategoryId;
    renderFilters();
    renderGrid();
  });
  $("#grid").addEventListener("click", (e) => {
    const c = (e.target as HTMLElement).closest<HTMLElement>(".card");
    if (c) openProject(Number(c.dataset.i));
  });
  $("#modal").addEventListener("click", (e) => {
    const t = e.target as HTMLElement;
    if (t.id === "modal" || t.closest("#mClose")) closeProject();
  });
  $("#galleryGrid").addEventListener("click", (e) => {
    const g = (e.target as HTMLElement).closest<HTMLElement>(".g-item");
    if (g) openLightbox(Number(g.dataset.g));
  });
  $("#lbClose").addEventListener("click", closeLightbox);
  $("#lbPrev").addEventListener("click", () => showLightbox(lbIndex - 1));
  $("#lbNext").addEventListener("click", () => showLightbox(lbIndex + 1));
  $("#lightbox").addEventListener("click", (e) => { if ((e.target as HTMLElement).id === "lightbox") closeLightbox(); });
  $("#channels").addEventListener("click", (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>(".copy");
    if (b) copyText(b.dataset.copy ?? "", b);
  });
  document.addEventListener("keydown", (e) => {
    if (!$("#modal").hidden) {
      if (e.key === "Escape") closeProject();
      trapFocus($("#modalBox"), e);
    } else if (!$("#lightbox").hidden) {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showLightbox(lbIndex - 1);
      if (e.key === "ArrowRight") showLightbox(lbIndex + 1);
      trapFocus($("#lightbox"), e);
    }
  });
}

/* ---------- boot ---------- */
renderHero();
renderMarquee();
renderStats();
renderFilters();
renderGrid();
renderTimeline();
renderSkills();
renderGallery();
renderChannels();
bindForm();
bindNav();
bindEvents();
starfield();
$("#yr").textContent = String(new Date().getFullYear());

let booted = false;
const hideLoader = () => {
  if (booted) return;
  booted = true;
  document.body.classList.add("ready");
  setTimeout(() => document.getElementById("loader")?.remove(), 700);
  bindReveal();
};
if (document.readyState === "complete") setTimeout(hideLoader, 300);
else addEventListener("load", () => setTimeout(hideLoader, 300), { once: true });
setTimeout(hideLoader, 2500);
