// Получаем все элементы, которые нужно показывать при прокрутке
const revealBlocks = document.querySelectorAll('.reveal');

// Функция проверки видимости элемента
function isElementVisible(element) {
    const rect = element.getBoundingClientRect();
    const windowHeight = window.innerHeight || document.documentElement.clientHeight;
    const windowWidth = window.innerWidth || document.documentElement.clientWidth;

    // Проверяем, что элемент находится в пределах видимой области
    return rect.top < windowHeight && rect.bottom > 0 &&
           rect.left < windowWidth && rect.right > 0;
}

// Функция обновления состояния всех блоков
function updateVisibility() {
    revealBlocks.forEach(block => {
        if (isElementVisible(block)) {
            block.classList.add('reveal_active');
        } else {
            block.classList.remove('reveal_active');
        }
    });
}

// Добавляем обработчик события прокрутки
window.addEventListener('scroll', updateVisibility);

// Вызываем один раз при загрузке, чтобы показать элементы, которые уже видны
updateVisibility();