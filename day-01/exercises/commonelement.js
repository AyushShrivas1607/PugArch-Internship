
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter first array: ", function(input1) {
    let a = input1.trim().split(/\s+/).map(Number);

    rl.question("Enter second array: ", function(input2) {
        let b = input2.trim().split(/\s+/).map(Number);

        let set = new Set(a);
        let common = [];

        for (let num of b) {
            if (set.has(num)) {
                common.push(num);
                set.delete(num);
            }
        }

        console.log("Common elements:", common);
        rl.close();
    });
});
