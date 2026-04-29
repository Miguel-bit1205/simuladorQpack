let tablaEstatica = {
  ":method: GET": "E1",
  ":method: POST": "E2",
  "content-type: text/html": "E3",
};

let tablaDinamica = {};
let contador = 1;

function comprimir() {
  let texto = document.getElementById("entrada").value;
  let lineas = texto.split("\n"); //divide texto
  let resultado = [];

  for (let i = 0; i < lineas.length; i++) {
    let cabecera = lineas[i].trim(); //elimina el espacio
    if (cabecera === "") continue;

    if (tablaEstatica[cabecera]) {
      resultado.push(tablaEstatica[cabecera]);
    } else if (tablaDinamica[cabecera]) {
      resultado.push(tablaDinamica[cabecera]);
    } else {
      let nuevoCodigo = "D" + contador;
      tablaDinamica[cabecera] = nuevoCodigo;
      resultado.push(nuevoCodigo + "(nueva)");
      contador++;
    }
  }

  document.getElementById("resultado").innerText = resultado.join(" ");
  mostrarTablaDinamica();
}

function mostrarTablaDinamica() {
  let texto = "";
  for (let cab in tablaDinamica) {
    texto += tablaDinamica[cab] + " = " + cab + "\n";
  }
  document.getElementById("tablaDinamica").innerText = texto || "(vacia)";
}

document.getElementById("btnComprimir").onclick = comprimir;
