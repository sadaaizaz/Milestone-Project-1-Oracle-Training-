/* ABES EventSphere - shared UI: theme, header, footer, toast */
(function () {
  var t = null;
  try { t = localStorage.getItem("es-theme"); } catch (e) {}
  document.documentElement.dataset.theme = t || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
})();

const NAV = [["index.html", "Home"], ["events.html", "Events"], ["gallery.html", "Gallery"], ["announcements.html", "Announcements"], ["contact.html", "Contact"]];

function toast(msg) {
  const el = document.createElement("div");
  el.className = "toast"; el.setAttribute("role", "status"); el.textContent = msg;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 3000);
}

function buildHeader() {
  const host = document.getElementById("site-header");
  if (!host) return;
  const page = location.pathname.split("/").pop() || "index.html";
  const links = NAV.map(([href, label]) =>
    `<li><a href="${href}"${href === page ? ' aria-current="page"' : ""}>${label}</a></li>`).join("");
  host.className = "site-header";
  host.innerHTML = `<div class="wrap nav-bar">
    <a class="brand" href="index.html"><img src="images/logo.png" alt="" width="38" height="38">ABES EventSphere</a>
    <ul class="nav-links" id="nav-links">${links}<li class="nav-reg"><a href="registration.html"${page === "registration.html" ? ' aria-current="page"' : ""}>Register</a></li></ul>
    <button class="icon-btn" id="theme-btn" type="button"></button>
    <button class="icon-btn menu-btn" id="menu-btn" type="button" aria-expanded="false" aria-controls="nav-links" aria-label="Open menu">&#9776;</button></div>`;
  const themeBtn = document.getElementById("theme-btn"), menuBtn = document.getElementById("menu-btn"), nav = document.getElementById("nav-links");
  const paint = () => {
    const dark = document.documentElement.dataset.theme === "dark";
    themeBtn.textContent = dark ? "\u2600" : "\u263E";
    themeBtn.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
  };
  themeBtn.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("es-theme", next); } catch (e) {}
    paint();
  });
  menuBtn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open);
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  paint();
}

function buildFooter() {
  const host = document.getElementById("site-footer");
  if (!host) return;
  host.className = "site-footer";
  host.innerHTML = `<div class="wrap"><div class="footer-grid">
    <div><h3>ABES EventSphere</h3><p>A student event portal prototype for ABES Engineering College, Ghaziabad.</p></div>
    <div><h3>Explore</h3><ul><li><a href="events.html">Events and schedule</a></li><li><a href="registration.html">Register</a></li><li><a href="gallery.html">Gallery</a></li><li><a href="announcements.html">Announcements</a></li></ul></div>
    <div><h3>Contact</h3><ul><li>19th KM Stone, NH-09, Ghaziabad, UP 201009</li><li>0120-7135112</li><li><a href="mailto:info@abes.ac.in">info@abes.ac.in</a></li><li><a href="https://www.abes.ac.in/" rel="noopener">www.abes.ac.in</a></li></ul></div></div>
    <p class="footer-note">Academic project. Events, dates, venues and announcements are sample data, not official ABES information. Verify contact details on the official website.</p></div>`;
}

document.addEventListener("DOMContentLoaded", () => { buildHeader(); buildFooter(); });
