class AgeError extends Error {
  constructor(message) {
    super(message);
    this.name = "AgeError";
  }
}

function checkAge(age) {
  if (age < 18) {
    throw new AgeError("Age must be 18 or above");
  }

  console.log("You are eligible");
}

try {
  checkAge(15);
} catch (error) {
  console.log(error.name + ":", error.message);
}
