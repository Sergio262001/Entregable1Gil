// Datos base
const nombresCursos = ["JavaScript Básico", "Frontend Web", "Intro a DevOps"];
const cuposCursos = [3, 2, 1];

let nombreUser = "";
let cursoElegido = "";

// 1) Pedir nombre
function pedirNombre() {
  nombreUser = prompt("¡Hola! Bienvenido a Academia Sg, ingresa tu nombre:");

  if (nombreUser === "" || nombreUser === null) {
    nombreUser = prompt("El nombre no puede estar vacío. Ingresa tu nombre otra vez:");
  }

  if (nombreUser === "" || nombreUser === null) {
    nombreUser = "Invitado";
    alert("No ingresaste nombre. Se usará: Invitado");
  } else {
    alert("Bienvenido/a, " + nombreUser);
  }

  console.log("Nombre del usuario:", nombreUser);
}

// 2) Mostrar cursos
function mostrarCursos() {
  console.log("=== CURSOS ===");
  for (let i = 0; i < nombresCursos.length; i++) {
    console.log((i + 1) + ") " + nombresCursos[i] + " - cupos: " + cuposCursos[i]);
  }

  let texto = "Cursos disponibles:\n\n";
  for (let i = 0; i < nombresCursos.length; i++) {
    texto += (i + 1) + ") " + nombresCursos[i] + " (cupos: " + cuposCursos[i] + ")\n";
  }
  alert(texto);
}

// 3) Inscribirse
function inscribirseCurso() {
  let op = prompt("Escribe el número del curso (1, 2, 3):");
  op = parseInt(op);

  if (isNaN(op) || op < 1 || op > nombresCursos.length) {
    alert("Opción inválida.");
    return;
  }

  let pos = op - 1;

  if (cuposCursos[pos] <= 0) {
    alert("No hay cupos para: " + nombresCursos[pos]);
    return;
  }

  let ok = confirm("Vas a inscribirte en: " + nombresCursos[pos] + "\n¿Confirmas?");
  if (ok) {
    cuposCursos[pos] = cuposCursos[pos] - 1;
    cursoElegido = nombresCursos[pos];

    alert("Listo! Quedaste inscrito/a en: " + cursoElegido);
    console.log("Inscripción:", nombreUser, "->", cursoElegido);
  } else {
    alert("Cancelaste la inscripción.");
  }
}

// Menú (ciclo)
let salir = false;

pedirNombre();

while (salir === false) {
  let opMenu = prompt(
    "MENÚ\n" +
    "1) Ver cursos\n" +
    "2) Inscribirme\n" +
    "3) Salir\n\n" +
    "Elige una opción:"
  );

  if (opMenu === "1") {
    mostrarCursos();
  } else if (opMenu === "2") {
    mostrarCursos();
    inscribirseCurso();
  } else if (opMenu === "3") {
    salir = true;
    alert("Chao!");
  } else {
    alert("Opción inválida.");
  }
}

console.log("Fin del simulador.");
