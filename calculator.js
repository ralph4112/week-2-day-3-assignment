const display = document.querySelector("#display");
const buttonsContainer = document.querySelector("#buttons");

let currentValue = "0";
let storedValue = null;
let pendingOperator = null;
let waitingForOperand = false;

const buttonLayout = [
  { label: "C", type: "clear" },
  { label: "÷", type: "operator", value: "÷" },
  { label: "×", type: "operator", value: "×" },
  { label: "⌫", type: "backspace" },
  { label: "7", type: "digit", value: "7" },
  { label: "8", type: "digit", value: "8" },
  { label: "9", type: "digit", value: "9" },
  { label: "-", type: "operator", value: "-" },
  { label: "4", type: "digit", value: "4" },
  { label: "5", type: "digit", value: "5" },
  { label: "6", type: "digit", value: "6" },
  { label: "+", type: "operator", value: "+" },
  { label: "1", type: "digit", value: "1" },
  { label: "2", type: "digit", value: "2" },
  { label: "3", type: "digit", value: "3" },
  { label: "=", type: "equals" },
  { label: "0", type: "digit", value: "0", wide: true },
  { label: ".", type: "decimal" },
];

function updateDisplay() {
  display.textContent = currentValue;
}

function parseCurrent() {
  return parseFloat(currentValue);
}

function compute(a, b, operator) {
  switch (operator) {
    case "+":
      return a + b;
    case "-":
      return a - b;
    case "×":
      return a * b;
    case "÷":
      return b === 0 ? "Error" : a / b;
    default:
      return b;
  }
}

function inputDigit(digit) {
  if (waitingForOperand) {
    currentValue = digit;
    waitingForOperand = false;
  } else {
    currentValue = currentValue === "0" ? digit : currentValue + digit;
  }
  updateDisplay();
}

function inputDecimal() {
  if (waitingForOperand) {
    currentValue = "0.";
    waitingForOperand = false;
  } else if (!currentValue.includes(".")) {
    currentValue += ".";
  }
  updateDisplay();
}

function handleOperator(nextOperator) {
  const inputValue = parseCurrent();

  if (storedValue !== null && pendingOperator && !waitingForOperand) {
    const result = compute(storedValue, inputValue, pendingOperator);
    if (result === "Error") {
      currentValue = "Error";
      storedValue = null;
      pendingOperator = null;
      waitingForOperand = true;
      updateDisplay();
      return;
    }
    storedValue = result;
    currentValue = String(result);
  } else {
    storedValue = inputValue;
  }

  pendingOperator = nextOperator;
  waitingForOperand = true;
  updateDisplay();
}

function handleEquals() {
  if (pendingOperator === null || storedValue === null) return;

  const inputValue = parseCurrent();
  const result = compute(storedValue, inputValue, pendingOperator);

  currentValue = result === "Error" ? "Error" : String(result);
  storedValue = null;
  pendingOperator = null;
  waitingForOperand = true;
  updateDisplay();
}

function clearAll() {
  currentValue = "0";
  storedValue = null;
  pendingOperator = null;
  waitingForOperand = false;
  updateDisplay();
}

function backspace() {
  if (waitingForOperand || currentValue === "Error") return;

  if (currentValue.length <= 1) {
    currentValue = "0";
  } else {
    currentValue = currentValue.slice(0, -1);
  }
  updateDisplay();
}

function handleButtonClick(type, value) {
  switch (type) {
    case "digit":
      inputDigit(value);
      break;
    case "decimal":
      inputDecimal();
      break;
    case "operator":
      handleOperator(value);
      break;
    case "equals":
      handleEquals();
      break;
    case "clear":
      clearAll();
      break;
    case "backspace":
      backspace();
      break;
  }
}

function createButton({ label, type, value, wide }) {
  const button = document.createElement("button");
  button.textContent = label;

  if (type === "digit") button.className = "btn-digit";
  else if (type === "decimal") button.className = "btn-decimal";
  else if (type === "operator") button.className = "btn-operator";
  else if (type === "equals") button.className = "btn-equals";
  else if (type === "clear" || type === "backspace") button.className = "btn-clear";
  if (wide) button.classList.add("btn-zero");

  button.addEventListener("click", () => handleButtonClick(type, value));
  return button;
}

buttonLayout.forEach((config) => {
  buttonsContainer.appendChild(createButton(config));
});

const operatorKeyMap = {
  "+": "+",
  "-": "-",
  "*": "×",
  "/": "÷",
};

document.addEventListener("keydown", (event) => {
  const key = event.key;

  if (key >= "0" && key <= "9") {
    event.preventDefault();
    inputDigit(key);
  } else if (key === ".") {
    event.preventDefault();
    inputDecimal();
  } else if (key in operatorKeyMap) {
    event.preventDefault();
    handleOperator(operatorKeyMap[key]);
  } else if (key === "Enter" || key === "=") {
    event.preventDefault();
    handleEquals();
  } else if (key === "Escape" || key === "c" || key === "C") {
    event.preventDefault();
    clearAll();
  } else if (key === "Backspace") {
    event.preventDefault();
    backspace();
  }
});

updateDisplay();
