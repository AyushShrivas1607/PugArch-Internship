
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter numbers: ", function(input) {
    let arr = input.trim().split(/\s+/).map(Number);

    rl.question("Enter n: ", function(value) {
        let n = Number(value);

        let expected = n * (n + 1) / 2;
        let actual = 0;

        for (let num of arr) {
            actual += num;
        }

        console.log("Missing number:", expected - actual);
        rl.close();
    });
});
