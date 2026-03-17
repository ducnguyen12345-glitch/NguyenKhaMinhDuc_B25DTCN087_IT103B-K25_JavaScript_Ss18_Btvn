let todos = [
    { id: "P01", task: "Nghe nhạc", isDone: true },
    { id: "P02", task: "Chơi game", isDone: true },
    { id: "P03", task: "Học bài", isDone: false },

];


//READ
let listTaskElement = document.getElementById("list-task");

const handleRenderData = () => {
    listTaskElement.innerHTML = ``;
    todos = JSON.parse(localStorage.getItem("listTodo")) || todos;

    todos.forEach((todo) => {
        let itemElement = document.createElement("li");
        itemElement.innerHTML = `
            ${todo.task}
            <button class="update-task">Update</button>
            <button class="delete-task">Delete</button>
            `;

        listTaskElement.appendChild(itemElement);
    });
};
handleRenderData();


//CREATE
let inputElement = document.getElementsByTagName("input")[0];
const btnAdd = document.getElementsByTagName("button")[0];

btnAdd.addEventListener("click", () => {
    const nameTask = inputElement.value.trim();
    if(nameTask === ""){
        alert("Vui lòng nhập công việc!");
        return;
    }

    const newTask = {
        id: Date.now(),
        task: nameTask,
        isDone: false
    };

    todos.push(newTask);
    localStorage.setItem("listTodo", JSON.stringify(todos));
    handleRenderData();
    inputElement.value = "";
});