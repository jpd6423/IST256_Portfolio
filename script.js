/* Generated with Claude (Anthropic, 2026). Reference: Anthropic. (2026). Claude (Sonnet 5.5 version) [Large language model]. https://claude.ai */
const skills = [
  { name: "Leadership", type: "Interpersonal", level: "Strong", pct: 85,
    text: "Guiding teams toward shared goals, delegating clearly, and keeping everyone motivated and accountable." },
  { name: "French", type: "Languages", level: "Conversational+", pct: 75,
    text: "Able to communicate in French, which supports collaboration with international teammates and clients." },
  { name: "Python", type: "Technical", level: "Proficient", pct: 80,
    text: "Writing scripts and programs to automate tasks, work with data, and solve problems." },
  { name: "HTML", type: "Technical", level: "Proficient", pct: 85,
    text: "Building structured, accessible web pages with clean semantic markup." },
  { name: "JavaScript", type: "Technical", level: "Proficient", pct: 75,
    text: "Adding interactivity to websites, from dynamic content to user-driven features." }
];

/* ---------- Skills ---------- */
const tabsEl = document.getElementById("tabs");
const chipsEl = document.getElementById("chips");
const detailEl = document.getElementById("detail");
const categories = ["All", ...new Set(skills.map(s => s.type))];

categories.forEach((cat, i) => {
  const b = document.createElement("button");
  b.className = "tab"; b.type = "button";
  b.setAttribute("role", "tab");
  b.setAttribute("aria-selected", i === 0);
  b.textContent = cat;
  b.addEventListener("click", () => {
    tabsEl.querySelectorAll(".tab").forEach(t => t.setAttribute("aria-selected", t === b));
    chipsEl.querySelectorAll(".chip").forEach(c =>
      c.classList.toggle("hidden", cat !== "All" && c.dataset.type !== cat));
  });
  tabsEl.appendChild(b);
});

skills.forEach(s => {
  const b = document.createElement("button");
  b.className = "chip"; b.type = "button";
  b.dataset.type = s.type;
  b.setAttribute("aria-pressed", "false");
  b.innerHTML = `${s.name}<small>${s.level}</small>`;
  b.addEventListener("click", () => select(s, b));
  chipsEl.appendChild(b);
});

function select(skill, chip) {
  chipsEl.querySelectorAll(".chip").forEach(c => c.setAttribute("aria-pressed", c === chip));
  detailEl.innerHTML = `
    <h3>${skill.name} <small>(${skill.type})</small></h3>
    <p>${skill.text}</p>
    <div class="bar" role="img" aria-label="${skill.level}"><span></span></div>`;
  requestAnimationFrame(() => {
    detailEl.querySelector(".bar span").style.width = skill.pct + "%";
  });
}
select(skills[0], chipsEl.firstElementChild);

// Static skill list for the PDF resume
document.getElementById("resumeSkills").innerHTML = skills
  .map(s => `<div class="r-chip">${s.name}<small>${s.level}</small></div>`).join("");

/* ---------- Zoom ---------- */
const MIN = 0.8, MAX = 1.8, STEP = 0.1;
const resetBtn = document.getElementById("zoomReset");
let zoom = 1;
try { zoom = parseFloat(localStorage.getItem("zoom")) || 1; } catch (e) {}

function setZoom(z) {
  zoom = Math.min(MAX, Math.max(MIN, Math.round(z * 10) / 10));
  document.documentElement.style.setProperty("--zoom", zoom);
  resetBtn.textContent = Math.round(zoom * 100) + "%";
  try { localStorage.setItem("zoom", zoom); } catch (e) {}
}
document.getElementById("zoomIn").addEventListener("click", () => setZoom(zoom + STEP));
document.getElementById("zoomOut").addEventListener("click", () => setZoom(zoom - STEP));
resetBtn.addEventListener("click", () => setZoom(1));
setZoom(zoom);

/* ---------- PDF download ---------- */
const btn = document.getElementById("download");
btn.addEventListener("click", async () => {
  if (typeof html2pdf === "undefined") { window.print(); return; }
  btn.disabled = true;
  btn.textContent = "Preparing...";
  try {
    await html2pdf().set({
      margin: 0,
      filename: "Joris_Daub_Resume.pdf",
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true, scrollY: 0 },
      jsPDF: { unit: "px", format: [816, 1056], orientation: "portrait", hotfixes: ["px_scaling"] }
    }).from(document.getElementById("resume")).save();
  } catch (err) {
    alert("The PDF could not be created. Please try again with an internet connection.");
  } finally {
    btn.disabled = false;
    btn.textContent = "Resume (PDF)";
  }
});
