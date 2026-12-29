const reducido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const nav = document.getElementById("nav");
const menuBtn = document.querySelector(".menu-btn");
document.documentElement.classList.add("js");

function partirLetras(elemento) {
  const texto = elemento.textContent;
  elemento.setAttribute("aria-label", texto);
  elemento.innerHTML = [...texto].map((letra, i) => {
    const visible = letra === " " ? "&nbsp;" : letra;
    return `<span class="letra" style="--i:${i}" aria-hidden="true">${visible}</span>`;
  }).join("");
}

document.querySelectorAll("[data-letras]").forEach(partirLetras);

const observador = new IntersectionObserver((entradas) => {
  entradas.forEach((entrada) => {
    if (!entrada.isIntersecting) return;
    entrada.target.classList.add("visible");
    observador.unobserve(entrada.target);
  });
}, { threshold: 0.08, rootMargin: "0px 0px -8% 0px" });

function observarRevelados() {
  document.querySelectorAll(".revelar").forEach((el) => observador.observe(el));
}

observarRevelados();

document.querySelectorAll("[data-contar]").forEach((el) => {
  const destino = Number(el.dataset.contar);
  const contarObs = new IntersectionObserver((entradas) => {
    if (!entradas[0].isIntersecting) return;
    contarObs.disconnect();
    if (reducido) {
      el.textContent = String(destino);
      return;
    }
    const inicio = performance.now();
    const duracion = 1200;
    const paso = (ahora) => {
      const t = Math.min((ahora - inicio) / duracion, 1);
      el.textContent = String(Math.round(destino * (1 - Math.pow(1 - t, 3))));
      if (t < 1) requestAnimationFrame(paso);
    };
    requestAnimationFrame(paso);
  }, { threshold: 0.6 });
  contarObs.observe(el);
});

window.addEventListener("scroll", () => {
  nav.classList.toggle("compacta", window.scrollY > 12);
}, { passive: true });

menuBtn.addEventListener("click", () => {
  const abierto = nav.classList.toggle("abierto");
  menuBtn.setAttribute("aria-expanded", String(abierto));
});

document.querySelectorAll("#menu a").forEach((enlace) => {
  enlace.addEventListener("click", () => {
    nav.classList.remove("abierto");
    menuBtn.setAttribute("aria-expanded", "false");
  });
});

if (!reducido) {
  const retrato = document.querySelector("[data-parallax]");
  window.addEventListener("pointermove", (evento) => {
    if (!retrato || window.innerWidth < 760) return;
    const x = (evento.clientX / window.innerWidth - 0.5) * 12;
    const y = (evento.clientY / window.innerHeight - 0.5) * 10;
    retrato.style.transform = `translate(${x}px, ${y}px)`;
  });
}
