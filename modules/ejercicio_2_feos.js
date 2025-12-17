"use strict";

const RUTA_FEOS = "../objects/feos.json";

export function ejercicio_2_feos(){
const contenedor = document.getElementById("feos");

    setTimeout(() => {
        console.log("Esperando 3 segundos...")
        fetch(RUTA_FEOS)
            .then((respuesta) => {
                if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`);
                return respuesta.json();
            })
            .then((datos) => {
                mostrarFeos(datos, contenedor);
            })
            .catch((err) => {
                contenedor.textContent = `Error cargando JSON: ${err.message}`;
            });
    }, 3000);
}

function mostrarFeos(lista, contenedor) {
    contenedor.innerHTML = "";

    lista.forEach((feo) => {
        const p = document.createElement("p");
        p.textContent = `${feo.first_name} ${feo.last_name} — ${feo.email}`;
        contenedor.appendChild(p);
    });
}
