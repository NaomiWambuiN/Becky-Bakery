document.querySelectorAll('.read-more-btn').forEach(button => {
    button.addEventListener('click', function() {
        const parent = this.parentElement;
        const fullText = parent.querySelector('.full-text');
        
        if (fullText.classList.contains('d-none')) {
            fullText.classList.remove('d-none');
            this.textContent = 'Read Less';
        } else {
            fullText.classList.add('d-none');
            this.textContent = 'Read More';
        }
    });
});