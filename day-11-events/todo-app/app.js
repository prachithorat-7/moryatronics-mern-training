
// 1. Get HTML elements

const todoInput = document.getElementById("todoInput");
const addBtn = document.getElementById("addBtn");
const todoList = document.getElementById("todoList");
const remainingCount = document.getElementById("remainingCount");
const clearCompletedBtn = document.getElementById("clearCompleted");


// 2. Load todos from localStorage

let todos = JSON.parse(localStorage.getItem("todos")) || [];

let currentFilter = "all";


// 3. Save todos to localStorage

function saveTodos() {
    localStorage.setItem("todos", JSON.stringify(todos));
}


// 4. Display todos

function renderTodos() {

    todoList.innerHTML = "";

    let filteredTodos = todos.filter(todo => {

        if (currentFilter === "active") {
            return !todo.completed;
        }

        if (currentFilter === "completed") {
            return todo.completed;
        }

        return true;
    });

    filteredTodos.forEach(todo => {

        const li = document.createElement("li");

        li.className = todo.completed
            ? "todo-item completed"
            : "todo-item";

        li.dataset.id = todo.id;

        li.innerHTML = `
            <input
                type="checkbox"
                class="complete-checkbox"
                ${todo.completed ? "checked" : ""}
            >

            <span class="todo-text"></span>

            <button class="delete-btn">Delete</button>
        `;

        li.querySelector(".todo-text").textContent = todo.text;

        todoList.appendChild(li);

    });

    updateCount();
}


// 5. Update remaining task count

function updateCount() {

    const count = todos.filter(todo => !todo.completed).length;

    remainingCount.textContent = count;
}


// 6. Add new todo

function addTodo() {

    const text = todoInput.value.trim();

    if (text === "") {
        alert("Please enter a todo!");
        return;
    }

    const newTodo = {
        id: Date.now(),
        text: text,
        completed: false
    };

    todos.push(newTodo);

    saveTodos();

    renderTodos();

    todoInput.value = "";
}


// Add button click event

addBtn.addEventListener("click", addTodo);


// Enter key event

todoInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        addTodo();
    }

});


// 7. Event delegation on todo list

todoList.addEventListener("click", function(event) {

    const li = event.target.closest(".todo-item");

    if (!li) return;

    const id = Number(li.dataset.id);

    // Mark completed or active

    if (event.target.classList.contains("complete-checkbox")) {

        todos = todos.map(todo => {

            if (todo.id === id) {
                return {
                    ...todo,
                    completed: event.target.checked
                };
            }

            return todo;

        });

        saveTodos();
        renderTodos();
    }


    // Delete todo

    if (event.target.classList.contains("delete-btn")) {

        todos = todos.filter(todo => todo.id !== id);

        saveTodos();
        renderTodos();
    }

});


// 8. Edit todo on double-click

todoList.addEventListener("dblclick", function(event) {

    if (!event.target.classList.contains("todo-text")) {
        return;
    }

    const li = event.target.closest(".todo-item");

    const id = Number(li.dataset.id);

    const todo = todos.find(todo => todo.id === id);

    const updatedText = prompt("Edit your todo:", todo.text);

    if (updatedText === null) {
        return;
    }

    const newText = updatedText.trim();

    if (newText === "") {
        alert("Todo cannot be empty!");
        return;
    }

    todo.text = newText;

    saveTodos();
    renderTodos();

});


// 9. Clear completed todos

clearCompletedBtn.addEventListener("click", function() {

    todos = todos.filter(todo => !todo.completed);

    saveTodos();
    renderTodos();

});


// 10. Todo filters

document.querySelector(".filters").addEventListener("click", function(event) {

    if (!event.target.matches("button[data-filter]")) {
        return;
    }

    currentFilter = event.target.dataset.filter;

    renderTodos();

});


// 11. Load todos when page starts

renderTodos();
