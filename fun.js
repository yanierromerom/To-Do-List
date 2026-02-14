const input = document.getElementById("AddTarea");
const Add = document.getElementById("Add");
const Tareaspendientes = document.getElementById("Tareaspendientes");
const Tareascompleadas = document.getElementById("Tareascompletadas");


function Tarea(){
    const text = input.value.trim();
    if (!text) return;

    const li = document.createElement("li");
    const span = document.createElement("span");
    span.textContent = text;
    const check = document.createElement("input");
    check.type = "check";

    const Borrar = document.createElement("button");
    Borrar.textContent = "x";

    Borrar.addEventListener("click", () => li.remove());

    check.addEventListener("change", () => {
            Tareascompleadas.appendChild(li);
    });

    li.appendChild(check);
    li.appendChild(span);
    li.appendChild(Borrar);

    Tareaspendientes.appendChild(li);
    input.value = " ";

}
    Add.addEventListener("click", Tarea);
