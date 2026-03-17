let todos = [
    { id: "P01", task: "Nghe nhạc", isDone: true },
    { id: "P02", task: "Chơi game", isDone: true },
    { id: "P03", task: "Học bài", isDone: false },

];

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


//UPDATE
const btnUpdate = document.querySelectorAll(".update-task");
const handleUpdate = () => {
    
    btnUpdate.forEach((btn, index)=> {
        btn.addEventListener("click", () => {
            let newTaskName = prompt("Nhập công việc mới: ", todos[index].task);
            if (newTaskName && newTaskName !== "") {
                todos[index].task = newTaskName;
                localStorage.setItem("listTodo", JSON.stringify(todos));
                handleRenderData();
            }
        });
    })
}
handleUpdate();

//DELETE
const btnDelete = document.querySelectorAll(".delete-task");
const handleDelete = () => {
    btnDelete.forEach((btn,index) => {
        btn.addEventListener("click", () => {
            const confirmDelete = confirm("Bạn có chắc muốn xóa không?");
            todos.splice(index,1);
            localStorage.setItem("listTodo", JSON.stringify(todos));
            handleRenderData();
        });
    });
};
handleDelete();