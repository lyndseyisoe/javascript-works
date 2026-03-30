  // create a new string from a given string by changing the position of the first and last characters
function swapFirstLast(str) {
    // Convert to string (in case a number is passed)
    str = str.toString();

    // Check if string length is 1 or less
    if (str.length <= 1) {
        return str;
    }

    const firstCharacter = str[0];
    const lastCharacter = str[str.length - 1];
    const middle = str.substring(1, str.length - 1);

    return lastCharacter + middle + firstCharacter;
}


console.log(swapFirstLast(905));     // 509