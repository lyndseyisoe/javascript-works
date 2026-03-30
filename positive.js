 //program that checks whether the last digit of three positive integers is the same.

function sameLastDigit(a, b, c) {
    // Get last digits
    let lastA = a % 10;
    let lastB = b % 10;
    let lastC = c % 10;

    // Check if all are equal
    return (lastA === lastB && lastB === lastC);
}

// Example usage
console.log(sameLastDigit(27, 57, 87)); // true
console.log(sameLastDigit(12, 23, 34)); // false