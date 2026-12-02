const yerbas = [
  {
    id: 1,
    nombre: "Baldo 1 kg",
    categoria: "tradicional",
    etiqueta: "Tradicional",
    descripcion: "Perfil clásico con estacionamiento natural y excelente cuerpo.",
    precio: "$11.500",
    imagen: "./assets/imagenes/baldo.jpg"
  },
  {
    id: 2,
    nombre: "La Esmeralda Despalada 1 kg",
    categoria: "suave",
    etiqueta: "Suave",
    descripcion: "Sabor suave, limpia y rendidora para cebadas prolongadas.",
    precio: "$11.160",
    imagen: "./assets/imagenes/esmeralda.jpg"
  },
  {
    id: 3,
    nombre: "Sara Tradicional 1 kg",
    categoria: "intensa",
    etiqueta: "Intensa",
    descripcion: "Gran carácter, molienda pareja y sabor intenso persistente.",
    precio: "$10.500",
    imagen: "./assets/imagenes/sara.jpg"
  },
  {
    id: 4,
    nombre: "Pindaré 1 kg",
    categoria: "premium",
    etiqueta: "Premium",
    descripcion: "Calidad seleccionada con estacionamiento óptimo para mateadores exigentes.",
    precio: "$7.850",
    imagen: "./assets/imagenes/pindare.jpg"
  }
];


const formulario = document.getElementById("formulario-yerba");//busca en el html el id y lo guarda en la variable
const inputNombre = document.getElementById("nombre-yerba");//captura el campo de texto donde se escribe
const selectCategoria = document.getElementById("categoria-yerba");//captura el menu de la categoria
const inputPrecio = document.getElementById("precio-yerba");//captura el campo de texto donde se escribe el precio
const buscador = document.getElementById("buscador-yerbas");//captura el campo de texto donde se escribe para buscar
const contenedor = document.getElementById("contenedor-yerbas");//captura el contenedor donde se van a mostrar las tarjetas de productos
const mensajeEstado = document.getElementById("mensaje-yerbas");//Captura el párrafo donde mostramos los avisos en verde o rojo
const sinResultados = document.getElementById("sin-resultados");//Captura el párrafo que se muestra cuando no hay resultados de búsqueda
const botonesFiltro = document.querySelectorAll(".filter-btn");//Selecciona todos los botones que tienen la clase .filter-btn y los guarda juntos en una lista.
const inputImagen = document.getElementById("imagen-yerba");//Captura el input de tipo file para subir imágenes

// Variables de estado para recordar qué filtro de botón está activo y el próximo ID
let filtroActivo = "todos";
let siguienteId = 5;


if (formulario && contenedor && buscador) {


  function escaparHTML(texto) {
    return String(texto).replace(/[&<>"']/g, function (caracter) {
      const reemplazos = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
      };
      return reemplazos[caracter];
    });
  }


  function mostrarYerbas(lista) {
    // Vaciamos el contenido anterior para no duplicar tarjetas
    contenedor.innerHTML = "";

    lista.forEach(function (yerba) {
      const tarjetaHTML = `
        <article class="product-card" data-category="${escaparHTML(yerba.categoria)}">
          <img class="product-img" src="${escaparHTML(yerba.imagen)}" alt="Yerba mate ${escaparHTML(yerba.nombre)}">
          <div class="content d-flex flex-column">
            <div>
              <span class="badge-matera">${escaparHTML(yerba.etiqueta)}</span>
              <h2 class="h5 mt-2">${escaparHTML(yerba.nombre)}</h2>
              <p>${escaparHTML(yerba.descripcion)}</p>
              <div class="price">${escaparHTML(yerba.precio)}</div>
            </div>
            <div class="d-flex flex-wrap gap-2 mt-3">
              <a href="contacto.html" class="btn btn-sm btn-matera">Consultar</a>
              <!-- Botón con atributo data-eliminar que guarda el ID único de esta yerba -->
              <button class="btn btn-sm btn-outline-matera" type="button" data-eliminar="${yerba.id}">
                Eliminar
              </button>
            </div>
          </div>
        </article>
      `;

      contenedor.innerHTML += tarjetaHTML;
    });
    sinResultados.hidden = lista.length !== 0;
  }


  function aplicarFiltros() {
    const textoBuscado = buscador.value.toLowerCase().trim();

    // .filter() crea un nuevo array solo con las yerbas que cumplen ambas condiciones
    const yerbasFiltradas = yerbas.filter(function (yerba) {
      const coincideCategoria = (filtroActivo === "todos") || (yerba.categoria === filtroActivo);
      const coincideTexto = yerba.nombre.toLowerCase().includes(textoBuscado) ||
                            yerba.categoria.toLowerCase().includes(textoBuscado);
      return coincideCategoria && coincideTexto;
    });

    mostrarYerbas(yerbasFiltradas);
  }


  function mostrarMensaje(texto, tipo) {
    mensajeEstado.textContent = texto;
    // Cambia el color del texto según sea error (rojo) o éxito (verde oscuro)
    mensajeEstado.style.color = (tipo === "error") ? "#b02a37" : "#31421d";
  }


  formulario.addEventListener("submit", function (event) {
    // event.preventDefault() evita que el navegador recargue toda la página
    event.preventDefault();

    const nombre = inputNombre.value.trim();
    const categoria = selectCategoria.value;
    let precio = inputPrecio.value.trim();

    // Validación básica: si el nombre está vacío, avisamos y frenamos
    if (nombre === "") {
      mostrarMensaje("Por favor, ingresá el nombre de la yerba.", "error");
      inputNombre.focus();
      return;
    }

    if (precio === "") {
      precio = "Consultar";
    } else if (!precio.startsWith("$")) {
      precio = "$" + precio;
    }

    // Diccionario para traducir el valor del select a la etiqueta visual con mayúscula
    const etiquetasPorCategoria = {
      tradicional: "Tradicional",
      suave: "Suave",
      intensa: "Intensa",
      premium: "Premium"
    };

    // Esta será la imagen de la yerba nueva si no se selecciona ningún archivo.
    let rutaImagen = "./assets/imagenes/logo de la yerbas.png";

    // Si el campo de imagen existe y se eligió un archivo, usamos ese archivo en vez del predeterminado.
    if (inputImagen && inputImagen.files.length > 0) {
      // Toma el primer archivo seleccionado y crea una URL temporal para que el navegador lo muestre.
      const archivo = inputImagen.files[0];
      rutaImagen = URL.createObjectURL(archivo);
    }

    // Creamos el nuevo objeto yerba
    const nuevaYerba = {
      id: siguienteId,
      nombre: nombre,
      categoria: categoria,
      etiqueta: etiquetasPorCategoria[categoria],
      descripcion: "Variedad agregada al catálogo de TRAMATE.",
      precio: precio,
      imagen: rutaImagen
    };

    siguienteId++;
    yerbas.push(nuevaYerba);

    aplicarFiltros();
    formulario.reset();
    mostrarMensaje("Se agregó '" + nombre + "' al catálogo.", "exito");
  });


  buscador.addEventListener("input", function () {
    aplicarFiltros();
  });


  botonesFiltro.forEach(function (boton) {
    boton.addEventListener("click", function () {
      // Quitamos la clase 'active' de todos los botones
      botonesFiltro.forEach(function (b) {
        b.classList.remove("active");
      });
      // Se la ponemos solo al botón que tocó el usuario
      boton.classList.add("active");

      // Guardamos la categoría elegida (ej: "suave") y filtramos
      filtroActivo = boton.dataset.filter;
      aplicarFiltros();
    });
  });


  contenedor.addEventListener("click", function (event) {
    const botonEliminar = event.target.closest("[data-eliminar]");

    if (botonEliminar) {
      // Convertimos el ID de texto a número con Number()
      const idAEliminar = Number(botonEliminar.dataset.eliminar);

      // .findIndex() busca en qué posición del array está ese ID
      const indice = yerbas.findIndex(function (yerba) {
        return yerba.id === idAEliminar;
      });

      if (indice !== -1) {
        const yerbaBorrada = yerbas[indice];
        // .splice(indice, 1) elimina 1 elemento en esa posición del array
        yerbas.splice(indice, 1);

        aplicarFiltros();
        mostrarMensaje("Se eliminó '" + yerbaBorrada.nombre + "' del catálogo.", "exito");
      }
    }
  });


  mostrarYerbas(yerbas);
}


const spanAnio = document.getElementById("year");
if (spanAnio) {
  spanAnio.textContent = new Date().getFullYear();
}
