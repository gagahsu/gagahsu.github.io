"use strict";

/* ---------- Content: [English, Traditional Chinese] ---------- */

const WORK = [
  { wide: true, tech: "Vue 3 · Node.js · MongoDB · Kafka · Redis",
    title: ["Low-code manufacturing system", "低程式碼製造執行系統（MES）"],
    text: ["Data from automated vehicles arrived in peaks that could overload the database. We buffered it with Kafka, load-tested above real factory traffic before launch, and ran sharded, replicated MongoDB for high availability.",
           "搬運車的上下料資料會集中湧入，可能壓垮資料庫。我們用 Kafka 緩衝，上線前以高於實際流量的量做壓力測試，並以 MongoDB sharding 和 replica set 維持高可用。"] },
  { tech: "Angular · Spring Boot · PostgreSQL",
    title: ["AI product selection for a retail client", "零售客戶的 AI 選品系統"],
    text: ["Led the team project. Gathered requirements with the client, wrote the specification, designed the database and reviewed the code.",
           "帶領專案團隊：與客戶訪談需求、撰寫規格、設計資料庫，並負責 code review。"] },
  { tech: "Node.js · WebRTC · YOLOv8",
    title: ["Smart shopping cart with FamilyMart", "全家智慧購物車"],
    text: ["Connected payment, product and checkout APIs, and built live video support. The cart launched in a store. Product recognition stayed a prototype.",
           "串接支付、商品與結帳 API，並開發視訊客服。購物車已在門市上線，商品辨識則停留在原型。"] },
  { tech: "Vue 3 · ETL",
    title: ["Government data exchange", "政府機關資料交換平台"],
    text: ["Built the front end for running and monitoring ETL jobs, with a visual pipeline editor and field-level de-identification settings.",
           "開發前端，讓使用者執行並監控 ETL 作業，包含視覺化流程編輯器和欄位層級的去識別化設定。"] },
  { tech: "Vue 3 · Node.js · Electron",
    title: ["Mobile robot tracking", "自主移動機器人（AMR）追蹤"],
    text: ["Built route planning and a map-marking tool, packaged as a desktop app.",
           "開發路線規劃和地圖標註工具，打包成桌面應用程式。"] },
];

const PROJECTS = [
  { name: "course-scheduler", link: "https://github.com/gagahsu/course-scheduler",
    text: ["Class scheduling, teacher leave and substitutes, replacing a whiteboard. The rules are enforced in PostgreSQL. Supabase.",
           "取代白板的排課系統，處理老師請假和代課，規則直接由 PostgreSQL 把關。使用 Supabase。"] },
  { name: "line-notion-bot", link: "https://github.com/gagahsu/line-notion-bot",
    text: ["Send a link to a LINE bot and an LLM classifies, tags and summarizes it into Notion. Cloudflare Workers.",
           "把連結傳給 LINE Bot，由 LLM 分類、下標籤、寫摘要，再存進 Notion。使用 Cloudflare Workers。"] },
  { name: "ai-english-tutor", link: "https://github.com/gagahsu/ai-english-tutor",
    text: ["Turns a PDF handout into a spoken English lesson, with corrections and a summary after class. Node.js. In progress.",
           "把 PDF 講義變成英語口說課，會糾錯，課後也有摘要。使用 Node.js，開發中。"] },
  { name: "AI Salon",
    text: ["A shared workspace where several AI agents exchange messages and tasks through MCP. Cloudflare Workers and D1. Private code.",
           "讓多個 AI agent 透過 MCP 交換訊息和任務的共用空間。使用 Cloudflare Workers 和 D1，程式碼未公開。"] },
];

const JOBS = [
  { when: ["Dec 2025 – present", "2025/12 – 迄今"], org: ["ONCE, Tainan", "万十科技"], role: ["Senior Engineer", "資深工程師"],
    text: ["Lead a client project and teach Java, Spring Boot, Angular, MySQL and Docker.", "帶領客戶專案，並教授 Java、Spring Boot、Angular、MySQL 和 Docker。"] },
  { when: ["Sep – Dec 2025", "2025/09 – 2025/12"], org: ["National Institute of Cyber Security", "國家資通安全研究院"], role: ["Associate Researcher", "副研究員"],
    text: ["Vue 3 front end for a data-exchange platform used by government agencies.", "以 Vue 3 開發政府機關資料交換平台的前端。"] },
  { when: ["Nov 2018 – Sep 2025", "2018/11 – 2025/09"], org: ["Innolux Corporation", "群創光電"], role: ["Senior Engineer, promoted twice", "主任工程師（兩次晉升）"],
    text: ["Manufacturing, retail and robot systems. Automated report data collection, with each project saving the work of 1 to 1.5 full-time staff.", "開發製造、零售和機器人系統，並將報表資料的收集與處理自動化，每個專案省下 1 到 1.5 個人力。"] },
  { when: ["Jan 2017 – Oct 2018", "2017/01 – 2018/10"], org: ["International Integrated Systems (IISI)", "資拓宏宇"], role: ["Associate Engineer", "副工程師"],
    text: ["Maintained the traffic control system for a 24-hour highway control center, in Java and MySQL.", "維護 24 小時運作的高速公路交控中心系統，使用 Java 和 MySQL。"] },
  { when: ["Jul 2012 – Jan 2017", "2012/07 – 2017/01"], org: ["Evergreen International", "長榮國際"], role: ["Senior Engineer", "資深工程師"],
    text: ["Group-wide HR system in Java, Spring and Hibernate. Fixed-asset and container systems on Oracle.", "以 Java、Spring、Hibernate 開發集團人事系統，並負責使用 Oracle 的固定資產與貨櫃系統。"] },
];

const SKILLS = [
  [["Back end", "後端"], "Java, Spring, Spring Boot, Hibernate, Node.js, REST, OpenAPI, WebSocket, JWT"],
  [["Front end", "前端"], "Vue 3, Angular, TypeScript, PrimeVue, Tailwind CSS"],
  [["Data", "資料"], "PostgreSQL, MySQL, Oracle, MongoDB, Azure Cosmos DB, Redis, Kafka"],
  [["Operations", "維運"], "Azure, Docker, Nginx, GitHub Actions, OpenTelemetry, Graylog, OpenSearch"],
  [["Testing", "測試"], "Cypress, K6"],
  [["AI", "AI"], "Claude Code, Gemini CLI, MCP servers, OpenAI fine-tuning, YOLOv8"],
];

const EDUCATION = [
  ["M.S. in Information Management, National Yunlin University of Science and Technology, 2012", "國立雲林科技大學 資訊管理碩士，2012"],
  ["B.S. in Information Management, National United University, 2009", "國立聯合大學 資訊管理學士，2009"],
  ["Technical Leaders Program, Taiwan AI Academy, 2023. First place, final project", "台灣人工智慧學校 技術領袖班，2023，期末專題第一名"],
  ["Mandarin Chinese (native), English (intermediate)", "中文（母語）、英文（中級）"],
];

/* ---------- Language ---------- */

let zh = false;
const t = (pair) => pair[zh ? 1 : 0];
const byId = (id) => document.getElementById(id);

function renderLists() {
  byId("workList").innerHTML = WORK.map((w) => `
    <article class="tile work${w.wide ? " wide" : ""}">
      <h3>${t(w.title)}</h3><p>${t(w.text)}</p><p class="tech">${w.tech}</p>
    </article>`).join("");
  byId("projectList").innerHTML = PROJECTS.map((p) => `
    <li><h3>${p.name}</h3><p>${t(p.text)}</p>${p.link ? `<a href="${p.link}" aria-label="${p.name} on GitHub">GitHub</a>` : ""}</li>`).join("");
  byId("jobList").innerHTML = JOBS.map((j) => `
    <li><div><h3>${t(j.org)}</h3><p class="when">${t(j.when)}</p></div><div><strong>${t(j.role)}</strong><p>${t(j.text)}</p></div></li>`).join("");
  byId("skillList").innerHTML = SKILLS.map(([k, v]) => `<dt>${t(k)}</dt><dd>${v}</dd>`).join("");
  byId("eduList").innerHTML = EDUCATION.map((e) => `<li>${t(e)}</li>`).join("");
}

function setLanguage(toZh) {
  zh = toZh;
  document.documentElement.lang = zh ? "zh-Hant" : "en";
  for (const el of document.querySelectorAll("[data-zh]")) {
    el.dataset.en ??= el.textContent;
    el.textContent = zh ? el.dataset.zh : el.dataset.en;
  }
  const button = byId("lang");
  button.textContent = zh ? "EN" : "中文";
  button.lang = zh ? "en" : "zh-Hant";
  button.setAttribute("aria-label", zh ? "Switch to English" : "切換成中文");
  renderLists();
  draw();
}

/* ---------- Kafka buffer simulation ---------- */

const NORMAL = 4, PEAK = 12, DRAIN = 6, LIMIT = 8, PEAK_TICKS = 30, CELLS = 40, PER_CELL = 5;
const sim = { queue: 0, peakLeft: 0, inflow: NORMAL, load: NORMAL, tick: 0 };

function step(s, buffered) {
  s.tick += 1;
  s.inflow = s.peakLeft > 0 ? PEAK : NORMAL;
  s.peakLeft = Math.max(0, s.peakLeft - 1);
  if (buffered) {
    s.queue += s.inflow;
    s.load = Math.min(s.queue, DRAIN);
    s.queue -= s.load;
  } else {
    s.load = s.inflow;
    s.queue = 0;
  }
}

function draw() {
  const buffered = byId("buffer").checked;
  const over = sim.load > LIMIT;
  const busy = sim.inflow === PEAK;
  const parts = [];

  // vehicles
  [40, 110, 180].forEach((y, i) => {
    const lit = busy || i === 1;
    parts.push(`<g transform="translate(6 ${y - 22})" opacity="${lit ? 1 : .45}">
      <rect x="10" y="0" width="52" height="24" rx="3" fill="#ffcf33"/><path d="M36 0v24" stroke="#c99400" stroke-width="2"/>
      <rect x="0" y="24" width="78" height="14" rx="5" fill="#fff"/><circle cx="17" cy="40" r="7" fill="#12172b"/><circle cx="61" cy="40" r="7" fill="#12172b"/></g>`);
    if (lit) for (let k = 0; k < 3; k++) {
      const x = 96 + ((sim.tick * 9 + k * 34 + i * 12) % 102);
      parts.push(`<rect x="${x}" y="${y - 6}" width="12" height="12" rx="2" fill="#ffcf33"/>`);
    }
  });

  // buffer
  if (buffered) {
    const full = Math.min(CELLS, Math.ceil(sim.queue / PER_CELL));
    for (let c = 0; c < CELLS; c++) {
      const col = Math.floor(c / 5), row = 4 - (c % 5);
      parts.push(`<rect x="${218 + col * 25}" y="${50 + row * 25}" width="21" height="21" rx="3" fill="${c < full ? "#ffcf33" : "#3d57ec"}"/>`);
    }
  } else {
    parts.push(`<path d="M214 111H420" stroke="#fff" stroke-width="3" stroke-dasharray="8 8" opacity=".6"/>`);
    for (let k = 0; k < (busy ? 7 : 3); k++) {
      parts.push(`<rect x="${214 + ((sim.tick * 9 + k * 30) % 206)}" y="${busy ? 86 + (k % 3) * 20 : 105}" width="12" height="12" rx="2" fill="#ffcf33"/>`);
    }
  }
  const out = buffered ? 2 : 0;
  for (let k = 0; k < out; k++) parts.push(`<rect x="${428 + ((sim.tick * 6 + k * 30) % 60)}" y="105" width="12" height="12" rx="2" fill="#ffcf33"/>`);

  // database: liquid level is the load, dashed line is the limit
  const h = Math.min(150, (sim.load / LIMIT) * 118), top = 195 - h, colour = over ? "#ff6a5c" : "#9fb0ff";
  parts.push(`<path d="M506 42v153a56 16 0 0 0 112 0V42z" fill="#1a31b4"/>
    <path d="M506 ${top}v${h}a56 16 0 0 0 112 0v${-h}z" fill="${colour}"/><ellipse cx="562" cy="${top}" rx="56" ry="16" fill="${over ? "#ff9c92" : "#c9d2ff"}"/>
    <ellipse cx="562" cy="42" rx="56" ry="16" fill="none" stroke="#fff" stroke-width="3"/><path d="M506 42v153a56 16 0 0 0 112 0V42" fill="none" stroke="#fff" stroke-width="3"/>
    <path d="M498 77H626" stroke="#fff" stroke-width="2" stroke-dasharray="6 5"/>`);
  byId("scene").innerHTML = parts.join("");

  byId("rIn").textContent = sim.inflow * 10 + (zh ? "/秒" : "/s");
  byId("rQ").textContent = buffered ? sim.queue : "–";
  const db = byId("rDb");
  db.textContent = Math.round((sim.load / LIMIT) * 100) + "%" + (over ? (zh ? " 過載" : " over") : "");
  db.classList.toggle("over", over);
}

const still = matchMedia("(prefers-reduced-motion: reduce)");
function sendPeak() {
  sim.peakLeft = PEAK_TICKS;
  // With reduced motion, jump straight to the height of the peak.
  if (still.matches) { sim.queue = 0; for (let i = 0; i < PEAK_TICKS; i++) step(sim, byId("buffer").checked); draw(); }
}

byId("peak").addEventListener("click", sendPeak);
byId("buffer").addEventListener("change", () => { still.matches ? sendPeak() : draw(); });
byId("lang").addEventListener("click", () => {
  setLanguage(!zh);
  try { localStorage.setItem("lang", zh ? "zh" : "en"); } catch { /* storage unavailable */ }
});

let saved = null;
try { saved = localStorage.getItem("lang"); } catch { /* storage unavailable */ }
setLanguage(saved ? saved === "zh" : navigator.language.toLowerCase().startsWith("zh"));
sendPeak();
setInterval(() => { if (!still.matches && !document.hidden) { step(sim, byId("buffer").checked); draw(); } }, 100);
