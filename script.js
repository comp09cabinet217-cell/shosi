document.addEventListener('DOMContentLoaded', function() {
    // Знаходимо всі кнопки купити на сторінці магазину
    const buyButtons = document.querySelectorAll('.buy-btn');

    buyButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault(); // Запобігаємо стандартній поведінці посилання

            // Отримуємо назву товару з карти
            const productCard = this.closest('.product-card');
            const productName = productCard.querySelector('h3').innerText;

            // Зберігаємо товар у тимчасову пам'ять браузера (необов'язково, але корисно для кошика)
            localStorage.setItem('selectedProduct', productName);

            // Перенаправляємо на сторінку 4 (Кошик/Оформлення)
            window.location.href = 'checkout.html';
        });
    });
});