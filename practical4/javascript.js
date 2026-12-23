const expressionText = document.getElementById("expression");
const resultOutput = document.getElementById("result");
const keys = document.querySelectorAll(".keypad button");

let current = "0";
let stored = null;
let operator = null;
let waitingForNumber = false;
let justCalculated = false;

function formatNumber(value) {
  if (!Number.isFinite(value)) return "Error";
  return String(Number.parseFloat(value.toPrecision(12)));
}

function updateDisplay() {
  resultOutput.textContent = current;

  if (stored !== null && operator !== null) {
    const symbols = { "+": "+", "-": "−", "*": "×", "/": "÷" };
    expressionText.textContent = `${stored} ${symbols[operator]}`;
  } else if (justCalculated) {
    expressionText.textContent = "Result";
  } else {
    expressionText.textContent = "Ready";
  }
}

function clearCalculator() {
  current = "0";
  stored = null;
  operator = null;
  waitingForNumber = false;
  justCalculated = false;
  updateDisplay();
}

function inputNumber(value) {
  if (waitingForNumber || justCalculated || current === "0") {
    current = value;
    waitingForNumber = false;
    justCalculated = false;
  } else if (current.length < 12) {
    current += value;
  }
  updateDisplay();
}

function inputDecimal() {
  if (justCalculated || waitingForNumber) {
    current = "0.";
    waitingForNumber = false;
    justCalculated = false;
  } else if (!current.includes(".")) {
    current += ".";
  }
  updateDisplay();
}

function applyPercentage() {
  current = formatNumber(Number(current) / 100);
  updateDisplay();
}

function chooseOperator(nextOperator) {
  if (stored !== null && operator !== null && !waitingForNumber) calculate();
  stored = current;
  operator = nextOperator;
  waitingForNumber = true;
  justCalculated = false;
  updateDisplay();
}

function calculate() {
  if (stored === null || operator === null) return;

  const first = Number(stored);
  const second = Number(current);
  let answer;

  if (operator === "+") answer = first + second;
  if (operator === "-") answer = first - second;
  if (operator === "*") answer = first * second;
  if (operator === "/") answer = second === 0 ? NaN : first / second;

  if (second === 0 && operator === "/") {
    current = "Cannot divide";
  } else {
    current = formatNumber(answer);
  }

  expressionText.textContent = "Result";
  stored = null;
  operator = null;
  waitingForNumber = false;
  justCalculated = true;
  resultOutput.textContent = current;
}

function backspace() {
  if (justCalculated) {
    clearCalculator();
    return;
  }
  current = current.length > 1 ? current.slice(0, -1) : "0";
  updateDisplay();
}

keys.forEach(function (key) {
  key.addEventListener("click", function () {
    const action = key.dataset.action;
    if (action === "number") inputNumber(key.dataset.value);
    if (action === "decimal") inputDecimal();
    if (action === "percent") applyPercentage();
    if (action === "operator") chooseOperator(key.dataset.value);
    if (action === "equals") calculate();
    if (action === "clear") clearCalculator();
    if (action === "backspace") backspace();
  });
});

document.addEventListener("keydown", function (event) {
  if (/^Numpad[0-9]$/.test(event.code)) {
    event.preventDefault();
    inputNumber(event.code.slice(-1));
    return;
  }

  const numpadOperators = {
    NumpadAdd: "+",
    NumpadSubtract: "-",
    NumpadMultiply: "*",
    NumpadDivide: "/"
  };

  if (numpadOperators[event.code]) {
    event.preventDefault();
    chooseOperator(numpadOperators[event.code]);
    return;
  }
  if (event.code === "NumpadDecimal") {
    event.preventDefault();
    inputDecimal();
    return;
  }
  if (event.code === "NumpadEnter") {
    event.preventDefault();
    calculate();
    return;
  }

  if (/^[0-9]$/.test(event.key)) inputNumber(event.key);
  if (event.key === "." || event.key === ",") inputDecimal();
  if (["+", "-", "*", "/"].includes(event.key)) chooseOperator(event.key);
  if (event.key === "%") applyPercentage();
  if (event.key === "Enter" || event.key === "=") {
    event.preventDefault();
    calculate();
  }
  if (event.key === "Backspace") backspace();
  if (event.key === "Escape" || event.key === "Delete") clearCalculator();
});

updateDisplay();