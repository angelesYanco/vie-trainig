const numberArray = [1, 2, 3, 4, 5]; // Immutable array of numbers
numberArray.push(6); // Adds 6 to the end of the array

const numberArray2 = [...numberArray];
numberArray2.push(7); // Adds 7 to the end of the new array

console.log({ numberArray, numberArray2 }); // Output: [1, 2, 3, 4, 5, 6]

export {};

