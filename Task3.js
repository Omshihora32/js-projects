// Input and result selection
const stringInput = document.querySelector("#stringInput");
const result_content = document.querySelector(".result-content");

// Button selection
const uppercaseBtn = document.querySelector("#uppercaseBtn");
const lowercaseBtn = document.querySelector("#lowercaseBtn");
const countBtn = document.querySelector("#countBtn");
const reverseBtn = document.querySelector("#reverseBtn");
const palindromeBtn = document.querySelector("#palindromeBtn");

function stringManipulation(conversionType) {
    let input = stringInput.value;
    
    if (input.trim() === "") {
        result_content.textContent = "Please enter some text!";
        return;
    }

    let result;
    let length = input.length;
    
    switch (conversionType) {
        case "UpperCase":
            result = `Uppercase: ${input.toUpperCase()}`;
            break;

        case "LowerCase":
            result = `Lowercase: ${input.toLowerCase()}`;
            break;

        case "count":
            result = `Total characters: ${length}`;
            break;

        case "Reverse":
            let reversed = "";
            for (let i = input.length - 1; i >= 0; i--) {
                reversed += input[i];
            }
            result = `Reversed: ${reversed}`;
            break;

        case "CheckPalindrome":
            // Clean input: remove spaces and special chars, convert to lowercase
            let cleanedInput = input.toLowerCase().replace(/[^a-z0-9]/g, '');
            let isPalindrome = true;
            
            // Only check half the string
            for (let i = 0; i < Math.floor(cleanedInput.length / 2); i++) {
                if (cleanedInput[i] !== cleanedInput[cleanedInput.length - 1 - i]) {
                    isPalindrome = false;
                    break;
                }
            }
            
            result = isPalindrome 
                ? `"${input}" is a palindrome! ✓` 
                : `"${input}" is not a palindrome ✗`;
            break;
    }

    result_content.textContent = result;
}

uppercaseBtn.addEventListener("click", () => stringManipulation("UpperCase"));
lowercaseBtn.addEventListener("click", () => stringManipulation("LowerCase"));
countBtn.addEventListener("click", () => stringManipulation("count"));
reverseBtn.addEventListener("click", () => stringManipulation("Reverse"));
palindromeBtn.addEventListener("click", () => stringManipulation("CheckPalindrome"));