
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter first number: ", (input1) => {

    let num1 = Number(input1);

    rl.question("Enter operator (+, -, *, /): ", (operator) => {

        rl.question("Enter second number: ", (input2) => {

            let num2 = Number(input2);
            let random = Math.random();
            let result;

            if (random < 0.1) {

                if (operator == "+") {
                    result = num1 - num2;
                }
                else if (operator == "*") {
                    result = num1 + num2;
                }
                else if (operator == "-") {
                    result = num1 / num2;
                }
                else if (operator == "/") {
                    result = num1 ** num2;
                }
                else {
                    result = "Invalid operator";
                }

                console.log("Faulty Result:", result);

            } else {

                if (operator == "+") {
                    result = num1 + num2;
                }
                else if (operator == "*") {
                    result = num1 * num2;
                }
                else if (operator == "-") {
                    result = num1 - num2;
                }
                else if (operator == "/") {
                    result = num1 / num2;
                }
                else {
                    result = "Invalid operator";
                }

                console.log("Correct Result:", result);
            }

            rl.close();
        });
    });
});

