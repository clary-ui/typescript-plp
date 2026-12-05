// Function that multiplies two numbers

function multiply(x: number, y: number): number {
    return x * y;
}

let product: number = multiply(5, 4);
console.log(product); // 20


// Recursive function (factorial)

function factorial(n: number): number {
    if (n <= 1) {
        return 1;
    }
    return n * factorial(n - 1);
}

let answer: number = factorial(5);
console.log(answer); // 120
// The function calls itself until n reaches 1.


// Function that splits a string into two strings

function splitString(word: string): [string, string] {
    let middle: number = word.length / 2;
    return [word.substring(0, middle), word.substring(middle)];
}

let parts: [string, string] = splitString("Hello");
console.log(parts[0]); // He
console.log(parts[1]); // llo
// A tuple allows the function to return both strings.


// Testing pass-by-value

function changeNumber(n: number): void {
    n = 10;
}

let original: number = 5;
changeNumber(original);

console.log(original); // 5
// The original variable does not change because TypeScript uses pass-by-value.
// The function only changes its local copy of the number.
