import { BINARY_OPS, evaluateExpression } from "./calculator.js";

const expressionEl = document.getElementById("calc-expression");
const resultEl = document.getElementById("calc-result");
const keypadEl = document.getElementById("calc-keypad");

let expression = "";
let justEvaluated = false;

const updateDisplay = (resultText) => {
    expressionEl.textContent = expression || "0";
    if (resultText !== undefined) {
        resultEl.textContent = resultText;
    }
};

const appendValue = (val) => {
    if (justEvaluated) {
        if (BINARY_OPS.has(val) || val === "%") {
            expression = resultEl.textContent === "Lỗi chia 0" || resultEl.textContent === "Lỗi"
                ? ""
                : resultEl.textContent.replace(/-/g, "−");
        } else {
            expression = "";
        }
        justEvaluated = false;
    }

    const lastChar = expression.slice(-1);

    if (BINARY_OPS.has(val)) {
        if (!expression && val !== "−") {
            return;
        }
        if (BINARY_OPS.has(lastChar)) {
            expression = expression.slice(0, -1) + val;
            updateDisplay();
            return;
        }
    }

    if (val === ".") {
        const parts = expression.split(/[+\−×÷()%]/);
        const currentSegment = parts[parts.length - 1];
        if (currentSegment.includes(".")) {
            return;
        }
        if (!currentSegment) {
            expression += "0";
        }
    }

    expression += val;
    updateDisplay();
};

const handleParenthesis = () => {
    if (justEvaluated) {
        expression = "";
        justEvaluated = false;
    }

    const openCount = (expression.match(/\(/g) || []).length;
    const closeCount = (expression.match(/\)/g) || []).length;
    const lastChar = expression.slice(-1);
    const canClose =
        openCount > closeCount &&
        lastChar !== "" &&
        lastChar !== "(" &&
        !BINARY_OPS.has(lastChar);

    if (canClose) {
        expression += ")";
    } else if (lastChar && ((lastChar >= "0" && lastChar <= "9") || lastChar === ")" || lastChar === "%")) {
        expression += "×(";
    } else {
        expression += "(";
    }
    updateDisplay();
};

const handleClear = () => {
    expression = "";
    justEvaluated = false;
    updateDisplay("0");
};

const handleEquals = () => {
    if (!expression) {
        updateDisplay("0");
        return;
    }

    try {
        const value = evaluateExpression(expression);
        updateDisplay(String(value));
        justEvaluated = true;
    } catch (err) {
        updateDisplay(err.message === "DIV_ZERO" ? "Lỗi chia 0" : "Lỗi");
        justEvaluated = true;
    }
};

keypadEl.addEventListener("click", (event) => {
    const btn = event.target.closest("button");
    if (!btn) {
        return;
    }

    const action = btn.dataset.action;
    if (action === "clear") {
        handleClear();
        return;
    }
    if (action === "paren") {
        handleParenthesis();
        return;
    }
    if (action === "equals") {
        handleEquals();
        return;
    }

    if (btn.dataset.value) {
        appendValue(btn.dataset.value);
    }
});

document.addEventListener("keydown", (event) => {
    const { key } = event;
    if ((key >= "0" && key <= "9") || key === "." || key === "%" || key === "(" || key === ")" || key === "+") {
        appendValue(key);
    } else if (key === "-") {
        appendValue("−");
    } else if (key === "*") {
        appendValue("×");
    } else if (key === "/") {
        event.preventDefault();
        appendValue("÷");
    } else if (key === "Enter" || key === "=") {
        event.preventDefault();
        handleEquals();
    } else if (key === "Escape") {
        handleClear();
    } else if (key === "Backspace" && !justEvaluated && expression.length > 0) {
        expression = expression.slice(0, -1);
        updateDisplay();
    }
});
