// Form gönderimi için basit JavaScript
document.getElementById('contact-form').addEventListener('submit', function(event) {
    event.preventDefault(); // Sayfanın yeniden yüklenmesini engelle

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    if (name && email && message) {
        alert('Mesajınız gönderildi! Teşekkürler, ' + name + '.');
        // Burada gerçek bir gönderim için AJAX kullanabilirsiniz
        document.getElementById('contact-form').reset();
    } else {
        alert('Lütfen tüm alanları doldurun.');
    }
});

// Smooth scroll için navigasyon linkleri
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        target.scrollIntoView({
            behavior: 'smooth'
        });
    });
});