const runBtn = document.querySelector("#runBtn");
const clearBtn = document.querySelector("#clearBtn");
const output = document.querySelector("#output");

function fizz() {
    const fizz = document.createElement("span");
    fizz.className = "fizz";
    fizz.textContent = "Fizz";
    output.appendChild(fizz);
}

function buzz() {
    const buzz = document.createElement("span");
    buzz.className = "buzz";
    buzz.textContent = "Buzz";
    output.appendChild(buzz);
}

function fizzbuzz() {
    const fizzbuzz = document.createElement("span");
    fizzbuzz.className = "fizzbuzz";
    fizzbuzz.textContent = "FizzBuzz";
    output.appendChild(fizzbuzz);
}

function number(num){
const number = document.createElement("span");
number.className = "number";
number.textContent = num;
output.appendChild(number);
}

runBtn.addEventListener("click" , function(){
    for(let i = 1; i <= 100 ; i++){
        if(i%3 === 0 && i%5 === 0){
            fizzbuzz();
        }
        else if(i%3 === 0){
            fizz();
        }
        else if (i%5 === 0){
            buzz();
        }
        else{
            number(i);
        }
    }
});

clearBtn.addEventListener("click" , function(){
    output.innerHTML = "";
});