function showPage(id) {
  document
    .querySelectorAll(".page")
    .forEach((p) => p.classList.remove("active"));
  document.getElementById("page-" + id).classList.add("active");
  document
    .querySelectorAll('.nav-link[id^="nav-"]')
    .forEach((l) => l.classList.remove("active"));
  const nav = document.getElementById("nav-" + id);
  if (nav) nav.classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
  // Close mobile nav
  const collapse = document.getElementById("navMenu");
  if (collapse.classList.contains("show")) {
    new bootstrap.Collapse(collapse).hide();
  }
}
function selectSize(btn) {
  document
    .querySelectorAll(".size-btn")
    .forEach((b) => b.classList.remove("selected"));
  btn.classList.add("selected");
}
function changeImg(thumb, src) {
  document
    .querySelectorAll(".detail-thumb")
    .forEach((t) => t.classList.remove("active"));
  thumb.classList.add("active");
  document.getElementById("mainProductImg").src = src;
}
// Init active nav
document.getElementById("nav-home").classList.add("active");
