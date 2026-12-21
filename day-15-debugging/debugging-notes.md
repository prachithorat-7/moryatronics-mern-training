
# Day 15: Error Handling and Debugging in JavaScript

## Goal
Learn how to identify, handle and fix JavaScript errors using Chrome DevTools.

## 1. JavaScript Error Types

- SyntaxError: Incorrect JavaScript syntax.
- TypeError: Performing an invalid operation.
- ReferenceError: Accessing an undefined variable.

## 2. Error Handling

- try: Executes code that may cause an error.
- catch: Handles errors.
- finally: Executes whether an error occurs or not.
- throw: Manually generates an error.

## 3. Custom Error Classes

Custom errors allow developers to create their own error types using the Error class.

Example:
AgeError extends Error.

## 4. Chrome DevTools

Chrome DevTools helps developers find and fix errors.

Important features:

- Sources: View and debug JavaScript files.
- Breakpoints: Pause code execution.
- Watch: Monitor variable values.
- Call Stack: View function execution history.
- Step Over: Execute the next line.
- Step Into: Enter a function.
- Step Out: Exit a function.

## 5. Debugger Statement

The debugger statement pauses JavaScript execution when DevTools is open.

Example:
debugger;

## 6. Console Methods

- console.table(): Displays data in table format.
- console.group(): Groups console messages.
- console.time(): Starts measuring execution time.
- console.timeEnd(): Stops the timer and displays duration.

## 7. Practical Application

Created a Student Marks Calculator using HTML and JavaScript.

Features:
- Accepts student name.
- Accepts student marks.
- Checks pass or fail.
- Handles invalid inputs.
- Uses try/catch/finally.
- Uses debugger statement.

## 8. Screenshots

Screenshot 1: Student Marks Calculator running.

Screenshot 2: Chrome DevTools Sources panel with breakpoint.

Screenshot 3: Watch panel showing name and marks variables.

Screenshot 4: Call Stack showing checkResult().

## 9. Conclusion

I learned how to handle JavaScript errors, create custom errors, use try/catch/finally, and debug applications using Chrome DevTools.
