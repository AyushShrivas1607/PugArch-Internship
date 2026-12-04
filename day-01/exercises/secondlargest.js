
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter numbers: ", function(input) {
    let arr = input.trim().split(/\s+/).map(Number);

    let largest = -Infinity;
    let second = -Infinity;

    for (let num of arr) {
        if (num > largest) {
            second = largest;
            largest = num;
        } else if (num > second && num !== largest) {
            second = num;
        }
    }

    if (second === -Infinity) {
        console.log("Second largest not found");
    } else {
        console.log("Second largest:", second);
    }

    rl.close();
});
