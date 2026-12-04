
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter a string: ", function(str) {
    let frequency = {};

    for (let ch of str) {
        frequency[ch] = (frequency[ch] || 0) + 1;
    }

    console.log(frequency);
    rl.close();
});
