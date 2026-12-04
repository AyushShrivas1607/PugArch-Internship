
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter queue elements: ", function(input) {
    let queue = input.trim().split(/\s+/).map(Number);

    console.log("Queue:", queue);

    console.log("Removed element:", queue.shift());

    console.log("Front element:", queue[0]);

    rl.close();
});
