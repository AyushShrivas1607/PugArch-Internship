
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

    let found = false;

    for (let ch of str) {
        if (frequency[ch] === 1) {
            console.log("First non-repeating:", ch);
            found = true;
            break;
        }
    }

    if (!found) {
        console.log("No non-repeating character");
    }

    rl.close();
});
