(() => {
  const displayExpression = document.getElementById("expression");
  const displayResult = document.getElementById("result");
  const buttons = document.querySelectorAll(".btn");
  const themeToggleBtn = document.getElementById("themeToggle");

  let currentInput = "0"; 
  let expression = "";
  let resetInputOnNextNumber = false;
  let memory = 0;

  const operators = ["+", "-", "*", "/"];

  const operatorMap = {
    add: "+",
    subtract: "-",
    multiply: "*",
    divide: "/"
  };

  const displayOperatorMap = {
    "+": "+",
    "-": "−",
    "*": "×",
    "/": "÷"
  };

  function evaluateExpression(expr) {
    try {
      if (/[^0-9+\-*/.%() ]/.test(expr)) return "Error";
      const evalFunc = new Function(`return ${expr}`);
      let val = evalFunc();
      if (val === Infinity || val === -Infinity || Number.isNaN(val)) return "Error";
      if (typeof val === "number" && !Number.isInteger(val)) {
        val = parseFloat(val.toFixed(10));
      }
      return val;
    } catch {
      return "Error";
    }
  }

  function updateDisplay() {
    const exprForDisplay = expression
      .replace(/[\+\-\*\/]/g, (match) => displayOperatorMap[match]) + (resetInputOnNextNumber ? "" : (currentInput !== "0" ? displayInputForDisplay(currentInput) : ""));
    displayExpression.textContent = exprForDisplay.trim();
    displayResult.textContent = currentInput;
  }

  function displayInputForDisplay(input) {
    return input;
  }

  function handleButtonClick(e) {
    const action = e.target.getAttribute("data-action");
    if (!action) return;

    if (action === "AC") {
      currentInput = "0";
      expression = "";
      resetInputOnNextNumber = false;
      updateDisplay();
      return;
    }

    if (action === "C") {
      currentInput = "0";
      updateDisplay();
      return;
    }

    if (["add", "subtract", "multiply", "divide"].includes(action)) {
      handleOperator(action);
      return;
    }

    if (action === "equals") {
      handleEquals();
      return;
    }

    if (action === ".") {
      handleDecimal();
      return;
    }

    if (action === "percent") {
      handlePercent();
      return;
    }

    if (["MC", "MR", "Mplus", "Mminus"].includes(action)) {
      handleMemory(action);
      return;
    }

    if (/^\d$/.test(action)) {
      handleNumber(action);
      return;
    }
  }

  function handleNumber(num) {
    if (resetInputOnNextNumber) {
      currentInput = num;
      resetInputOnNextNumber = false;
    } else if (currentInput === "0") {
      currentInput = num;
    } else {
      currentInput += num;
    }
    updateDisplay();
  }

  function handleDecimal() {
    if (resetInputOnNextNumber) {
      currentInput = "0.";
      resetInputOnNextNumber = false;
      updateDisplay();
      return;
    }
    if (!currentInput.includes(".")) {
      currentInput += ".";
      updateDisplay();
    }
  }

  function handleOperator(action) {
    const op = operatorMap[action];
    if (resetInputOnNextNumber) {
      if (expression.length > 0 && operators.includes(expression.slice(-1))) {
        expression = expression.slice(0, -1) + op;
      }
    } else {
      expression += currentInput + op;
      resetInputOnNextNumber = true;
    }
    currentInput = "0";
    updateDisplay();
  }

  function handleEquals() {
    if (!resetInputOnNextNumber) {
      expression += currentInput;
    } else {
      if (expression.length > 0) {
      } else {
        return;
      }
    }
    const value = evaluateExpression(expression);
    currentInput = value.toString();
    expression = "";
    resetInputOnNextNumber = true;
    updateDisplay();
  }

  function handlePercent() {
    let val = parseFloat(currentInput);
    if (isNaN(val)) return;
    val = val / 100;
    currentInput = val.toString();
    updateDisplay();
  }

  function handleMemory(action) {
    let currVal = parseFloat(currentInput);
    if (isNaN(currVal)) return;
    switch (action) {
      case "MC":
        memory = 0;
        break;
      case "MR":
        currentInput = memory.toString();
        resetInputOnNextNumber = true;
        break;
      case "Mplus":
        memory += currVal;
        break;
      case "Mminus":
        memory -= currVal;
        break;
    }
    updateDisplay();
  }

  function handleKeyDown(e) {
    if (e.repeat) return;
    const key = e.key;
    if ((key >= "0" && key <= "9") || key === ".") {
      e.preventDefault();
      handleNumber(key);
      if (key === ".") handleDecimal();
      return;
    }
    if (key === "+" || key === "-" || key === "*" || key === "/") {
      e.preventDefault();
      const keyMap = { "+": "add", "-": "subtract", "*": "multiply", "/": "divide" };
      handleOperator(keyMap[key]);
      return;
    }
    if (key === "Enter" || key === "=") {
      e.preventDefault();
      handleEquals();
      return;
    }
    if (key === "Backspace") {
      e.preventDefault();
      if (!resetInputOnNextNumber) {
        if (currentInput.length > 1) {
          currentInput = currentInput.slice(0, -1);
        } else {
          currentInput = "0";
        }
        updateDisplay();
      } else {
        currentInput = "0";
        expression = "";
        resetInputOnNextNumber = false;
        updateDisplay();
      }
      return;
    }
    if (key === "Escape") {
      e.preventDefault();
      currentInput = "0";
      expression = "";
      resetInputOnNextNumber = false;
      updateDisplay();
      return;
    }
    if (key === "%") {
      e.preventDefault();
      handlePercent();
      return;
    }
  }

  function toggleTheme() {
    document.body.classList.toggle("dark-theme");
    if (document.body.classList.contains("dark-theme")) {
      themeToggleBtn.textContent = "☀️";
      themeToggleBtn.setAttribute("aria-label", "Switch to Light Mode");
    } else {
      themeToggleBtn.textContent = "🌙";
      themeToggleBtn.setAttribute("aria-label", "Switch to Dark Mode");
    }
  }

  function init() {
    buttons.forEach(btn => {
      btn.addEventListener("click", handleButtonClick);
    });
    document.addEventListener("keydown", handleKeyDown);
    themeToggleBtn.addEventListener("click", toggleTheme);
    updateDisplay();
  }

  init();
})();
