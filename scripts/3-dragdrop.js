function setupDragAndDrop(workspaceEl, paletteBlocks) {
    workspaceEl.addEventListener('dragover', (e) => e.preventDefault());

    workspaceEl.addEventListener('drop', function (event) {
        event.preventDefault();
        const blockText = event.dataTransfer.getData('text/plain');
        if (blockText && blockText !== 'move') {
            createBlock(blockText);
        }
    });

    paletteBlocks.forEach(block => {
        block.addEventListener('dragstart', (e) => {
            e.dataTransfer.setData('text/plain', block.textContent.trim());
        });
    });
}

function setupBlockDragAndDrop(block) {
    block.addEventListener('dragstart', (e) => {
        draggedBlock = block;
        e.dataTransfer.setData('text/plain', 'move');
    });

    block.addEventListener('dragover', (e) => e.preventDefault());

    block.addEventListener('drop', (e) => {
        e.preventDefault();
        if (draggedBlock && draggedBlock !== block) {
            const parent = workspace;
            const blocks = [...parent.children];
            const draggedIndex = blocks.indexOf(draggedBlock);
            const droppedIndex = blocks.indexOf(block);

            if (draggedIndex < droppedIndex) {
                parent.insertBefore(draggedBlock, block.nextSibling);
            } else {
                parent.insertBefore(draggedBlock, block);
            }
        }
        draggedBlock = null;
    });
}