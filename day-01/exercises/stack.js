
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter stack elements: ", function(input) {
    let stack = input.trim().split(/\s+/).map(Number);

    console.log("Stack:", stack);

    console.log("Popped element:", stack.pop());

    console.log("Top element:", stack[stack.length - 1]);

    rl.close();
});
