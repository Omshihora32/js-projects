// number selection 
const number_1 = document.querySelector("#num1");
const number_2 = document.querySelector("#num2");

// button selection
const additionBtn = document.querySelector("#addBtn");
const subtractionBtn = document.querySelector("#subtractBtn");
const multiplyBtn = document.querySelector("#multiplyBtn");
const divideBtn = document.querySelector("#divideBtn");

// result 
const result_content = document.querySelector(".result-content");
let result = 0;

function calculation(operation) {
    const num1 = parseFloat(number_1.value);
    const num2 = parseFloat(number_2.value);

    if (isNaN(num1) || isNaN(num2)) {
        alert("Please Enter the numbers.");
        return;
    }

    let result;
    let operation_name;

    switch (operation) {
        case "add":
            result = num1 + num2;
            operation_name = "addition";
            break;

        case "sub":
            result = num1 - num2;
            operation_name = "subtraction";
            break;

        case "div":
            result = num1 * num2;
            operation_name = "division";
            break;

        case "mul":
            if (num2 !== 0) {
                result = num1 / num2;
                operation_name = "multiplication";
            }
            else {
                result_content.textContent = "Cannot divide by zero!";
                return;
            }
            break;
    }
    result_content.textContent = `The ${operation_name} of ${num1} and ${num2} is ${result}.`;
}

additionBtn.addEventListener("click" , function(){
    console.log(result_content.textContent);
    calculation("add");
});
subtractionBtn.addEventListener("click" , function(){
    calculation("sub");
});
divideBtn.addEventListener("click" , function(){
    calculation("mul");
});
multiplyBtn.addEventListener("click" , function(){
    calculation("div");
});