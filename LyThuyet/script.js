let todos = [
    { id: "P01", task: "Nghe Nhac", isDone: true },
    { id: "p02", task: "Choi Game", isDone: true },
    { id: "P03", task: "Hoc Bai", isDone: false },
];

let listTaskElement = document.getElementById("list-task");
let inputElement = document.getElementById("input-task");
let buttonElement = document.getElementById("btn-task");

const handleRenderData = () => {
    listTaskElement.innerHTML = ``;

    todos = JSON.parse(localStorage.getItem("listTodo")) || todos;
    localStorage.setItem("listTodo", JSON.stringify(todos));
    
    todos.forEach((todo) => {
        let itemElement = document.createElement("li");
        itemElement.innerHTML = `
            <input type="checkbox" class="toggle-task" data-id="${todo.id}" ${todo.isDone ? "checked" : ""}>
            <span style="${todo.isDone ? "text-decoration: line-through; color: gray;" : ""}">${todo.task}</span>
            <button class="btn-edit" data-id="${todo.id}">Sua</button>
            <button class="btn-delete" data-id="${todo.id}">Xoa</button>
        `;
        listTaskElement.appendChild(itemElement);
    });
};
handleRenderData();

buttonElement.addEventListener("click", (e) => {
    let nameTask = inputElement.value.trim();
    let newTask = {
        id: Date.now(),
        task: nameTask,
        isDone: false,
    };
    todos.push(newTask);
    localStorage.setItem("listTodo", JSON.stringify(todos));
    handleRenderData();
    inputElement.value = ``;
});

listTaskElement.addEventListener("click", (e) => {
    let target = e.target;
    let taskId = target.getAttribute("data-id");

    if (target.classList.contains("btn-delete")) {
        let confirmDelete = confirm("Ban co chac muon xoa khong?");
        if (!confirmDelete) return;

        todos = todos.filter((item) => item.id != taskId);
        localStorage.setItem("listTodo", JSON.stringify(todos));
        handleRenderData();
    }

    if (target.classList.contains("btn-edit")) {
        let indexEdit = todos.findIndex((item) => item.id == taskId);
        if (indexEdit === -1) return;

        let newNameTask = prompt("Nhap ten cong viec moi", todos[indexEdit].task);
        if (newNameTask === null) return;

        newNameTask = newNameTask.trim();
        if (!newNameTask) {
            alert("Khong duoc de trong");
            return;
        }

        todos[indexEdit].task = newNameTask;
        localStorage.setItem("listTodo", JSON.stringify(todos));
        handleRenderData();
    }
});

listTaskElement.addEventListener("change", (e) => {
    let target = e.target;
    if (!target.classList.contains("toggle-task")) return;

    let taskId = target.getAttribute("data-id");
    let indexToggle = todos.findIndex((item) => item.id == taskId);
    if (indexToggle === -1) return;

    todos[indexToggle].isDone = target.checked;
    localStorage.setItem("listTodo", JSON.stringify(todos));
    handleRenderData();
});