console.log("Start");

setTimeout(() => {
console.log("Timeout");
}, 0);

Promise.resolve().then(() => {
console.log("Promise");
});

console.log("End");

console.log("-----Multiple Promises-----");
console.log("A");

Promise.resolve().then(() => {
console.log("B");
});

Promise.resolve().then(() => {
console.log("C");
});

console.log("D");

console.log("-----Promise inside setTimeout-----");
console.log("Start");

setTimeout(() => {
console.log("Timeout Start");

    Promise.resolve().then(() => {
        console.log("Promise Inside Timeout");
    });

    console.log("Timeout End");

}, 0);

Promise.resolve().then(() => {
console.log("Promise");
});

console.log("End");

console.log("-----Basic async and await-----");
async function greet() {
console.log("Hello");

    await Promise.resolve();

    console.log("Welcome");

}

console.log("Start");

greet();

console.log("End");

console.log("-----Async function with Promise-----");
async function test() {
console.log("One");

    await Promise.resolve();

    console.log("Two");

}

console.log("Three");

test();

Promise.resolve().then(() => {
console.log("Four");
});

console.log("Five");

console.log("-----Promise chaining-----");
console.log("Start");

Promise.resolve()
.then(() => {
console.log("First");

        return "Hello";
    })
    .then((value) => {
        console.log(value);
    });

Promise.resolve().then(() => {
console.log("Second");
});

console.log("End");

console.log("-----Nested Promise and setTimeout-----");
console.log("Start");

setTimeout(() => {
console.log("Timer 1");

    Promise.resolve().then(() => {
        console.log("Promise inside Timer 1");
    });

}, 0);

setTimeout(() => {
console.log("Timer 2");
}, 0);

Promise.resolve().then(() => {
console.log("Promise 1");

    Promise.resolve().then(() => {
        console.log("Promise 2");
    });

});

console.log("End");

console.log("-----Combining async, Promise and setTimeout-----");
async function display() {
console.log("Async Start");

    setTimeout(() => {
        console.log("Timeout");
    }, 0);

    await Promise.resolve();

    console.log("After Await");

    Promise.resolve().then(() => {
        console.log("Promise Inside Async");
    });

}

console.log("Start");

display();

Promise.resolve().then(() => {
console.log("Promise Outside");
});

console.log("End");
