// Minecraft но только лучше
function createBlock(text) {
    const block = document.createElement('div');
    block.className = 'workspace-block';
    block.setAttribute('draggable', 'true');
    block.dataset.type = text;

    if (text === 'Объявить переменную') {
        block.classList.add('full-width');
        block.innerHTML = `
            <span class="block-text"> Объявить:</span>
            <input type="text" class="block-input" placeholder="x, y, z, ...">
            <button class="delete-btn">×</button>
        `;
        const input = block.querySelector('.block-input');
        input.addEventListener('input', updateVariableSelects);
        workspace.appendChild(block);
        updateVariableSelects();
    }
    else if (text === 'Задать переменную') {
        block.classList.add('inline-block');
        block.innerHTML = `
            <span class="block-text"></span>
            <select class="block-select"><option value="">?</option></select>
            <span class="block-text">=</span>
            <input type="text" class="block-value" value="0" placeholder="число">
            <button class="delete-btn">×</button>
        `;
        workspace.appendChild(block);
        updateVariableSelects();
    }
    else if (text === 'Вычислить выражение') {
        block.classList.add('full-width');
        block.innerHTML = `
            <span class="block-text"> Выражение:</span>
            <input type="text" class="block-expression" placeholder="например: a + b * (c + f) / 2">
            <button class="delete-btn">×</button>
        `;
        workspace.appendChild(block);
    }
    else if (text === 'IF') {
        block.classList.add('full-width', 'if-block');
        block.innerHTML = `
            <span class="block-text"> IF</span>
            <input type="text" class="if-condition" placeholder="условие (например: a > b)">
            <button class="delete-btn">×</button>
        `;
        workspace.appendChild(block);
    }
    else if (text === 'ELSE') {
        block.classList.add('full-width', 'else-block');
        block.innerHTML = `
            <span class="block-text"> ELSE</span>
            <button class="delete-btn">×</button>
        `;
        workspace.appendChild(block);
    }
    else {
        block.classList.add('full-width');
        block.innerHTML = `
            <span class="block-text">${text}</span>
            <button class="delete-btn">×</button>
        `;
        workspace.appendChild(block);
    }

    block.querySelector('.delete-btn').addEventListener('click', (e) => {
        e.stopPropagation();
        block.remove();
        updateVariableSelects();
    });

    setupBlockDragAndDrop(block);
}