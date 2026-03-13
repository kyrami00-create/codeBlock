function runProgram() {
    const variables = {};
    let outputText = '';
    let errorsText = '';

    const declareBlock = document.querySelector('[data-type="Объявить переменную"] .block-input');
    if (declareBlock && declareBlock.value) {
        const varNames = declareBlock.value.split(',').map(v => v.trim()).filter(v => v);
        varNames.forEach(name => variables[name] = 0);
    }

    const assignBlocks = document.querySelectorAll('[data-type="Задать переменную"]');
    assignBlocks.forEach(block => {
        const select = block.querySelector('.block-select');
        const valueInput = block.querySelector('.block-value');
        if (select && select.value && valueInput) {
            variables[select.value] = parseFloat(valueInput.value) || 0;
        }
    });

    const blocks = document.querySelectorAll('.workspace-block');
    let i = 0;
    let conditionResult = null;
    let waitingForElse = false;

    while (i < blocks.length) {
        const block = blocks[i];
        const type = block.dataset.type;

        if (type === 'IF') {
            const condition = block.querySelector('.if-condition').value;
            conditionResult = evaluateCondition(condition, variables);
            waitingForElse = !conditionResult;
            i++;
        }
        else if (type === 'ELSE') {
            if (waitingForElse) {
                waitingForElse = false; 
            } else {
             
                while (i < blocks.length && blocks[i].dataset.type !== 'IF') {
                    i++;
                }
                continue;
            }
            i++;
        }
        else if (type === 'Вычислить выражение' && !waitingForElse) {
            const expr = block.querySelector('.block-expression').value;
            const result = evaluateExpression(expr, variables);
            outputText += `${expr} = ${result}\n`;
            i++;
        }
        else {
            i++;
        }
    }

    if (waitingForElse) errorsText += 'Условие не выполнено (нет ELSE)\n';

    outputContent.textContent = outputText || 'Нет выражений';
    errorsContent.textContent = errorsText || 'Ошибок нет';
}