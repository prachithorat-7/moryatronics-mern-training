
// ========================================
// 1. CLICK EVENT AND EVENT OBJECT
// ========================================

const clickBtn = document.getElementById("clickBtn");
const clickResult = document.getElementById("clickResult");

clickBtn.addEventListener("click", function(event) {

    clickResult.textContent = "Button clicked successfully!";

    console.log("Event type:", event.type);
    console.log("Clicked element:", event.target);
    console.log("Current target:", event.currentTarget);

});


// ========================================
// 2. INPUT EVENT
// ========================================

const nameInput = document.getElementById("nameInput");
const inputResult = document.getElementById("inputResult");

nameInput.addEventListener("input", function(event) {

    inputResult.textContent = "Hello, " + event.target.value;

});


// ========================================
// 3. CHANGE EVENT
// ========================================

const courseSelect = document.getElementById("courseSelect");
const changeResult = document.getElementById("changeResult");

courseSelect.addEventListener("change", function(event) {

    changeResult.textContent =
        "Selected course: " + event.target.value;

});


// ========================================
// 4. SUBMIT EVENT
// ========================================

const myForm = document.getElementById("myForm");
const emailInput = document.getElementById("emailInput");
const formResult = document.getElementById("formResult");

myForm.addEventListener("submit", function(event) {

    event.preventDefault();

    formResult.textContent =
        "Form submitted successfully! Email: " + emailInput.value;

    console.log("Form submitted successfully");

});


// ========================================
// 5. KEYDOWN EVENT
// ========================================

const keyInput = document.getElementById("keyInput");
const keyResult = document.getElementById("keyResult");

keyInput.addEventListener("keydown", function(event) {

    keyResult.textContent = "You pressed: " + event.key;

    console.log("Key pressed:", event.key);

});


// ========================================
// 6. PREVENT DEFAULT
// ========================================

const googleLink = document.getElementById("googleLink");
const preventResult = document.getElementById("preventResult");

googleLink.addEventListener("click", function(event) {

    event.preventDefault();

    preventResult.textContent =
        "Default link navigation prevented!";

    console.log("Default action prevented");

});


// ========================================
// 7. EVENT BUBBLING AND CAPTURING
// ========================================

const parentBox = document.getElementById("parentBox");
const childBox = document.getElementById("childBox");

const propagationResult =
    document.getElementById("propagationResult");


// Bubbling: Child to Parent

parentBox.addEventListener("click", function() {

    console.log("Parent event - Bubbling");

});

childBox.addEventListener("click", function() {

    console.log("Child event - Bubbling");

});


// Capturing: Parent to Child

parentBox.addEventListener("click", function() {

    console.log("Parent event - Capturing");

}, true);

childBox.addEventListener("click", function() {

    console.log("Child event - Capturing");

}, true);


// Test Bubbling

document.getElementById("bubblingBtn")
    .addEventListener("click", function() {

        console.clear();

        console.log("Bubbling Test:");

        childBox.click();

        propagationResult.textContent =
            "Check Console for bubbling and capturing order.";

    });


// Test Capturing

document.getElementById("capturingBtn")
    .addEventListener("click", function() {

        console.clear();

        console.log("Capturing Test:");

        childBox.click();

        propagationResult.textContent =
            "Check Console for capturing and bubbling order.";

    });


// ========================================
// 8. STOP PROPAGATION
// ========================================

const stopParent = document.getElementById("stopParent");
const stopChild = document.getElementById("stopChild");

stopParent.addEventListener("click", function() {

    console.log("Parent clicked");

});

stopChild.addEventListener("click", function(event) {

    console.log("Child clicked");

    event.stopPropagation();

});


// ========================================
// 9. EVENT DELEGATION
// ========================================

const itemList = document.getElementById("itemList");
const itemInput = document.getElementById("itemInput");
const addItemBtn = document.getElementById("addItemBtn");

const delegationResult =
    document.getElementById("delegationResult");


// ADD NEW ITEM

addItemBtn.addEventListener("click", function() {

    const itemText = itemInput.value.trim();

    if (itemText === "") {
        alert("Please enter an item!");
        return;
    }

    // Create list item
    const li = document.createElement("li");

    // Create text element
    const span = document.createElement("span");
    span.textContent = itemText;

    // Create delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "deleteBtn";

    // Add elements to list item
    li.appendChild(span);
    li.appendChild(deleteBtn);

    // Add item to parent UL
    itemList.appendChild(li);

    // Clear input
    itemInput.value = "";

    delegationResult.textContent =
        "New item added successfully!";

});


// EVENT DELEGATION ON PARENT UL

itemList.addEventListener("click", function(event) {

    const clickedElement = event.target;


    // DELETE ITEM

    if (clickedElement.classList.contains("deleteBtn")) {

        clickedElement.closest("li").remove();

        delegationResult.textContent =
            "Item deleted successfully!";

        return;
    }


    // MARK ITEM AS COMPLETED

    if (clickedElement.tagName === "SPAN") {

        clickedElement.classList.toggle("completed");

        delegationResult.textContent =
            "Item status changed successfully!";

    }

});
