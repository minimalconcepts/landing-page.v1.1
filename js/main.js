"use strict";

const toggle = document.querySelector(".site-header__toggle");
const menu = document.querySelector("#menu-principal");

function setMenu(open) {
  menu.classList.toggle("is-open", open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
}

toggle.addEventListener("click", () => {
  setMenu(!menu.classList.contains("is-open"));
});

// Se cierra al elegir un enlace
menu.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenu(false);
});

// Se cierra con la tecla Escape
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenu(false);
});