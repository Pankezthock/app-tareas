// ============================================================
// APP DE TAREAS
// Idea central: guardamos las tareas en un arreglo (lista) y
// cada vez que cambia, volvemos a "dibujar" la lista en pantalla.
// ============================================================

// 1) BUSCAR ELEMENTOS DEL HTML
// document.getElementById busca un elemento por su id y nos da acceso a él.
const formulario = document.getElementById("formulario");
const entrada = document.getElementById("entrada");
const lista = document.getElementById("lista");
const contador = document.getElementById("contador");

// 2) LOS DATOS
// "tareas" es un arreglo de objetos. Cada tarea tiene:
//   id: un número único para identificarla
//   texto: lo que escribió la persona
//   completada: true si ya está hecha, false si no
let tareas = [];
let siguienteId = 1;

// 3) FUNCIONES QUE CAMBIAN LOS DATOS

function agregarTarea(texto) {
  const nuevaTarea = {
    id: siguienteId,
    texto: texto,
    completada: false,
  };
  siguienteId = siguienteId + 1;
  tareas.push(nuevaTarea); // push agrega al final del arreglo
  dibujarTareas();
}

function cambiarEstado(id) {
  // Recorremos las tareas hasta encontrar la que tiene ese id
  for (const tarea of tareas) {
    if (tarea.id === id) {
      tarea.completada = !tarea.completada; // el ! invierte: true pasa a false y viceversa
    }
  }
  dibujarTareas();
}

function borrarTarea(id) {
  // filter se queda solo con las tareas que cumplen la condición.
  // Aquí: todas las que NO tengan el id que queremos borrar.
  tareas = tareas.filter(function (tarea) {
    return tarea.id !== id;
  });
  dibujarTareas();
}

// 4) FUNCIÓN QUE DIBUJA LA LISTA EN PANTALLA
function dibujarTareas() {
  // Primero vaciamos la lista para no duplicar tareas
  lista.innerHTML = "";

  // Si no hay tareas, mostramos un mensaje que invita a actuar
  if (tareas.length === 0) {
    const mensaje = document.createElement("li");
    mensaje.className = "vacio";
    mensaje.textContent = "Aún no hay tareas. Escribe la primera arriba.";
    lista.appendChild(mensaje);
  }

  // Por cada tarea creamos su elemento <li> con casilla, texto y botón
  for (const tarea of tareas) {
    const item = document.createElement("li");
    item.className = "tarea";
    if (tarea.completada) {
      item.classList.add("completada");
    }

    // Casilla para marcar como hecha
    const casilla = document.createElement("input");
    casilla.type = "checkbox";
    casilla.checked = tarea.completada;
    casilla.setAttribute("aria-label", "Marcar como hecha: " + tarea.texto);
    casilla.addEventListener("change", function () {
      cambiarEstado(tarea.id);
    });

    // Texto de la tarea.
    // Usamos textContent (y no innerHTML) para que lo escrito se muestre
    // como texto y nunca se ejecute como código. Es una buena práctica de seguridad.
    const texto = document.createElement("span");
    texto.textContent = tarea.texto;

    // Botón para borrar
    const botonBorrar = document.createElement("button");
    botonBorrar.type = "button";
    botonBorrar.textContent = "Borrar";
    botonBorrar.setAttribute("aria-label", "Borrar tarea: " + tarea.texto);
    botonBorrar.addEventListener("click", function () {
      borrarTarea(tarea.id);
    });

    // Armamos el <li> y lo agregamos a la lista
    item.appendChild(casilla);
    item.appendChild(texto);
    item.appendChild(botonBorrar);
    lista.appendChild(item);
  }

  actualizarContador();
}

// 5) CONTADOR DE TAREAS PENDIENTES
function actualizarContador() {
  let pendientes = 0;
  for (const tarea of tareas) {
    if (!tarea.completada) {
      pendientes = pendientes + 1;
    }
  }

  if (tareas.length === 0) {
    contador.textContent = "";
  } else if (pendientes === 1) {
    contador.textContent = "Te falta 1 tarea.";
  } else {
    contador.textContent = "Te faltan " + pendientes + " tareas.";
  }
}

// 6) EVENTOS: REACCIONAR A LO QUE HACE LA PERSONA
// Cuando se envía el formulario (botón o tecla Enter):
formulario.addEventListener("submit", function (evento) {
  evento.preventDefault(); // evita que la página se recargue

  const texto = entrada.value.trim(); // trim quita espacios al inicio y al final
  if (texto === "") {
    return; // si está vacío, no hacemos nada
  }

  agregarTarea(texto);
  entrada.value = ""; // limpiamos el campo
  entrada.focus();    // dejamos el cursor listo para la siguiente tarea
});

// 7) DIBUJO INICIAL
// Al cargar la página mostramos el estado inicial (lista vacía con su mensaje)
dibujarTareas();
