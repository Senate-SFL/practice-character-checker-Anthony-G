const readline = require('readline-sync');

/*
1. Use readlineSync.question() to prompt a user for input
2. Prompt a user for an index number to find the character at that index
3. Use bracket notation to access the character
4. Print out the character
*/

let indexWord = "Practice";
let userInput = readline.question("The word is: Practice. Enter a number to find the character at that index.: ");
let updatedUserInput = parseInt(userInput);
let userInputIndex = indexWord[updatedUserInput];
console.log(`The letter at index ${updatedUserInput} is ${userInputIndex}`);