const fontSizeControls = document.querySelectorAll('.font-size');
const book = document.getElementById('book');

function setFontSize(size) {
    book.classList.remove('book_fs-small', 'book_fs-big');
    
    if (size === 'small') {
        book.classList.add('book_fs-small');
    } else if (size === 'big') {
        book.classList.add('book_fs-big');
    }

}
fontSizeControls.forEach(control => {
    control.addEventListener('click', (event) => {
        event.preventDefault();
        
        fontSizeControls.forEach(btn => btn.classList.remove('font-size_active'));
        
        control.classList.add('font-size_active');
        
        const size = control.dataset.size;
        
        setFontSize(size);
    });
});