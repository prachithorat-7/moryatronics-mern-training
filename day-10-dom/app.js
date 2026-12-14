
// Day 10: DOM Manipulation Basics


// 1. Select HTML elements

let heading = document.getElementById("heading");

let message = document.querySelector("#message");

let fruitList = document.querySelector("#fruitList");

let buttons = document.querySelectorAll("button");

console.log(buttons);


// 2. Change Text

document.getElementById("changeText").addEventListener("click", function() {

    message.textContent = "Hello! Text changed using JavaScript.";

});


// 3. Change Heading Color

document.getElementById("changeColor").addEventListener("click", function() {

    heading.style.color = "red";

});


// 4. Toggle CSS Style

document.getElementById("toggleStyle").addEventListener("click", function() {

    heading.classList.toggle("highlight");

});


// 5. Add New List Item

document.getElementById("addItem").addEventListener("click", function() {

    let newItem = document.createElement("li");

    newItem.textContent = "Orange";

    fruitList.append(newItem);

});


// 6. Remove Last List Item

document.getElementById("removeItem").addEventListener("click", function() {

    let lastItem = fruitList.lastElementChild;

    if (lastItem) {

        lastItem.remove();

    }

});


// 7. Set Attribute

heading.setAttribute("title", "My DOM Heading");

console.log(heading.getAttribute("title"));
