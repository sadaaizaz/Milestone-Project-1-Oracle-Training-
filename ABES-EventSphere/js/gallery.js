/* ABES EventSphere - gallery grid, filters and lightbox */
document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("gallery-grid"); if (!grid) return;
  const GALLERY = [
    { cat: "Technical", cap: "Project demos at the TechNova showcase", hue: 226, src: "images/gallery/img1.jpg" },
    { cat: "Technical", cap: "Hackathon teams in the final hour", hue: 214, src: "images/gallery/img2.jpg" },
    { cat: "Technical", cap: "Guest talk in the Main Auditorium", hue: 240, src: "images/gallery/img3.jpg" },
    { cat: "Cultural", cap: "Group dance on the Open Air Theatre stage", hue: 300, src: "images/gallery/img4.jpg" },
    { cat: "Cultural", cap: "Battle of Bands, crowd view", hue: 340, src: "images/gallery/img5.jpg" },
    { cat: "Cultural", cap: "Street play by Kalakrit", hue: 320, src: "images/gallery/img6.jpg" },
    { cat: "Cultural", cap: "Photography exhibit by Creative-U", hue: 280, src: "images/gallery/img7.jpg" },
    { cat: "Literary", cap: "Open mic poetry session", hue: 28, src: "images/gallery/img8.jpg" },
    { cat: "Literary", cap: "Debate finalists at the Seminar Hall", hue: 40, src: "images/gallery/img9.jpg" },
    { cat: "Sports", cap: "Relay race on the Sports Ground", hue: 150, src: "images/gallery/img10.jpg" },
    { cat: "Sports", cap: "Football match between departments", hue: 135, src: "images/gallery/img11.jpg" }
  ];
  const cats = ["All", ...new Set(GALLERY.map(g => g.cat))], chips = document.getElementById("gallery-filters");
  const src = g => g.src || artFor({ name: g.cat, hue: g.hue });
  let cat = "All", view = [], cur = 0;
  chips.innerHTML = cats.map(c => `<button type="button" class="chip" data-cat="${c}" aria-pressed="${c === "All"}">${c}</button>`).join("");
  function render() {
    view = GALLERY.filter(g => cat === "All" || g.cat === cat);
    grid.innerHTML = view.map((g, i) => `<button type="button" class="shot" data-i="${i}" aria-label="Open photo: ${esc(g.cap)}"><img src="${src(g)}" alt="${esc(g.cap)}" loading="lazy" width="640" height="360"><span>${esc(g.cap)}</span></button>`).join("");
  }
  chips.addEventListener("click", e => {
    const b = e.target.closest("[data-cat]"); if (!b) return;
    cat = b.dataset.cat; chips.querySelectorAll(".chip").forEach(c => c.setAttribute("aria-pressed", c === b)); render();
  });

  const dlg = document.createElement("dialog");
  dlg.className = "lightbox"; dlg.setAttribute("aria-label", "Photo preview");
  dlg.innerHTML = `<figure style="margin:0"><img alt=""><figcaption></figcaption></figure><div class="lb-bar"><button type="button" class="btn btn-ghost" data-d="-1">Previous</button><button type="button" class="btn btn-ghost" data-d="1">Next</button><button type="button" class="btn" data-close>Close</button></div>`;
  document.body.appendChild(dlg);
  const show = i => { cur = (i + view.length) % view.length; const g = view[cur], im = dlg.querySelector("img"); im.src = src(g); im.alt = g.cap; dlg.querySelector("figcaption").textContent = `${g.cat}: ${g.cap}`; };
  grid.addEventListener("click", e => { const b = e.target.closest(".shot"); if (!b) return; show(+b.dataset.i); dlg.showModal(); });
  dlg.addEventListener("click", e => {
    if (e.target === dlg || e.target.hasAttribute("data-close")) dlg.close();
    const d = e.target.dataset && e.target.dataset.d; if (d) show(cur + +d);
  });
  dlg.addEventListener("keydown", e => { if (e.key === "ArrowRight") show(cur + 1); if (e.key === "ArrowLeft") show(cur - 1); });
  render();
});
