// Practise the 10 functions

// 1. capitalize(str)
console.log("-----1. capitalize(str)-----");

function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

console.assert(capitalize("prachi") === "Prachi");
console.assert(capitalize("hello") === "Hello");
console.assert(capitalize("javascript") === "Javascript");

console.log(capitalize("prachi"));
console.log(capitalize("hello"));
console.log(capitalize("javascript"));

// 2. isPalindrome(str)
console.log("-----2. isPalindrome(str)-----");

function isPalindrome(str) {
    let reversed = str.split("").reverse().join("");

    return str === reversed;
}

console.assert(isPalindrome("madam") === true);
console.assert(isPalindrome("level") === true);
console.assert(isPalindrome("hello") === false);

console.log(isPalindrome("madam"));
console.log(isPalindrome("level"));
console.log(isPalindrome("hello"));

// 3. countVowels(str)
console.log("----- 3. countVowels(str) ------");

function countVowels(str) {
    let count = 0;

    for (let char of str.toLowerCase()) {
        if ("aeiou".includes(char)) {
            count++;
        }
    }

    return count;
}

console.assert(countVowels("hello") === 2);
console.assert(countVowels("javascript") === 3);
console.assert(countVowels("sky") === 0);

console.log(countVowels("hello"));
console.log(countVowels("javascript"));
console.log(countVowels("sky"));

// 4. factorial(n) – Recursion
console.log("-----4. factorial(n) – Recursion-----");

function factorial(n) {
    if (n < 0 || !Number.isInteger(n)) {
        return null;
    }

    if (n === 0 || n === 1) {
        return 1;
    }

    return n * factorial(n - 1);
}

console.assert(factorial(5) === 120);
console.assert(factorial(3) === 6);
console.assert(factorial(0) === 1);

console.log(factorial(5));
console.log(factorial(3));
console.log(factorial(0));

// 5. fibonacci(n)
console.log("-----5. fibonacci(n)-----");

function fibonacci(n) {
    if (!Number.isInteger(n) || n < 0) {
        return [];
    }

    if (n === 0) return [];

    let result = [0, 1];

    for (let i = 2; i < n; i++) {
        result.push(result[i - 1] + result[i - 2]);
    }

    return result.slice(0, n);
}

console.assert(JSON.stringify(fibonacci(5)) === "[0,1,1,2,3]");
console.assert(JSON.stringify(fibonacci(1)) === "[0]");
console.assert(JSON.stringify(fibonacci(7)) === "[0,1,1,2,3,5,8]");

console.log(fibonacci(5));
console.log(fibonacci(1));
console.log(fibonacci(7));

// 6. findMax(arr)
console.log("-----6. findMax(arr)-----");

function findMax(arr) {
    if (arr.length === 0) {
        return null;
    }

    let max = arr[0];

    for (let num of arr) {
        if (num > max) {
            max = num;
        }
    }

    return max;
}

console.assert(findMax([10, 20, 5, 30]) === 30);
console.assert(findMax([1, 2, 3]) === 3);
console.assert(findMax([-5, -2, -10]) === -2);

console.log(findMax([10, 20, 5, 30]));
console.log(findMax([1, 2, 3]));
console.log(findMax([-5, -2, -10]));

// 7. removeDuplicates(arr)
console.log("-----7. removeDuplicates(arr)-----");

function removeDuplicates(arr) {
    return [...new Set(arr)];
}

console.assert(JSON.stringify(removeDuplicates([1, 2, 2, 3])) === "[1,2,3]");
console.assert(JSON.stringify(removeDuplicates([5, 5, 5])) === "[5]");
console.assert(JSON.stringify(removeDuplicates([1, 2, 3])) === "[1,2,3]");

console.log(removeDuplicates([1, 2, 2, 3]));
console.log(removeDuplicates([5, 5, 5]));
console.log(removeDuplicates([1, 2, 3]));

// 8. once(fn)
console.log("-----8. once(fn)-----");

function once(fn) {
    let called = false;
    let result;

    return function (...args) {
        if (!called) {
            result = fn(...args);
            called = true;
        }

        return result;
    };
}

let count = 0;

let runOnce = once(() => ++count);

console.assert(runOnce() === 1);
console.assert(runOnce() === 1);
console.assert(runOnce() === 1);

console.log(runOnce());
console.log(count);

//9. debounce(fn, ms)
console.log("-----9. debounce(fn, ms)-----");

function debounce(fn, ms) {
    let timer;

    return function (...args) {
        clearTimeout(timer);

        timer = setTimeout(() => {
            fn(...args);
        }, ms);
    };
}

let debounceCount = 0;
let lastValue = "";

let testDebounce = debounce((value) => {
    debounceCount++;
    lastValue = value;
}, 100);

testDebounce("first");
testDebounce("second");
testDebounce("third");

setTimeout(() => {
    console.assert(debounceCount === 0);
}, 50);

setTimeout(() => {
    console.assert(debounceCount === 1);
    console.assert(lastValue === "third");

    console.log("Debounce tests completed!");
    console.log(debounceCount);
    console.log(lastValue);
}, 200);

// 10. chunk(arr, size)
console.log("-----10. chunk(arr, size)-----");

function chunk(arr, size) {
    if (!Number.isInteger(size) || size <= 0) {
        return [];
    }

    let result = [];

    for (let i = 0; i < arr.length; i += size) {
        result.push(arr.slice(i, i + size));
    }

    return result;
}

console.assert(JSON.stringify(chunk([1, 2, 3, 4], 2)) === "[[1,2],[3,4]]");
console.assert(JSON.stringify(chunk([1, 2, 3, 4, 5], 2)) === "[[1,2],[3,4],[5]]");
console.assert(JSON.stringify(chunk([1, 2, 3], 1)) === "[[1],[2],[3]]");

console.log(chunk([1, 2, 3, 4], 2));
console.log(chunk([1, 2, 3, 4, 5], 2));
console.log(chunk([1, 2, 3], 1));
