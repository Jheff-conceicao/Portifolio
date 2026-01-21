const input = document.getElementById("taskInput");
const btn = document.getElementById("addTask");
const list = document.getElementById("taskList");

btn.addEventListener("click", addTask);
input.addEventListener("keypress", e => {
    if (e.key === "Enter") addTask();
    });

    function addTask() {
        if (input.value.trim() === "") return;

        const li = document.createElement("li");
        const span = document.createElement("span");
        span.textContent = input.value;

        span.addEventListener("click", () => {
            li.classList.toggle("completed");
        });

        const del = document.createElement("button");
        del.textContent = "X";
        del.addEventListener("click", () => li.remove());
        
        li.appendChild(span);
        li.appendChild(del);
        list.appendChild(li);
        input.value = "";
        }