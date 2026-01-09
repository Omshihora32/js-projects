// Input and result selection
const arrayInput = document.querySelector("#arrayInput");
const result_content = document.querySelector(".result-content");
const arrayDisplay = document.querySelector("#arrayDisplay");

// Button selection
const sumBtn = document.querySelector("#sumBtn");
const averageBtn = document.querySelector("#averageBtn");
const largestBtn = document.querySelector("#largestBtn");
const smallestBtn = document.querySelector("#smallestBtn");
const sortBtn = document.querySelector("#sortBtn");

function display_arr(){
    let input = arrayInput.value.split(",");
    let arr = [];
    for (let i = 0; i < input.length; i++) {
        if(parseInt(input[i]) !== NaN){arr.push(parseInt(input[i]));}
        else alert("please Enter the number");
    }
    return arr;
}

function ArrayManipulation(conversionType , arr) {
    if (arrayInput.value === "") {
        result_content.textContent = "Please enter some text!";
        return;
    }

    let result;
    let length = arrayInput.value.split(",").length;
    let sum = 0;

    switch (conversionType) {
        case "Sum":
            for (let i = 0; i < length; i++) {
                sum += arr[i];
            }
            result = `Sum Of This Array : ${sum}`;
            break;

        case "Avg":
            let avg;
            sum = 0;
            for (let i = 0; i < length; i++) {
                sum += arr[i];
            }
            avg = sum / length;
            result = `Avg Of This Array : ${avg}`;
            break;

        case "Max":
            let max = arr[0];
            for (let i = 0; i < arr.length; i++) {
                if (arr[i] > max) {
                    max = arr[i];
                }
            }
            result = `Maximum Element Of This Array : ${max}`;
            break;

        case "Min":
            let min = arr[0];
            for (let i = 0; i < arr.length; i++) {
                if (arr[i] < min) {
                    min = arr[i];
                }
            }
            result = `Minimum Element Of This Array : ${min}`;
            break;

        case "Sort":
            for (let i = 0; i < arr.length; i++) {
                for (let j = 0; j < arr.length; j++) {
                    if (arr[i] < arr[j]) {
                        let temp = arr[i];
                        arr[i] = arr[j];
                        arr[j] = temp;
                    }
                }
            }
            result = `Sorted Array : [${arr}]`;
            break;
    }
    result_content.textContent = result;
}

arrayInput.addEventListener("input" , function(){
    arrayDisplay.textContent = `Array : [${display_arr()}]`
});

sumBtn.addEventListener("click", () => ArrayManipulation("Sum" , display_arr()));
averageBtn.addEventListener("click", () => ArrayManipulation("Avg" , display_arr()));
largestBtn.addEventListener("click", () => ArrayManipulation("Max" , display_arr()));
smallestBtn.addEventListener("click", () => ArrayManipulation("Min" , display_arr()));
sortBtn.addEventListener("click", () => ArrayManipulation("Sort" , display_arr()));