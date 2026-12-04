
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter numbers: ", function(input) {
    let arr = input.trim().split(/\s+/).map(Number);

    let unique = [...new Set(arr)];

    console.log("Unique elements:", unique);
    rl.close();
});
