function getValue(token, variables) {
    if (!isNaN(parseFloat(token)) && isFinite(token)) {
        return parseFloat(token);
    }
    else if (variables.hasOwnProperty(token)) {
        return variables[token];
    }
    return null;
}

function validateVariables(expr, variables) {
    const tokens = expr.split(/([+\-*/()])/).map(t => t.trim()).filter(t => t);
    const undeclared = [];

    tokens.forEach(token => {
        if (!['+', '-', '*', '/', '(', ')'].includes(token) &&
            isNaN(parseFloat(token))) {
            if (!variables.hasOwnProperty(token)) {
                undeclared.push(token);
            }
        }
    });

    return undeclared;
}

function evaluateExpression(expr, variables) {
    let expression = expr;

    const varNames = Object.keys(variables).sort((a, b) => b.length - a.length);

    varNames.forEach(varName => {
        const regex = new RegExp('\\b' + varName + '\\b', 'g');
        expression = expression.replace(regex, variables[varName]);
    });

    try {
        return Function('"use strict"; return (' + expression + ')')();
    } catch (e) {
        return NaN;
    }
}

function evaluateCondition(condition, variables) {
    let expr = condition;

    const varNames = Object.keys(variables).sort((a, b) => b.length - a.length);

    varNames.forEach(varName => {
        const regex = new RegExp('\\b' + varName + '\\b', 'g');
        expr = expr.replace(regex, variables[varName]);
    });

    try {
        return Function('"use strict"; return (' + expr + ')')();
    } catch (e) {
        return false;
    }
}

function updateVariableSelects() {
    const declareInput = document.querySelector('[data-type="Объявить переменную"] .block-input');
    let variables = [];

    if (declareInput && declareInput.value) {
        variables = declareInput.value.split(',').map(v => v.trim()).filter(v => v);
    }

    const selects = document.querySelectorAll('.block-select');

    selects.forEach(select => {
        const currentValue = select.value;
        select.innerHTML = '';

        if (variables.length === 0) {
            const option = document.createElement('option');
            option.value = '';
            option.textContent = '?';
            select.appendChild(option);
        } else {
            variables.forEach(v => {
                const option = document.createElement('option');
                option.value = v;
                option.textContent = v;
                select.appendChild(option);
            });
        }

        if (currentValue && variables.includes(currentValue)) {
            select.value = currentValue;
        }
    });
}