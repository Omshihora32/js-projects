const number_input = document.querySelector(".number-input");
const checkBtn = document.querySelector(".check-btn");
const result = document.querySelector(".result");
const result_list = document.querySelector("#List");
const subtitle_small = document.querySelector("#massage");

function checkPrime(number) {
    if(number <= 1) return false;
    if(number === 2) return true;
    for (let i = 2; i < number; i++) {
        if (number % i === 0) {
            return false;
        }
    }
    return true;
}

function PrimeList(number) {
    const primes = new Set();
    for(let i = 0 ; i < number;i++){
        if(checkPrime(i)){
            primes.add(i);
        }
    }
    return [...primes].join(", ");
}

checkBtn.addEventListener("click", function () {
    let input = Number(number_input.value);

    if (checkPrime(input)) { result.textContent = `${input} Is A Prime Number.`; }
    else { result.textContent = `${input} Is Not A Prime Number.`; }

    subtitle_small.textContent = `Bonus: List all prime numbers up to ${input}`;

    result_list.textContent = PrimeList(input);

    number_input.value = "";
});