 //program to check whether all the digits in a given number are the same or not.
function allDigitsSame(num) {
    let str = num.toString();

    for (let i = 1; i < str.length; i++) {
        if (str[i] !== str[0]) {
            return false;
        }
    }
    return true;
}

// Example usage
console.log(allDigitsSame(1111)); // true
console.log(allDigitsSame(222));  // true
console.log(allDigitsSame(123));  // false