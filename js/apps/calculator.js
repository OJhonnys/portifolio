// calculator logic
let currentInput = "0";
let previousInput = "";
let operation = null;

function updateDisplay() {
    document.getElementById("calc-display").innerText = currentInput;
}

function appendNum(num) {
    if (currentInput === "0" && num !== ".") {
        currentInput = num;
    } else {
        currentInput += num;
    }

    updateDisplay();
}

function clearDisplay() {
    currentInput = "0";
    previousInput = "";
    operation = null;
    updateDisplay();
}

function toggleSign() {
    currentInput = (parseFloat(currentInput) * -1).toString();
    updateDisplay();
}

function appendOp(op) {
    previousInput = currentInput;
    operation = op;
    currentInput = "0";
}

function percent() {
    currentInput = (parseFloat(currentInput) / 100).toString();
    updateDisplay();
}

function calculate() {
    let result;

    const prev = parseFloat(previousInput);
    const curr = parseFloat(currentInput);

    if (isNaN(prev) || isNaN(curr)) return;

    switch (operation) {
        case "+":
            result = prev + curr;
            break;

        case "-":
            result = prev - curr;
            break;

        case "*":
            result = prev * curr;
            break;

        case "/":
            result = prev / curr;
            break;

        default:
            return;
    }

    currentInput = result.toString();
    previousInput = "";
    operation = null;
    updateDisplay();
}