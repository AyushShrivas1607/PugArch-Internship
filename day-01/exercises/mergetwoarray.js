
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter first sorted array: ", function(input1) {
    let a = input1.trim().split(/\s+/).map(Number);

    rl.question("Enter second sorted array: ", function(input2) {
        let b = input2.trim().split(/\s+/).map(Number);

        let result = [];
        let i = 0, j = 0;

        while (i < a.length && j < b.length) {
            if (a[i] < b[j]) {
                result.push(a[i++]);
            } else {
                result.push(b[j++]);
            }
        }

        while (i < a.length) result.push(a[i++]);
        while (j < b.length) result.push(b[j++]);

        console.log("Merged array:", result);
        rl.close();
    });
});
