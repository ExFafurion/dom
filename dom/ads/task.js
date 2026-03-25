const rotators = document.querySelectorAll('.rotator');

rotators.forEach(rotator => {
    const cases = Array.from(rotator.querySelectorAll('.rotator__case'));
    if (cases.length === 0) return;

    let currentIndex = cases.findIndex(c => c.classList.contains('rotator__case_active'));
    if (currentIndex === -1) currentIndex = 0;

    function rotate() {
        cases[currentIndex].classList.remove('rotator__case_active');

        currentIndex = (currentIndex + 1) % cases.length;
        const nextCase = cases[currentIndex];

        nextCase.classList.add('rotator__case_active');

        if (nextCase.dataset.color) {
            nextCase.style.color = nextCase.dataset.color;
        } else {
            nextCase.style.color = '';
        }

        let speed = 1000;
        if (nextCase.dataset.speed) {
            speed = parseInt(nextCase.dataset.speed, 10);
        }

        clearInterval(intervalId);
        intervalId = setInterval(rotate, speed);
    }

    let speed = 1000;
    const activeCase = cases[currentIndex];
    if (activeCase.dataset.speed) {
        speed = parseInt(activeCase.dataset.speed, 10);
    }
    let intervalId = setInterval(rotate, speed);

    if (activeCase.dataset.color) {
        activeCase.style.color = activeCase.dataset.color;
    }
});