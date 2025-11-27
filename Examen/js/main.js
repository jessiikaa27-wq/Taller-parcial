document.addEventListener("DOMContentLoaded", () => {

    const btnAgregar = document.getElementById("btn-agregar");
    const pendientes = document.getElementById("pendientes");
    const realizadas = document.getElementById("realizadas");

    const pendientesCount = document.getElementById("pendientes-count");
    const realizadasCount = document.getElementById("realizadas-count");

    // Agregar tarea
    btnAgregar.addEventListener("click", () => {
        let descripcion = prompt("Descripción de la tarea:");
        if (!descripcion) return;

        let prioridad = prompt("Prioridad (Alta, Media, Baja):");
        if (!prioridad) prioridad = "Media";

        prioridad = prioridad.toLowerCase();

        if (prioridad !== "alta" && prioridad !== "media" && prioridad !== "baja") {
            prioridad = "media";
        }

        agregarTarea(descripcion, prioridad);
    });

    function agregarTarea(texto, prioridad) {
        let div = document.createElement("div");
        div.classList.add("tarea");
        div.classList.add(prioridad);

        div.textContent = `${texto} - Prioridad: ${prioridad}`;

        div.addEventListener("click", moverARealizadas);

        pendientes.appendChild(div);
        actualizarContadores();
    }

    function moverARealizadas(event) {
        let div = event.target;

        div.classList.add("realizada");

        div.removeEventListener("click", moverARealizadas);

        realizadas.appendChild(div);
        actualizarContadores();
    }

    function actualizarContadores() {
        pendientesCount.textContent = pendientes.children.length;
        realizadasCount.textContent = realizadas.children.length;
    }

});




