const menuLinks = document.querySelectorAll('.menu a');

menuLinks.forEach(link => {
    link.addEventListener('click', function () {
        menuLinks.forEach(l => l.classList.remove('this'));
        this.classList.add('this');
    });
});

const year=document.getElementById('year')

var current_year= new Date().getFullYear();
year.textContent=current_year


 const messages = ["Merhaba!","hello!","Halo", "hamzan.com", "hamza nuriddinov"];
  const label = document.getElementById("main-label");

  let messageIndex = 0;
  let charIndex = 0;
  let typingSpeed = 100; // yazma hızı (ms)
  let deletingSpeed = 50; // silme hızı (ms)
  let pauseBetween = 1500; // mesajlar arasında bekleme süresi (ms)
  let isDeleting = false;

  function type() {
    const currentMessage = messages[messageIndex];
    
    if (!isDeleting) {
      // Yazma işlemi
      label.textContent = currentMessage.substring(0, charIndex + 1);
      charIndex++;

      if (charIndex === currentMessage.length) {
        // Tamamlandı, bekle ve sonra silmeye başla
        isDeleting = true;
        setTimeout(type, pauseBetween);
        return;
      }
      setTimeout(type, typingSpeed);
    } else {
      // Silme işlemi
      label.textContent = currentMessage.substring(0, charIndex - 1);
      charIndex--;

      if (charIndex === 0) {
        // Silme tamamlandı, diğer mesaja geç
        isDeleting = false;
        messageIndex = (messageIndex + 1) % messages.length;
        setTimeout(type, typingSpeed);
        return;
      }
      setTimeout(type, deletingSpeed);
    }
  }

  type(); // Başlat