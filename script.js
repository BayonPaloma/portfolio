const nav = document.querySelector("#js-nav");
const abrir = document.querySelector("#js-abrir");
const cerrar = document.querySelector("#js-cerrar");

abrir.addEventListener("click", () => {
  nav.classList.add("visible");
  document.body.classList.add("no-scroll");
});

cerrar.addEventListener("click", () => {
  nav.classList.remove("visible");
  document.body.classList.remove("no-scroll");
});

document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("#contacto form");
  const popup = document.getElementById("customPopup");
  const closePopupBtn = document.getElementById("closePopup");

  if (form && popup && closePopupBtn) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();

      popup.classList.add("show");

      const formData = new FormData(form);

      fetch(form.action, {
        method: form.method,
        body: formData,
        headers: {
          Accept: "application/json",
        },
      })
        .then((response) => {
          if (response.ok) {
            console.log("Formulario enviado con éxito");
            form.reset();
          } else {
            console.error("Hubo un problema con el envío");
          }
        })
        .catch((error) => {
          console.error("Error de red:", error);
        });
    });

    closePopupBtn.addEventListener("click", () => {
      window.location.href = "/";
    });
  }
});

// mover proyectos

const catalogo = document.querySelector(".contenedor-cards");
const cards = document.querySelectorAll(".card-link");
const anterior = document.querySelector(".flecha-proyectos.anterior");
const siguiente = document.querySelector(".flecha-proyectos.siguiente");

let indiceActual = 0;
let intervalo;

function cantidadVisible() {
  if (window.innerWidth <= 600) return 1;
  if (window.innerWidth <= 900) return 2;
  return 3;
}

function actualizarCatalogo() {
  const visibles = cantidadVisible();
  const maxIndice = Math.max(0, cards.length - visibles);

  indiceActual = Math.min(indiceActual, maxIndice);

  const anchoCard = cards[0].getBoundingClientRect().width;
  const gap = parseFloat(getComputedStyle(catalogo).columnGap);

  catalogo.style.transform = `translateX(-${indiceActual * (anchoCard + gap)}px)`;
}

function avanzar() {
  const maxIndice = Math.max(0, cards.length - cantidadVisible());

  if (indiceActual >= maxIndice) {
    indiceActual = 0;
  } else {
    indiceActual++;
  }

  actualizarCatalogo();
}

function retroceder() {
  const maxIndice = Math.max(0, cards.length - cantidadVisible());

  if (indiceActual <= 0) {
    indiceActual = maxIndice;
  } else {
    indiceActual--;
  }

  actualizarCatalogo();
}

function iniciarAutomatico() {
  clearInterval(intervalo);
  intervalo = setInterval(avanzar, 3000);
}

siguiente.addEventListener("click", () => {
  avanzar();
  iniciarAutomatico();
});

anterior.addEventListener("click", () => {
  retroceder();
  iniciarAutomatico();
});

window.addEventListener("resize", actualizarCatalogo);

actualizarCatalogo();
iniciarAutomatico();

// Duplicar las primeras cards para generar el efecto infinito
const originales = Array.from(cards);

originales.slice(0, 3).forEach((card) => {
  catalogo.appendChild(card.cloneNode(true));
});

const todasLasCards = catalogo.querySelectorAll(".card-link");

function avanzar() {
  indiceActual++;

  const anchoCard = todasLasCards[0].getBoundingClientRect().width;
  const gap = parseFloat(getComputedStyle(catalogo).gap);

  catalogo.style.transition = "transform 0.5s ease";
  catalogo.style.transform = `translateX(-${indiceActual * (anchoCard + gap)}px)`;

  if (indiceActual === originales.length) {
    setTimeout(() => {
      catalogo.style.transition = "none";
      indiceActual = 0;
      catalogo.style.transform = "translateX(0)";

      catalogo.offsetHeight;
      catalogo.style.transition = "transform 0.5s ease";
    }, 500);
  }
}

function retroceder() {
  if (indiceActual === 0) {
    catalogo.style.transition = "none";
    indiceActual = originales.length;

    const anchoCard = todasLasCards[0].getBoundingClientRect().width;
    const gap = parseFloat(getComputedStyle(catalogo).gap);

    catalogo.style.transform = `translateX(-${indiceActual * (anchoCard + gap)}px)`;

    catalogo.offsetHeight;
  }

  indiceActual--;

  const anchoCard = todasLasCards[0].getBoundingClientRect().width;
  const gap = parseFloat(getComputedStyle(catalogo).gap);

  catalogo.style.transition = "transform 0.5s ease";
  catalogo.style.transform = `translateX(-${indiceActual * (anchoCard + gap)}px)`;
}
