// Display elements
const currentOperandText = document.querySelector('[data-current-operand]');
const previousOperandText = document.querySelector('[data-previous-operand]');

// Buttons
const numberButtons = document.querySelectorAll('[data-number]');
const operationButtons = document.querySelectorAll('[data-operation]');
const equalsButton = document.querySelector('[data-equals]');
const deleteButton = document.querySelector('[data-delete]');
const allClearButton = document.querySelector('[data-all-clear]');

// Calculator State
let currentValue = '';
let previousValue = '';
let operator = null;

/* ---------------- Core Functions ---------------- */

function clearScreen() {
    currentValue = '';
    previousValue = '';
    operator = null;
    updateDisplay();
}

function deleteLastDigit() {
    currentValue = currentValue.slice(0, -1);
    updateDisplay();
}

function appendNumber(number) {
    if (number === '.' && currentValue.includes('.')) return;
    currentValue += number;
    updateDisplay();
}

function chooseOperation(op) {
    if (currentValue === '') return;

    if (previousValue !== '') {
        compute();
    }

    operator = op;
    previousValue = currentValue;
    currentValue = '';
    updateDisplay();
}

function compute() {
    const prev = parseFloat(previousValue);
    const curr = parseFloat(currentValue);

    if (isNaN(prev) || isNaN(curr)) return;

    let result;

    switch (operator) {
        case '+':
            result = prev + curr;
            break;
        case '-':
            result = prev - curr;
            break;
        case '×':
            result = prev * curr;
            break;
        case '÷':
            if (curr === 0) {
                alert('Division by zero!');
                clearScreen();
                return;
            }
            result = prev / curr;
            break;
        default:
            return;
    }

    currentValue = result.toString();
    operator = null;
    previousValue = '';
    updateDisplay();
}

function updateDisplay() {
    currentOperandText.textContent = currentValue || '0';
    previousOperandText.textContent = operator
        ? `${previousValue} ${operator}`
        : '';
}

/* ---------------- Event Listeners ---------------- */

numberButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        appendNumber(btn.textContent);
    });
});

operationButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        chooseOperation(btn.textContent);
    });
});

equalsButton.addEventListener('click', () => {
    compute();
});

deleteButton.addEventListener('click', () => {
    deleteLastDigit();
});

allClearButton.addEventListener('click', () => {
    clearScreen();
});
