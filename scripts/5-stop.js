function setupTabs(tabBtns) {
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function () {
            tabBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');

            document.querySelectorAll('.footer-content').forEach(content => {
                content.style.display = 'none';
            });

            const tab = this.dataset.tab;
            if (tab === 'output') {
                outputContent.style.display = 'block';
            } else {
                errorsContent.style.display = 'block';
            }
        });
    });
}

function stopProgram() {
    outputContent.textContent = '';
    errorsContent.textContent = '';
}