/* ABES EventSphere - client-side validation helpers (also drives the contact form) */
const Validation = (() => {
  const rules = {
    required: v => (v.trim() ? "" : "This field is required."),
    name: v => (/^[A-Za-z][A-Za-z .'-]{1,59}$/.test(v.trim()) ? "" : "Enter your full name using letters only (2 to 60 characters)."),
    roll: v => (/^[A-Za-z0-9]{6,15}$/.test(v.trim()) ? "" : "Enter your roll number using 6 to 15 letters or digits, with no spaces."),
    email: v => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? "" : "Enter a valid email address, like name@example.com."),
    phone: v => (/^[6-9]\d{9}$/.test(v.replace(/[\s-]/g, "")) ? "" : "Enter a 10-digit mobile number starting with 6, 7, 8 or 9."),
    message: v => (v.trim().length >= 10 ? "" : "Write at least 10 characters.")
  };

  function show(el, msg) {
    const wrap = el.closest(".field");
    let box = document.getElementById(el.id + "-error");
    if (!box) { box = document.createElement("div"); box.id = el.id + "-error"; box.className = "error"; wrap.appendChild(box); el.setAttribute("aria-describedby", box.id); }
    box.textContent = msg;
    wrap.classList.toggle("invalid", !!msg);
    el.setAttribute("aria-invalid", msg ? "true" : "false");
  }

  function check(el) {
    let msg = "";
    for (const r of (el.dataset.validate || "").split(" ").filter(Boolean)) { msg = rules[r](el.value); if (msg) break; }
    show(el, msg);
    return !msg;
  }

  function validateForm(form) {
    let first = null;
    form.querySelectorAll("[data-validate]").forEach(el => { if (!check(el) && !first) first = el; });
    if (first) first.focus();
    return !first;
  }

  function attach(form) {
    form.querySelectorAll("[data-validate]").forEach(el => {
      el.addEventListener("blur", () => check(el));
      el.addEventListener("change", () => check(el));
      el.addEventListener("input", () => { if (el.getAttribute("aria-invalid") === "true") check(el); });
    });
  }
  return { check, validateForm, attach, show };
})();

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contact-form"); if (!form) return;
  Validation.attach(form);
  form.addEventListener("submit", ev => {
    ev.preventDefault();
    if (!Validation.validateForm(form)) return;
    form.reset();
    const ok = document.getElementById("contact-success");
    ok.hidden = false; ok.focus();
    toast("Enquiry recorded (demo only, nothing was sent).");
  });
});
