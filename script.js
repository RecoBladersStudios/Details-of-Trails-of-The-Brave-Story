const sections = {
  storybible: {title:"STORY BIBLE", subtitle:"The complete reference document for the universe.", type:"text", file:"storybible.txt", label:"STORY BIBLE / MASTER DOCUMENT"},
  volumes: {title:"VOLUMES", subtitle:"The volume archive. Add reading information and volume records in the text document.", type:"text", file:"volumes.txt", label:"VOLUMES / READING ARCHIVE"},
  characters: {title:"CHARACTERS", subtitle:"Profiles and records of the people who shape the story.", type:"json", file:"characters.json", label:"CHARACTER DATABASE"},
  dimensions: {title:"DIMENSIONS", subtitle:"The realms, their rulers, histories and defining details.", type:"json", file:"dimensions.json", label:"DIMENSION DATABASE"},
  seals: {title:"THE NINE SEALS", subtitle:"Records of the Seals, their powers and their origins.", type:"json", file:"seals.json", label:"SEAL DATABASE"},
  timeline: {title:"TIMELINE", subtitle:"A chronological record of established events.", type:"json", file:"timeline.json", label:"CHRONOLOGICAL RECORD"},
  wars: {title:"WARS & CONFLICTS", subtitle:"Historical conflicts and their documented outcomes.", type:"json", file:"wars.json", label:"CONFLICT DATABASE"},
  locations: {title:"LOCATIONS", subtitle:"Places, settlements and significant sites.", type:"json", file:"locations.json", label:"LOCATION DATABASE"},
  relationships: {title:"RELATIONSHIPS", subtitle:"Character connections, family links and alliances.", type:"json", file:"relationships.json", label:"RELATIONSHIP DATABASE"},
  archives: {title:"ARCHIVES", subtitle:"Books, records, documents and preserved information.", type:"json", file:"archives.json", label:"DOCUMENT ARCHIVE"},
  updates: {title:"UPDATES", subtitle:"A record of additions and changes made to this archive.", type:"json", file:"updates.json", label:"ARCHIVE CHANGELOG"}
};
const app = document.getElementById("app");
const navLinks = document.getElementById("navLinks");
const menuToggle = document.getElementById("menuToggle");

function escapeHTML(value="") {
  return String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
function homeMarkup() {
  return document.querySelector("#home") ? null : null;
}
function setActiveNav(key) {
  document.querySelectorAll("[data-nav]").forEach(a => a.classList.toggle("active", a.dataset.nav === key));
}
function renderHome() {
  document.getElementById("home").style.display = "";
  document.getElementById("library").style.display = "";
  document.querySelector(".intro-strip").style.display = "";
  document.querySelector(".quote-band").style.display = "";
  document.querySelector(".footer").style.display = "";
  document.querySelectorAll(".content-page").forEach(el => el.remove());
  setActiveNav("home");
  window.scrollTo({top:0,behavior:"smooth"});
}
async function renderSection(key) {
  const section = sections[key];
  if (!section) return renderHome();
  document.getElementById("home").style.display = "none";
  document.getElementById("library").style.display = "none";
  document.querySelector(".intro-strip").style.display = "none";
  document.querySelector(".quote-band").style.display = "none";
  document.querySelector(".footer").style.display = "none";
  document.querySelectorAll(".content-page").forEach(el => el.remove());
  setActiveNav(key);
  const page = document.createElement("section");
  page.className = "content-page";
  page.innerHTML = `
    <a class="back-home" href="#home">← BACK TO ARCHIVE</a>
    <div class="page-topline"><span>THE TRAILS OF THE BRAVE</span><span>／</span><span>RECORD ${Object.keys(sections).indexOf(key)+1}</span></div>
    <h1 class="page-title">${escapeHTML(section.title)}</h1>
    <p class="page-subtitle">${escapeHTML(section.subtitle)}</p>
    <div class="search-row" id="searchRow" hidden><input id="recordSearch" type="search" placeholder="Search this section..." aria-label="Search records"><button id="clearSearch" type="button">CLEAR</button></div>
    <div class="document-panel">
      <div class="document-toolbar"><span class="document-label">${escapeHTML(section.label)}</span><span class="document-status">${section.type === "text" ? "PLAIN TEXT DOCUMENT" : "STRUCTURED JSON RECORDS"}</span></div>
      <div id="sectionContent"><div class="empty-state"><strong>LOADING RECORDS</strong>Opening the archive file…</div></div>
    </div>
    <div class="page-footer">THE TRAILS OF THE BRAVE <span>•</span> ARCHIVE RECORD</div>`;
  document.getElementById("app").appendChild(page);
  window.scrollTo({top:0,behavior:"smooth"});
  const target = page.querySelector("#sectionContent");
  try {
    const response = await fetch(section.file, {cache:"no-store"});
    if (!response.ok) throw new Error(`Could not find ${section.file} (HTTP ${response.status}).`);
    if (section.type === "text") {
      const text = await response.text();
      const pre = document.createElement("div");
      pre.className = "document-text";
      pre.textContent = text.trim() ? text : "";
      target.replaceChildren(pre);
    } else {
      const data = await response.json();
      const records = Array.isArray(data) ? data : (data.items || []);
      if (!records.length) {
        target.innerHTML = `<div class="empty-state"><strong>NO RECORDS ADDED YET</strong>This section is ready for your entries. Open <b>${escapeHTML(section.file)}</b> and add records using the format shown in README.txt.</div>`;
      } else {
        page.querySelector("#searchRow").hidden = false;
        target.innerHTML = `<div class="records-grid">${records.map((record,i) => recordCard(record,i)).join("")}</div>`;
        const search = page.querySelector("#recordSearch");
        search.addEventListener("input", () => filterRecords(target, search.value));
        page.querySelector("#clearSearch").addEventListener("click", () => {search.value="";filterRecords(target,"");});
      }
    }
  } catch (error) {
    target.innerHTML = `<div class="empty-state"><strong>THIS SECTION COULD NOT BE LOADED</strong>${escapeHTML(error.message)}<br><br>Check that the file exists, contains valid content and that the site is being opened through a local server or web host.</div>`;
  }
}
function recordCard(record,index) {
  const title = record.title || record.name || record.event || `RECORD ${index+1}`;
  const description = record.description || record.details || record.summary || "";
  const meta = [record.category,record.date,record.dimension,record.status].filter(Boolean).join(" · ");
  const extra = Object.entries(record).filter(([k,v]) => !["title","name","event","description","details","summary","category","date","dimension","status"].includes(k) && typeof v !== "object").map(([k,v]) => `<p><b>${escapeHTML(k.replace(/_/g," "))}:</b> ${escapeHTML(v)}</p>`).join("");
  return `<article class="record-card" data-search="${escapeHTML(JSON.stringify(record).toLowerCase())}">${meta?`<div class="record-meta">${escapeHTML(meta)}</div>`:""}<h3>${escapeHTML(title)}</h3>${description?`<p>${escapeHTML(description)}</p>`:""}${extra}</article>`;
}
function filterRecords(target,query) {
  const q = query.toLowerCase().trim();
  target.querySelectorAll(".record-card").forEach(card => card.style.display = card.dataset.search.includes(q) ? "" : "none");
}
function route() {
  const key = location.hash.replace("#","") || "home";
  if (key === "home") renderHome();
  else renderSection(key);
}
window.addEventListener("hashchange", route);
menuToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
navLinks.addEventListener("click", e => {
  if (e.target.closest("a")) {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded","false");
  }
});
route();
