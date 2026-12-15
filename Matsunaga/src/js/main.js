const botaoMenu = document.querySelector(".menu-btn");
const menu = document.querySelector(".menu");

botaoMenu.addEventListener("click", function () {
  menu.classList.toggle("aberto");
});

const slides = document.querySelectorAll(".slide");
let atual = 0;

function mostrarSlide() {
  for (let i = 0; i < slides.length; i++) {
    slides[i].classList.remove("ativo");
  }
  slides[atual].classList.add("ativo");
}

document.querySelector(".prox").addEventListener("click", function () {
  atual = atual + 1;
  if (atual >= slides.length) {
    atual = 0;
  }
  mostrarSlide();
});

document.querySelector(".ant").addEventListener("click", function () {
  atual = atual - 1;
  if (atual < 0) {
    atual = slides.length - 1;
  }
  mostrarSlide();
});
