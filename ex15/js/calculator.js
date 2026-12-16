const BINARY_OPS = new Set(["+", "−", "×", "÷"]);

const tokenize = (rawExpr) => {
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
};

const precedence = (op) => {
    const table = { "+": 1, "−": 1, "×": 2, "÷": 2, NEG: 3, "%": 4 };
    return table[op] || 0;
};

const toRpn = (tokens) => {
    const output = [];
    const stack = [];

    tokens.forEach((token) => {
        if (token.type === "number" || token.type === "postfix") {
            output.push(token);
            return;
        }

        if (token.type === "unary" || token.type === "lparen") {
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
};

const evaluateRpn = (rpn) => {
    const stack = [];

    rpn.forEach((token) => {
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
};

export const evaluateExpression = (expr) => {
    if (!expr) {
        return 0;
    }
    return evaluateRpn(toRpn(tokenize(expr)));
};

export { BINARY_OPS };
