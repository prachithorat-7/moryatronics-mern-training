// 1. EVENT LOOP

console.log('Start');

setTimeout(() => {
  console.log('This is setTimeout');
}, 1000);

Promise.resolve().then(() => {
  console.log('This is Promise');
});

console.log('End');

// 2. CALLBACK

function greet(name, callback) {
  console.log('Hello ' + name);
  callback();
}

function sayBye() {
  console.log('Goodbye!');
}

greet('Prachi', sayBye);

// 3. CALLBACK HELL

function getStudent(callback) {
  setTimeout(() => {
    console.log('Student received');
    callback();
  }, 1000);
}

function getMarks(callback) {
  setTimeout(() => {
    console.log('Marks received');
    callback();
  }, 1000);
}

function showResult() {
  console.log('Result displayed');
}

getStudent(() => {
  getMarks(() => {
    showResult();
  });
});

// 4. CREATE A PROMISE

let myPromise = new Promise((resolve, reject) => {
  let success = true;

  if (success) {
    resolve('Task completed successfully');
  } else {
    reject('Task failed');
  }
});

myPromise.then((result) => {
  console.log(result);
});

// 5. THEN, CATCH AND FINALLY

let marksPromise = new Promise((resolve, reject) => {
  let marks = 75;

  if (marks >= 40) {
    resolve('Student Passed');
  } else {
    reject('Student Failed');
  }
});

marksPromise
  .then((result) => {
    console.log(result);
  })
  .catch((error) => {
    console.log(error);
  })
  .finally(() => {
    console.log('Checking completed');
  });

// 6. PROMISE.ALL

let p1 = Promise.resolve('Task 1 completed');
let p2 = Promise.resolve('Task 2 completed');
let p3 = Promise.resolve('Task 3 completed');

Promise.all([p1, p2, p3]).then((result) => {
  console.log('Promise All:', result);
});

// 7. PROMISE.RACE

let p4 = new Promise((resolve) => {
  setTimeout(() => resolve('First task'), 1000);
});

let p5 = new Promise((resolve) => {
  setTimeout(() => resolve('Second task'), 2000);
});

Promise.race([p4, p5]).then((result) => {
  console.log('Promise Race:', result);
});

// 8. PROMISE.ALLSETTLED

let p6 = Promise.resolve('Task successful');
let p7 = Promise.reject('Task failed');

Promise.allSettled([p6, p7]).then((result) => {
  console.log('All Settled:', result);
});

// 9. ASYNC / AWAIT

function getData() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve('Data received successfully');
    }, 1000);
  });
}

async function showData() {
  let result = await getData();
  console.log('Async/Await:', result);
}

showData();

// 10. TRY / CATCH

async function checkLogin() {
  try {
    let login = false;

    if (!login) {
      throw new Error('Login failed');
    }

    console.log('Login successful');
  } catch (error) {
    console.log('Error:', error.message);
  } finally {
    console.log('Login checking completed');
  }
}

checkLogin();
