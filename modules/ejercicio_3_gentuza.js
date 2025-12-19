"use strict";

export function ejercicio_3_gentuza() {
    const contenedor = document.getElementById("gentuza");
    if (!contenedor) return;

    const URL_INICIAL = "https://swapi.dev/api/people/";

    contenedor.textContent = "Cargando personajes...";

    cargarTodosLasPersonas(URL_INICIAL)
        .then((personajes) => {
            pintarListado(personajes, contenedor);
        })
        .catch((error) => {
            contenedor.textContent = `Error de conexión o lectura: ${error.message}`;
        });
}

function cargarTodosLasPersonas(url) {
    const acumulado = [];

    function cargarPagina(urlPagina) {
        return fetch(urlPagina)
            .then((respuesta) => {
                if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`);
                return respuesta.json();
            })
            .then((data) => {
                acumulado.push(...data.results);
                if (data.next) {
                    return cargarPagina(data.next);
                }
                return acumulado;
            });
    }

    return cargarPagina(url);
}

function pintarListado(personajes, contenedor) {
    contenedor.innerHTML = "";

    const ul = document.createElement("ul");

    personajes.forEach((p) => {
        const li = document.createElement("li");

        const nombre = p.name ?? "Desconocido";
        const peso = formatearPeso(p.mass);
        const genero = formatearGenero(p.gender);
        const pelo = formatearPelo(p.hair_color);
        const nacimiento = formatearNacimiento(p.birth_year);

        li.textContent = `${nombre} · ${peso} · ${genero} · Pelo: ${pelo} · Nac.: ${nacimiento}`;
        ul.appendChild(li);
    });

    contenedor.appendChild(ul);
}

function formatearPeso(peso) {
    if (!peso || peso === "unknown") return "Peso: desconocido";
    const normalizado = String(peso).replace(",", ".");
    const num = Number(normalizado);
    if (Number.isNaN(num)) return `Peso: ${peso} kg`;
    return `Peso: ${num} kg`;
}

function formatearGenero(genero) {
    if (!genero || genero === "unknown") return "Género: desconocido";
    return `Género: ${genero}`;
}

function formatearPelo(pelo) {
    if (!pelo || pelo === "unknown") return "desconocido";
    return pelo;
}

function formatearNacimiento(nacimiento) {
    if (!nacimiento || nacimiento === "unknown") return "desconocido";
    return nacimiento;
}
