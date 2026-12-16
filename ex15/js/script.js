(function () {
    const expressionEl = document.getElementById("calc-expression");
    const resultEl = document.getElementById("calc-result");
    const keypadEl = document.getElementById("calc-keypad");

    const BINARY_OPS = new Set(["+", "−", "×", "÷"]);
    let expression = "";
    let justEvaluated = false;

    function tokenize(rawExpr) {
        const cleaned = rawExpr.replace(/\s+/g, "").replace(/-/g, "−");
        const tokens = [];
        let i = 0;

        while (i < cleaned.length) {
            const ch = cleaned[i];

            if ((ch >= "0" && ch <= "9") || ch === ".") {
                let numStr = "";
                let dotCount = 0;
                while (i < cleaned.length && ((cleaned[i] >= "0" && cleaned[i] <= "9") || cleaned[i] === ".")) {
                    if (cleaned[i] === ".") {
                        dotCount += 1;
                        if (dotCount > 1) {
                            throw new Error("SYNTAX");
                        }
                    }
                    numStr += cleaned[i];
                    i += 1;
                }
                if (numStr === ".") {
                    throw new Error("SYNTAX");
                }
                tokens.push({ type: "number", value: Number(numStr) });
                continue;
            }

            if (ch === "(" || ch === ")" || ch === "%" || BINARY_OPS.has(ch)) {
                const prev = tokens[tokens.length - 1];
                const isUnaryMinus =
                    ch === "−" &&
                    (!prev || prev.type === "op" || prev.type === "lparen");

                if (isUnaryMinus) {
                    tokens.push({ type: "unary", value: "NEG" });
                } else if (ch === "(") {
                    tokens.push({ type: "lparen", value: "(" });
                } else if (ch === ")") {
                    tokens.push({ type: "rparen", value: ")" });
                } else if (ch === "%") {
                    tokens.push({ type: "postfix", value: "%" });
                } else {
                    tokens.push({ type: "op", value: ch });
                }
                i += 1;
                continue;
            }

            throw new Error("SYNTAX");
        }

        return tokens;
    }

    function precedence(op) {
        if (op === "+" || op === "−") {
            return 1;
        }
        if (op === "×" || op === "÷") {
            return 2;
        }
        if (op === "NEG") {
            return 3;
        }
        if (op === "%") {
            return 4;
        }
        return 0;
    }

    function toRpn(tokens) {
        const output = [];
        const stack = [];

        tokens.forEach(function (token) {
            if (token.type === "number") {
                output.push(token);
                return;
            }

            if (token.type === "postfix") {
                output.push(token);
                return;
            }

            if (token.type === "unary") {
                stack.push(token);
                return;
            }

            if (token.type === "op") {
                while (stack.length > 0) {
                    const top = stack[stack.length - 1];
                    if (top.type !== "lparen" && precedence(top.value) >= precedence(token.value)) {
                        output.push(stack.pop());
                    } else {
                        break;
                    }
                }
                stack.push(token);
                return;
            }

            if (token.type === "lparen") {
                stack.push(token);
                return;
            }

            if (token.type === "rparen") {
                while (stack.length > 0 && stack[stack.length - 1].type !== "lparen") {
                    output.push(stack.pop());
                }
                if (stack.length === 0) {
                    throw new Error("SYNTAX");
                }
                stack.pop();
            }
        });

        while (stack.length > 0) {
            const top = stack.pop();
            if (top.type === "lparen") {
                throw new Error("SYNTAX");
            }
            output.push(top);
        }

        return output;
    }

    function evaluateRpn(rpn) {
        const stack = [];

        rpn.forEach(function (token) {
            if (token.type === "number") {
                stack.push(token.value);
                return;
            }

            if (token.type === "unary") {
                if (stack.length < 1) {
                    throw new Error("SYNTAX");
                }
                stack.push(-stack.pop());
                return;
            }

            if (token.type === "postfix") {
                if (stack.length < 1) {
                    throw new Error("SYNTAX");
                }
                stack.push(stack.pop() / 100);
                return;
            }

            if (token.type === "op") {
                if (stack.length < 2) {
                    throw new Error("SYNTAX");
                }
                const right = stack.pop();
                const left = stack.pop();
                if (token.value === "+") {
                    stack.push(left + right);
                } else if (token.value === "−") {
                    stack.push(left - right);
                } else if (token.value === "×") {
                    stack.push(left * right);
                } else if (token.value === "÷") {
                    if (right === 0) {
                        throw new Error("DIV_ZERO");
                    }
                    stack.push(left / right);
                }
            }
        });

        if (stack.length !== 1 || !Number.isFinite(stack[0])) {
            throw new Error("SYNTAX");
        }

        return Number(stack[0].toPrecision(12));
    }

    function evaluateExpression(expr) {
        if (!expr) {
            return 0;
        }
        const tokens = tokenize(expr);
        const rpn = toRpn(tokens);
        return evaluateRpn(rpn);
    }

    function updateDisplay(resultText) {
        expressionEl.textContent = expression || "0";
        if (resultText !== undefined) {
            resultEl.textContent = resultText;
        }
    }

    function appendValue(val) {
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
    }

    function handleParenthesis() {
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
        } else {
            if (lastChar && ((lastChar >= "0" && lastChar <= "9") || lastChar === ")" || lastChar === "%")) {
                expression += "×(";
            } else {
                expression += "(";
            }
        }
        updateDisplay();
    }

    function handleClear() {
        expression = "";
        justEvaluated = false;
        updateDisplay("0");
    }

    function handleEquals() {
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
    }

    function init() {
        keypadEl.addEventListener("click", function (event) {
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

        document.addEventListener("keydown", function (event) {
            const key = event.key;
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
            } else if (key === "Backspace") {
                if (!justEvaluated && expression.length > 0) {
                    expression = expression.slice(0, -1);
                    updateDisplay();
                }
            }
        });
    }

    document.addEventListener("DOMContentLoaded", init);
})();
