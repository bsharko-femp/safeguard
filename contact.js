// Сайт розроблено студентом Шарко Богдан Андрійович, група ФЕМП 3-13

document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    const formSuccess = document.getElementById('formSuccess');

    // FAQ акордеон
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        
        // Початково ховаємо відповіді
        answer.style.display = 'none';
        
        question.addEventListener('click', function() {
            const isOpen = answer.style.display === 'block';
            
            // Закрити всі інші
            faqItems.forEach(otherItem => {
                otherItem.querySelector('.faq-answer').style.display = 'none';
            });
            
            // Відкрити/закрити поточний
            answer.style.display = isOpen ? 'none' : 'block';
        });
    });

    // Обробка форми контактів
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Валідація
            const name = document.getElementById('contactName').value.trim();
            const email = document.getElementById('contactEmail').value.trim();
            const subject = document.getElementById('contactSubject').value;
            const message = document.getElementById('contactMessage').value.trim();

            if (!name) {
                alert('Будь ласка, введіть ваше ім\'я');
                return;
            }

            if (!email || !isValidEmail(email)) {
                alert('Будь ласка, введіть коректний email');
                return;
            }

            if (!subject) {
                alert('Будь ласка, оберіть тему звернення');
                return;
            }

            if (!message) {
                alert('Будь ласка, напишіть повідомлення');
                return;
            }

            // Імітація відправки (в реальному проекті тут буде AJAX запит)
            contactForm.style.display = 'none';
            formSuccess.style.display = 'block';

            // Скрол до повідомлення
            formSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

            // Очищення форми через 5 секунд
            setTimeout(() => {
                contactForm.reset();
                contactForm.style.display = 'flex';
                formSuccess.style.display = 'none';
            }, 5000);
        });
    }

    // Валідація email
    function isValidEmail(email) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    }

    // Форматування телефону
    const phoneInput = document.getElementById('contactPhone');
    if (phoneInput) {
        phoneInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length > 0 && !value.startsWith('380')) {
                value = '380' + value;
            }
            if (value.length > 12) {
                value = value.substring(0, 12);
            }
            if (value.length > 0) {
                e.target.value = '+' + value;
            }
        });
    }
});