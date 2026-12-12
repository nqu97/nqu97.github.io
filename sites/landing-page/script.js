const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];

/* sticky nav border + mobile menu */
addEventListener("scroll", () => $("#nav").classList.toggle("scrolled", scrollY > 8), { passive: true });
const menuBtn = $("#menuBtn"), links = $("#navLinks");
menuBtn.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
  menuBtn.textContent = open ? "✕" : "☰";
});
$$("#navLinks a").forEach(a => a.addEventListener("click", () => {
  links.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); menuBtn.textContent = "☰";
}));

/* reveal on scroll + count-up stats */
const countUp = el => {
  const to = +el.dataset.count, suffix = el.dataset.suffix || "", t0 = performance.now();
  (function step(t){
    const p = Math.min((t - t0) / 1400, 1), v = Math.round(to * (1 - Math.pow(1 - p, 3)));
    el.textContent = v.toLocaleString("en-US") + suffix;
    if (p < 1) requestAnimationFrame(step);
  })(t0);
};
const io = new IntersectionObserver(entries => entries.forEach(e => {
  if (!e.isIntersecting) return;
  if (e.target.dataset.count) countUp(e.target); else e.target.classList.add("in");
  io.unobserve(e.target);
}), { threshold: .2 });
$$(".reveal, [data-count]").forEach(el => io.observe(el));

/* pricing toggle */
const billing = $("#billing");
billing.addEventListener("click", () => {
  const yearly = billing.getAttribute("aria-checked") !== "true";
  billing.setAttribute("aria-checked", yearly);
  $("#lblMonthly").classList.toggle("on", !yearly);
  $("#lblYearly").classList.toggle("on", yearly);
  $$(".amount").forEach(a => a.textContent = "$" + (yearly ? a.dataset.y : a.dataset.m));
});

/* FAQ: keep only one open at a time */
$$(".faq details").forEach(d => d.addEventListener("toggle", () => {
  if (d.open) $$(".faq details").forEach(o => { if (o !== d) o.open = false; });
}));

/* signup form (practice only: nothing is sent) */
$("#form").addEventListener("submit", e => {
  e.preventDefault();
  const input = $("#email"), msg = $("#formMsg");
  const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim());
  input.classList.toggle("invalid", !ok);
  input.setAttribute("aria-invalid", !ok);
  msg.className = "form-msg " + (ok ? "ok" : "err");
  msg.textContent = ok ? "🎉 You're on the list! (practice only: nothing was sent)" : "Please enter a valid email address.";
  if (ok) input.value = "";
});
