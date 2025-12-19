import { ejercicio_1_promesa } from "./modules/ejercicio_1_promesa.js";
import { ejercicio_2_feos } from "./modules/ejercicio_2_feos.js";
import { ejercicio_3_gentuza } from "./modules/ejercicio_3_gentuza.js";

window.addEventListener("DOMContentLoaded", () => {
    if (document.getElementById("feos")) {
        ejercicio_2_feos();
    }

    if (document.getElementById("gentuza")) {
        ejercicio_3_gentuza();
    }

    if (document.getElementById("promesa")) {
        ejercicio_1_promesa();
    }
});