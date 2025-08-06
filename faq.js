document.querySelectorAll('.faq-pytanie').forEach(item => {
    item.addEventListener('click', () => {
        item.classList.toggle('active');
        const answer = item.nextElementSibling;
        if (item.classList.contains('active')) {
            answer.style.maxHeight = `${answer.scrollHeight}px`;
        } else {
            answer.style.maxHeight = '0';
        }
    });
});