console.log('js is connected');

const button = document.getElementById('changeTextBtn');

button.addEventListener('click', () => {
    document.getElementById('message').innerText =
    'javaScript is working like magic!';

    button.classList.toggle('active');
});
