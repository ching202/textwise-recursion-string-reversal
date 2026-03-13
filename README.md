# TextWise Recursion String Reversal

This project demonstrates how to reverse a string using recursion in JavaScript.

## Implementation

The function recursively calls itself while removing the first character of the string until it reaches the base case.

Base Case:
- If the string is empty or length 1, return the string.

Recursive Case:
- Call the function on the rest of the string and append the first character.

Example:

reverse("cat")

reverse("at") + "c"
reverse("t") + "a" + "c"

Result:
"tac"

## Running Tests

Install dependencies:

npm install

Run tests:

npm test

## Test Cases

Normal Cases:
- hello -> olleh
- textwise -> esiwtxet
- 12345 -> 54321

Edge Cases:
- empty string
- single character
- string with spaces

## Time Complexity

O(n) because every character is processed once.

## Space Complexity

O(n) due to the recursion stack.
