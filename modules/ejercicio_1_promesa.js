"use strict";

export function ejercicio_1_promesa() {

    //Creo la promesa
    const promesaPar = new Promise((resolve, reject) => {

        //Tiempo aleatorio entre 1 y 3 segundos
        const tiempo = Math.floor(Math.random() * 3) + 1;

        console.log(`Esperando ${tiempo} segundos...`);

        setTimeout(() => {

            //Número aleatorio
            const numero = Math.floor(Math.random() * 100) + 1;

            console.log(`Número generado: ${numero}`);

            if (numero % 2 === 0) {
                resolve(`El número ${numero} es PAR`);
            } else {
                reject(`El número ${numero} es IMPAR`);
            }

        }, tiempo * 1000);
    });

    //Consumo la promesa
    promesaPar
        .then(ok => console.log("RESUELTA:", ok))
        .catch(err => console.warn("RECHAZADA:", err));
}
