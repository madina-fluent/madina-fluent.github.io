/* ---------- mobile navigation menu ---------- */
function initNav() {
  var nav = document.querySelector(".nav");
  var btn = document.getElementById("menuBtn");
  var menu = document.getElementById("mobileMenu");
  if (!nav || !btn || !menu) return;

  function setOpen(open) {
    nav.classList.toggle("open", open);
    menu.hidden = !open;
    btn.setAttribute("aria-expanded", String(open));
    btn.setAttribute("aria-label", open ? "Закрыть меню" : "Открыть меню");
    document.body.style.overflow = open ? "hidden" : "";
  }

  btn.addEventListener("click", function () {
    setOpen(menu.hidden);
  });

  menu.addEventListener("click", function (e) {
    if (e.target === menu || e.target.closest("a")) {
      setOpen(false);
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !menu.hidden) {
      setOpen(false);
      btn.focus();
    }
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth >= 720 && !menu.hidden) {
      setOpen(false);
    }
  });
}
