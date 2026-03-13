let workspace = null;
let outputContent = null;
let errorsContent = null;
let draggedBlock = null; 

document.addEventListener('DOMContentLoaded', function () {
    workspace = document.querySelector('main');
    outputContent = document.getElementById('output-content');
    errorsContent = document.getElementById('errors-content');

    const paletteBlocks = document.querySelectorAll('.palette-block');
    const runBtn = document.querySelector('.run-btn');
    const stopBtn = document.querySelector('.stop-btn');
    const tabBtns = document.querySelectorAll('.tab-btn');

    setupTabs(tabBtns);

    setupDragAndDrop(workspace, paletteBlocks);

    runBtn.addEventListener('click', runProgram);
    stopBtn.addEventListener('click', stopProgram);
});