
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter a string: ", function(str) {
    let left = 0;
    let right = str.length - 1;
    let palindrome = true;

    while (left < right) {
        if (str[left] !== str[right]) {
            palindrome = false;
            break;
        }

        left++;
        right--;
    }

    console.log(
        palindrome ? "Palindrome" : "Not Palindrome"
    );

    rl.close();
});
