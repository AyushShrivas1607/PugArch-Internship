
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter array elements: ", function(input) {
    let arr = input.trim().split(/\s+/).map(Number);

    let current = arr[0];
    let maximum = arr[0];

    for (let i = 1; i < arr.length; i++) {
        current = Math.max(arr[i], current + arr[i]);
        maximum = Math.max(maximum, current);
    }

    console.log("Maximum subarray sum:", maximum);
    rl.close();
});
