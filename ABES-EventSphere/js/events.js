/* ABES EventSphere - event data, rendering, filtering, countdown */
const CATEGORIES = ["Technical", "Cultural", "Literary", "Sports", "Workshops", "Competitions"];
// SAMPLE DATA. To use a real photo, put it in images/events/ and set image: "images/events/name.jpg"
const EVENTS = [
  { id: 1, name: "TechNova 2027", category: "Technical", date: "2027-01-15", time: "10:00 AM", venue: "Main Auditorium", club: "Tech Council", fee: "Free", hue: 226, image: null,
    description: "A technical innovation festival with project demos, expert talks and a hackathon final.",
    expect: ["Student project showcase", "Talks from invited speakers", "Hackathon final round", "Certificates for finalists"] },
  { id: 2, name: "CodeSprint", category: "Competitions", date: "2027-01-20", time: "11:00 AM", venue: "Computer Lab", club: "Coding Club", fee: "Free", hue: 262, image: null,
    description: "A timed coding contest with algorithm and debugging rounds.",
    expect: ["Two timed rounds", "Solo or pair entry", "Carry your college ID", "Top three get prizes"] },
  { id: 3, name: "Manthan", category: "Cultural", date: "2027-01-25", time: "4:00 PM", venue: "Open Air Theatre", club: "Kalakrit", fee: "Free", hue: 300, image: null,
    description: "An evening of dance, music and theatre performances by student groups.",
    expect: ["Group and solo performances", "Open audience seating", "Performer slots by registration"] },
  { id: 4, name: "Battle of Bands", category: "Cultural", date: "2027-01-28", time: "5:30 PM", venue: "Main Stage", club: "Creative-U", fee: "Free", hue: 340, image: null,
    description: "Student bands compete live for the campus music title.",
    expect: ["20-minute sets per band", "Sound check from 3:00 PM", "Own instruments except drums"] },
  { id: 5, name: "Literary Conclave", category: "Literary", date: "2027-02-02", time: "2:00 PM", venue: "Seminar Hall", club: "Minerva", fee: "Free", hue: 28, image: null,
    description: "Poetry, debate and storytelling sessions for writers and speakers.",
    expect: ["Open mic poetry", "Parliamentary debate", "Short story reading"] },
  { id: 6, name: "Sports Fiesta", category: "Sports", date: "2027-02-08", time: "9:00 AM", venue: "Sports Ground", club: "Sports Committee", fee: "Free", hue: 150, image: null,
    description: "Inter-department matches and track events across the day.",
    expect: ["Cricket, football and relay", "Department teams", "Bring sports shoes and ID"] },
  { id: 7, name: "Green Campus Workshop", category: "Workshops", date: "2027-02-12", time: "11:00 AM", venue: "Seminar Hall", club: "Environ", fee: "Free", hue: 175, image: null,
    description: "A hands-on workshop on campus sustainability and waste reduction.",
    expect: ["Hands-on activity", "Limited seats", "Participation certificate"] }
];

const ANNOUNCEMENTS = [
  { type: "Deadline", date: "2026-12-20", title: "TechNova 2027 registrations close on 10 January", text: "Submit your registration form before the deadline. Late entries will not be accepted." },
  { type: "Schedule", date: "2026-12-18", title: "CodeSprint moves to an 11:00 AM start", text: "The first round now begins at 11:00 AM. Reporting time is 10:30 AM." },
  { type: "Venue", date: "2026-12-15", title: "Battle of Bands shifts to the Main Stage", text: "The event is no longer at the Open Air Theatre. Sound check starts at 3:00 PM." },
  { type: "Competition", date: "2026-12-12", title: "Manthan performer slots are open", text: "Dance, music and theatre groups can register until 20 January." },
  { type: "Instructions", date: "2026-12-10", title: "Carry your college ID to every event", text: "Entry to competitions and sports venues needs a valid ID card." }
];

const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const fmtDate = d => new Date(d + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
const todayStr = () => { const n = new Date(); return n.getFullYear() + "-" + String(n.getMonth() + 1).padStart(2, "0") + "-" + String(n.getDate()).padStart(2, "0"); };
const statusOf = e => (e.date >= todayStr() ? "Upcoming" : "Past");
const sorted = () => EVENTS.slice().sort((a, b) => a.date.localeCompare(b.date));
const nextEvent = () => sorted().find(e => statusOf(e) === "Upcoming");

function artFor(e, w = 640, h = 360) {
  const s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="hsl(${e.hue} 70% 38%)"/><stop offset="1" stop-color="hsl(${(e.hue + 50) % 360} 70% 26%)"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#g)"/><circle cx="${w * .82}" cy="${h * .25}" r="${h * .45}" fill="#fff" fill-opacity=".08"/><text x="28" y="${h - 30}" font-family="Poppins,Arial,sans-serif" font-size="${h * .12}" font-weight="700" fill="#fff">${esc(e.name)}</text></svg>`;
  return "data:image/svg+xml;utf8," + encodeURIComponent(s);
}
const imgOf = e => e.image || artFor(e);

function eventCard(e) {
  const past = statusOf(e) === "Past";
  return `<article class="card event-card"><img src="${imgOf(e)}" alt="" width="640" height="360" loading="lazy">
    <div class="card-body"><div class="row"><span class="badge">${esc(e.category)}</span><span class="muted small">${fmtDate(e.date)}</span></div>
    <h3>${esc(e.name)}</h3><p class="muted small">${esc(e.venue)}, hosted by ${esc(e.club)}</p><p>${esc(e.description)}</p>
    <div class="actions"><a class="btn btn-ghost" href="event-details.html?id=${e.id}">View details</a>${past ? "" : `<a class="btn" href="registration.html?event=${e.id}">Register now</a>`}</div></div></article>`;
}

function noticeHTML(a) {
  return `<article class="notice" data-type="${esc(a.type)}"><div><span class="badge">${esc(a.type)}</span><div class="muted small">${fmtDate(a.date)}</div></div><div><h3>${esc(a.title)}</h3><p>${esc(a.text)}</p></div></article>`;
}

function startCountdown(el) {
  const n = nextEvent();
  if (!n) { el.innerHTML = "<h2 class='h3'>No upcoming events</h2><p class='muted'>Check back soon for new events.</p>"; return; }
  const m = n.time.match(/(\d+):(\d+) (AM|PM)/);
  const hh = String((+m[1] % 12) + (m[3] === "PM" ? 12 : 0)).padStart(2, "0");
  const target = new Date(`${n.date}T${hh}:${m[2]}:00`);
  el.innerHTML = `<p class="muted small">Next event</p><h2 style="font-size:1.5rem">${esc(n.name)}</h2>
    <p class="muted">${fmtDate(n.date)}, ${esc(n.time)}<br>${esc(n.venue)}</p>
    <div class="count" role="timer" aria-label="Time until ${esc(n.name)}"><div><b data-u="d">0</b><span>days</span></div><div><b data-u="h">0</b><span>hours</span></div><div><b data-u="m">0</b><span>minutes</span></div><div><b data-u="s">0</b><span>seconds</span></div></div>
    <a class="btn" href="registration.html?event=${n.id}">Register now</a>`;
  const set = (u, v) => { el.querySelector(`[data-u="${u}"]`).textContent = v; };
  const tick = () => {
    const d = Math.max(0, target - new Date()), s = Math.floor(d / 1000);
    set("d", Math.floor(s / 86400)); set("h", Math.floor(s % 86400 / 3600)); set("m", Math.floor(s % 3600 / 60)); set("s", s % 60);
  };
  tick(); setInterval(tick, 1000);
}

function initHome() {
  const next = document.getElementById("next-event"); if (next) startCountdown(next);
  const feat = document.getElementById("featured-events");
  if (feat) feat.innerHTML = sorted().filter(e => statusOf(e) === "Upcoming").slice(0, 3).map(eventCard).join("");
  const stats = document.getElementById("stats");
  if (stats) {
    const clubs = new Set(EVENTS.map(e => e.club)).size, cats = new Set(EVENTS.map(e => e.category)).size;
    stats.innerHTML = [[EVENTS.length, "events listed"], [cats, "categories"], [clubs, "organising clubs"], [ANNOUNCEMENTS.length, "latest announcements"]]
      .map(([n, l]) => `<div class="stat"><b>${n}</b>${l}</div>`).join("");
  }
  const ann = document.getElementById("home-announcements");
  if (ann) ann.innerHTML = ANNOUNCEMENTS.slice(0, 3).map(noticeHTML).join("");
}

function initEventsPage() {
  const grid = document.getElementById("event-grid"); if (!grid) return;
  const chips = document.getElementById("filters"), search = document.getElementById("search"), count = document.getElementById("result-count");
  let cat = "All";
  chips.innerHTML = ["All", ...CATEGORIES].map(c => `<button type="button" class="chip" data-cat="${c}" aria-pressed="${c === "All"}">${c}</button>`).join("");
  const render = () => {
    const q = search.value.trim().toLowerCase();
    const list = sorted().filter(e => (cat === "All" || e.category === cat) && (!q || (e.name + " " + e.venue + " " + e.club + " " + e.description).toLowerCase().includes(q)));
    grid.innerHTML = list.length ? list.map(eventCard).join("") : `<div class="empty" style="grid-column:1/-1">No events match your search. Clear the search or pick another category.</div>`;
    count.textContent = `${list.length} event${list.length === 1 ? "" : "s"} shown`;
  };
  chips.addEventListener("click", ev => {
    const b = ev.target.closest("[data-cat]"); if (!b) return;
    cat = b.dataset.cat;
    chips.querySelectorAll(".chip").forEach(c => c.setAttribute("aria-pressed", c === b));
    render();
  });
  search.addEventListener("input", render);
  render();
  const body = document.getElementById("schedule-body");
  if (body) body.innerHTML = sorted().map(e => `<tr><td>${fmtDate(e.date)}</td><td>${esc(e.time)}</td><td><a href="event-details.html?id=${e.id}">${esc(e.name)}</a></td><td>${esc(e.venue)}</td><td>${esc(e.category)}</td></tr>`).join("");
}

function initDetails() {
  const host = document.getElementById("event-detail"); if (!host) return;
  const id = Number(new URLSearchParams(location.search).get("id"));
  const e = EVENTS.find(x => x.id === id);
  if (!e) { host.innerHTML = `<div class="empty"><h2>Event not found</h2><p>This event does not exist or the link is incorrect.</p><a class="btn" href="events.html">See all events</a></div>`; return; }
  document.title = `${e.name} | ABES EventSphere`;
  const past = statusOf(e) === "Past";
  host.innerHTML = `<div class="detail"><div><img src="${imgOf(e)}" alt="" width="640" height="360"><h2 style="margin-top:1.5rem">About this event</h2><p>${esc(e.description)}</p>
    <h3>What to expect</h3><ul>${e.expect.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>
    <aside class="card" style="padding:1.5rem"><span class="badge${past ? " past" : ""}">${statusOf(e)}</span><h1 style="font-size:1.8rem;margin-top:.6rem">${esc(e.name)}</h1>
    <dl class="facts"><div><dt>Category</dt><dd>${esc(e.category)}</dd></div><div><dt>Date</dt><dd>${fmtDate(e.date)}</dd></div><div><dt>Time</dt><dd>${esc(e.time)}</dd></div><div><dt>Venue</dt><dd>${esc(e.venue)}</dd></div><div><dt>Hosted by</dt><dd>${esc(e.club)}</dd></div><div><dt>Fee</dt><dd>${esc(e.fee)}</dd></div></dl>
    <div class="actions">${past ? "" : `<a class="btn" href="registration.html?event=${e.id}">Register now</a>`}<a class="btn btn-ghost" href="events.html">Back to events</a></div></aside></div>`;
}

function initAnnouncements() {
  const host = document.getElementById("announcement-list"); if (!host) return;
  host.innerHTML = ANNOUNCEMENTS.map(noticeHTML).join("");
}

document.addEventListener("DOMContentLoaded", () => { initHome(); initEventsPage(); initDetails(); initAnnouncements(); });
