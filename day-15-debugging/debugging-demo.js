function checkResult() {
  const name = document.getElementById("studentName").value;
  const marks = Number(document.getElementById("marks").value);

  console.log("Student:", name);
  console.log("Marks:", marks);

  debugger;

  try {
    if (name === "") {
      throw new Error("Please enter student name");
    }

    if (marks < 0 || marks > 100) {
      throw new Error("Marks must be between 0 and 100");
    }

    if (marks >= 40) {
      document.getElementById("result").textContent =
        name + " - You passed!";
    } else {
      document.getElementById("result").textContent =
        name + " - You failed!";
    }
  } catch (error) {
    document.getElementById("result").textContent = error.message;
    console.error("Error:", error.message);
  } finally {
    console.log("Result checking completed");
  }
}

document
  .getElementById("checkButton")
  .addEventListener("click", checkResult);
