// Para agregar un proyecto, copia un bloque { ... } y cambia sus datos.
const proyectos = [
  {
    nombre: "GC Services",
    tipo: "Sistema de gestión",
    descripcion: "Panel para llevar el inventario, el registro de ventas y el día a día del negocio. Cada venta que se guarda se envía sola a un Google Sheet, para tener el historial ordenado sin copiar nada a mano.",
    imagen: "img/proyecto-gc-services.png",
    enlace: "",
    destacado: true
  },
  {
    nombre: "Sitio web de marca",
    tipo: "Sitio web",
    descripcion: "Página para presentar un negocio, explicar sus servicios y facilitar el contacto. Pensada para verse clara en el celular y en la computadora.",
    imagen: "img/proyecto1.svg",
    enlace: "",
    destacado: false
  },
  {
    nombre: "Tienda en línea",
    tipo: "Tienda en línea",
    descripcion: "Catálogo con productos, pedidos y pagos para vender a cualquier hora. El cliente elige, compra y el negocio recibe el pedido ordenado.",
    imagen: "img/proyecto2.svg",
    enlace: "",
    destacado: false
  }
];

const lista = document.getElementById("lista-proyectos");

lista.innerHTML = proyectos.map((p, i) => `
  <article class="proyecto revelar${p.destacado ? " destacado" : ""}" style="transition-delay: ${i * 0.08}s">
    <img src="${p.imagen}" alt="Vista previa de ${p.nombre}">
    <div class="info">
      <p class="tipo">${p.tipo}</p>
      <h3>${p.nombre}</h3>
      <p>${p.descripcion}</p>
      ${p.enlace ? `<a href="${p.enlace}" target="_blank" rel="noopener">Ver proyecto</a>` : ""}
    </div>
  </article>
`).join("");
