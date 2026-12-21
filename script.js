/* ===== 1. MENYU YA SIMU ===== */
const menuButton = document.getElementById("menu-toggle");
const nav = document.getElementById("main-nav");

function setMenu(open) {
  nav.classList.toggle("open", open);
  menuButton.setAttribute("aria-expanded", open);
}

menuButton.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
nav.addEventListener("click", e => { if (e.target.tagName === "A") setMenu(false); });   // funga menyu baada ya kubofya kiungo
document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });  // funga kwa Escape

/* ===== 2. MWAKA WA FOOTER ===== */
document.getElementById("year").textContent = new Date().getFullYear();