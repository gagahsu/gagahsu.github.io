"use strict";

/* Content: [English, Traditional Chinese] */

const MORE_WORK = [
  { tech: "Angular, Spring Boot, PostgreSQL",
    title: ["AI product selection for a retail client", "零售客戶的 AI 選品系統"],
    text: ["I led the team: requirements with the client, specification, database design and code review.",
           "帶領團隊，負責訪談需求、撰寫規格、設計資料庫和 code review。"] },
  { tech: "Vue 3, ETL",
    title: ["Data exchange for government agencies", "政府機關資料交換平台"],
    text: ["Front end for running ETL jobs, with a visual pipeline editor and de-identification settings.",
           "執行與監控 ETL 作業的前端，包含視覺化流程編輯器和去識別化設定。"] },
  { tech: "Vue 3, Node.js, Electron",
    title: ["Tracking for mobile robots", "自主移動機器人（AMR）追蹤"],
    text: ["Route planning and a map-marking tool, packaged as a desktop app.",
           "路線規劃和地圖標註工具，打包成桌面應用程式。"] },
];

const PROJECTS = [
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
    text: ["Lead a client project and teach full-stack development. 37 trainees so far; about 90% of the first three groups found jobs.", "帶領客戶專案並教授全端開發，至今 37 位學員，前三班約九成已就業。"] },
  { when: ["Sep – Dec 2025", "2025/09 – 2025/12"], org: ["National Institute of Cyber Security", "國家資通安全研究院"], role: ["Associate Researcher", "副研究員"],
    text: ["Vue 3 front end for a data-exchange platform used by government agencies.", "以 Vue 3 開發政府機關資料交換平台的前端。"] },
  { when: ["Nov 2018 – Sep 2025", "2018/11 – 2025/09"], org: ["Innolux Corporation", "群創光電"], role: ["Senior Engineer, promoted twice", "主任工程師（兩次晉升）"],
    text: ["Manufacturing, retail and robot systems. Automated report data collection, with each project saving the work of 1 to 1.5 full-time staff.", "開發製造、零售和機器人系統，並將報表資料的收集與處理自動化，每個專案省下 1 到 1.5 個人力。"] },
  { when: ["Jan 2017 – Oct 2018", "2017/01 – 2018/10"], org: ["International Integrated Systems (IISI)", "資拓宏宇"], role: ["Associate Engineer", "副工程師"],
    text: ["Maintained the traffic control system for a 24-hour highway control center, in Java and MySQL.", "維護 24 小時運作的高速公路交控中心系統，使用 Java 和 MySQL。"] },
  { when: ["Jul 2012 – Jan 2017", "2012/07 – 2017/01"], org: ["Evergreen International", "長榮國際"], role: ["Senior Engineer", "資深工程師"],
    text: ["Group-wide HR system in Java, Spring and Hibernate. Replacing manual fixed-asset work cut processing time by about 80%.", "以 Java、Spring、Hibernate 開發集團人事系統；以系統取代人工固定資產作業，處理時間減少約 80%。"] },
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

let zh = false;
const t = (pair) => pair[zh ? 1 : 0];
const byId = (id) => document.getElementById(id);

function renderLists() {
  byId("moreWork").innerHTML = MORE_WORK.map((w) => `
    <article><h3>${t(w.title)}</h3><p>${t(w.text)}</p><p class="tech">${w.tech}</p></article>`).join("");
  byId("projectList").innerHTML = PROJECTS.map((p) => `
    <li><h3>${p.link ? `<a href="${p.link}">${p.name}</a>` : p.name}</h3><p>${t(p.text)}</p></li>`).join("");
  byId("jobList").innerHTML = JOBS.map((j) => `
    <li><div><h3>${t(j.org)}</h3><p>${t(j.when)}</p></div><div><strong>${t(j.role)}</strong><p>${t(j.text)}</p></div></li>`).join("");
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
}

byId("lang").addEventListener("click", () => {
  setLanguage(!zh);
  try { localStorage.setItem("lang", zh ? "zh" : "en"); } catch { /* storage unavailable */ }
});

let saved = null;
try { saved = localStorage.getItem("lang"); } catch { /* storage unavailable */ }
setLanguage(saved ? saved === "zh" : navigator.language.toLowerCase().startsWith("zh"));
