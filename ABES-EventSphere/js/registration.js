/* ABES EventSphere - registration form (saved in this browser only) */
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("reg-form"); if (!form) return;
  const KEY = "es-registrations";
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } };
  const save = a => { try { localStorage.setItem(KEY, JSON.stringify(a)); return true; } catch (e) { return false; } };
  const sel = document.getElementById("event");
  sel.innerHTML = `<option value="">Select an event</option>` + EVENTS.filter(e => statusOf(e) === "Upcoming").map(e => `<option value="${e.id}">${esc(e.name)} (${fmtDate(e.date)})</option>`).join("");
  const pre = new URLSearchParams(location.search).get("event");
  if (pre && sel.querySelector(`option[value="${CSS.escape(pre)}"]`)) sel.value = pre;
  Validation.attach(form);

  const list = document.getElementById("my-regs");
  function renderList() {
    const regs = load();
    list.innerHTML = regs.length ? regs.map(r => `<li><span>${esc(r.eventName)}<br><span class="muted small">${esc(r.ref)}</span></span><button type="button" class="btn btn-ghost btn-sm" data-del="${esc(r.ref)}">Remove</button></li>`).join("") : `<li class="muted">No registrations yet.</li>`;
  }
  list.addEventListener("click", ev => {
    const b = ev.target.closest("[data-del]"); if (!b) return;
    save(load().filter(r => r.ref !== b.dataset.del)); renderList(); toast("Registration removed.");
  });

  const done = document.getElementById("reg-success");
  form.addEventListener("submit", ev => {
    ev.preventDefault();
    if (!Validation.validateForm(form)) return;
    const f = new FormData(form), ev0 = EVENTS.find(e => e.id === Number(f.get("event")));
    const regs = load(), roll = f.get("roll").trim().toUpperCase();
    if (regs.some(r => r.roll === roll && r.eventId === ev0.id)) { Validation.show(document.getElementById("roll"), "This roll number is already registered for this event."); document.getElementById("roll").focus(); return; }
    const rec = { ref: "ES-" + Date.now().toString(36).toUpperCase(), studentName: f.get("name").trim(), roll, email: f.get("email").trim(), phone: f.get("phone").replace(/\D/g, ""),
      department: f.get("dept"), year: f.get("year"), category: f.get("category"), eventId: ev0.id, eventName: ev0.name, createdAt: new Date().toISOString() };
    regs.push(rec);
    if (!save(regs)) { toast("Could not save in this browser. Check your privacy settings."); return; }
    done.innerHTML = `<h2>You are registered, ${esc(rec.studentName)}</h2><p>Event: <strong>${esc(rec.eventName)}</strong> on ${fmtDate(ev0.date)}, ${esc(ev0.time)}, ${esc(ev0.venue)}.</p><p>Reference: <strong>${esc(rec.ref)}</strong></p><p class="muted small">Demo only. This is saved in your browser, not on a college server.</p><a class="btn" href="events.html">Browse more events</a>`;
    done.hidden = false; form.hidden = true; done.focus(); renderList();
  });
  renderList();
});
