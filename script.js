document.getElementById('subscribe-form').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Dhanyavaad! Apki subscription confirm ho gayi. Hum aapke inbox me nayi resources bhejte rahenge.');
    this.reset();
});