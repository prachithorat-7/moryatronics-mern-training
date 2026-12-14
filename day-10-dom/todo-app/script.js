
// Get HTML elements
const todoInput = document.getElementById("todoInput");
const addBtn = document.getElementById("addBtn");
const todoList = document.getElementById("todoList");
const todoCount = document.getElementById("todoCount");
const filterButtons = document.querySelectorAll(".filter-btn");

// Store all todos
let todos = [];

// Current filter
let currentFilter = "all";


// Add a new todo
function addTodo() {

    const task = todoInput.value.trim();

    // Ignore empty input
    if (task === "") {
        return;
    }

    const todo = {
        id: Date.now(),
        text: task,
        completed: false
    };

    todos.push(todo);

    todoInput.value = "";

    displayTodos();
}


// Display todos
function displayTodos() {

    todoList.innerHTML = "";

    let filteredTodos = todos;

    // Apply filter
    if (currentFilter === "active") {
        filteredTodos = todos.filter(todo => !todo.completed);
    }

    else if (currentFilter === "completed") {
        filteredTodos = todos.filter(todo => todo.completed);
    }

    // Create todo elements
    filteredTodos.forEach(todo => {

        const li = document.createElement("li");

        li.className = "todo-item";

        if (todo.completed) {
            li.classList.add("completed");
        }

        const span = document.createElement("span");

        span.textContent = todo.text;

        // Complete button
        const completeBtn = document.createElement("button");

        completeBtn.textContent = todo.completed
            ? "Undo"
            : "Complete";

        completeBtn.className = "complete-btn";

        completeBtn.addEventListener("click", function() {
            toggleTodo(todo.id);
        });

        // Delete button
        const deleteBtn = document.createElement("button");

        deleteBtn.textContent = "Delete";

        deleteBtn.className = "delete-btn";

        deleteBtn.addEventListener("click", function() {
            deleteTodo(todo.id);
        });

        const actions = document.createElement("div");
        actions.className = "todo-actions";

        actions.appendChild(completeBtn);
        actions.appendChild(deleteBtn);

        li.appendChild(span);
        li.appendChild(actions);

        todoList.appendChild(li);

    });

    updateCount();
}


// Mark todo complete or incomplete
function toggleTodo(id) {

    todos = todos.map(todo => {

        if (todo.id === id) {
            return {
                ...todo,
                completed: !todo.completed
            };
        }

        return todo;

    });

    displayTodos();
}


// Delete todo
function deleteTodo(id) {

    todos = todos.filter(todo => todo.id !== id);

    displayTodos();
}


// Update remaining task count
function updateCount() {

    const remaining = todos.filter(
        todo => !todo.completed
    ).length;

    todoCount.textContent =
        "Remaining tasks: " + remaining;
}


// Filter todos
filterButtons.forEach(button => {

    button.addEventListener("click", function() {

        currentFilter = button.dataset.filter;

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        displayTodos();

    });

});


// Add button click event
addBtn.addEventListener("click", addTodo);


// Add task using Enter key
todoInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        addTodo();
    }

});


// Initial display
displayTodos();
