// --- Mobil menü ---
const menu = document.querySelector('#mobile-menu');
const menuLinks = document.querySelector('.navbar__menu');
const navLogo = document.querySelector('#navbar__logo');

const toggleMenu = () => {
  menu.classList.toggle('is-active');
  menuLinks.classList.toggle('active');
};

const hideMobileMenu = () => {
  if (window.innerWidth <= 960 && menu.classList.contains('is-active')) {
    menu.classList.remove('is-active');
    menuLinks.classList.remove('active');
  }
};

menu.addEventListener('click', toggleMenu);
menu.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    toggleMenu();
  }
});
menuLinks.addEventListener('click', hideMobileMenu);
navLogo.addEventListener('click', hideMobileMenu);

// --- Időpontfoglaló modál (főoldal) ---
function openBookingModal() {
  document.getElementById('bookingModal').style.display = 'block';
}

function closeModal(modalId) {
  document.getElementById(modalId).style.display = 'none';
}

// Kattintás a modálon kívülre: bármelyik modált bezárja
window.addEventListener('click', (event) => {
  if (event.target.classList.contains('modal')) {
    event.target.style.display = 'none';
  }
});

// --- Szolgáltatás modál (csak a service.html-en létezik) ---
const serviceModal = document.getElementById('serviceModal');

if (serviceModal) {
  const servicesData = [
    {
      title: 'Általános szervíz',
      text: 'Olajcsere, kopó alkatrészek cseréje, általános állapotfelmérés, hibakódolvasás, műszaki vizsga felkészítés.',
      images: ['img/image1.png', 'img/image2.png', 'img/image3.png'],
    },
    {
      title: 'Dióhéjas tisztítás',
      text: 'Az innovatív, dióhéjjal való tisztítástól a járművek motorjai fellélegezhetnek, legyen szó akár benzines, akár dízel motorról! Az eljárás során eltávolítjuk a szívócsatornákból a lerakódott kormot és az esetlegesen megragadt olajsarat. Bővebb információ a Facebook oldalunkon található.',
      images: ['img/image4.png', 'img/image5.png', 'img/image6.png'],
    },
    {
      title: 'Motor és váltó felújítás',
      text: 'Teljes körű motorfelújítás, hengerfejezés, csapágyazás, váltófelújítás.',
      images: ['img/image7.png', 'img/image8.png', 'img/image9.png'],
    },
    {
      title: 'Céges flotta javítás',
      text: 'Kisebb vállalkozásoknak (max. 10 autó) vállaljuk a szervizelését, opcionálisan kiszállással is.',
      images: ['img/image10.png', 'img/image11.png', 'img/image12.png'],
    },
  ];

  function openServiceModal(index) {
    const service = servicesData[index];
    document.getElementById('modalTitle').textContent = service.title;
    document.getElementById('modalText').textContent = service.text;
    service.images.forEach((src, i) => {
      document.getElementById('modalImage' + (i + 1)).src = src;
    });
    serviceModal.style.display = 'block';
  }

  document.querySelector('.closeBtn').addEventListener('click', () => {
    serviceModal.style.display = 'none';
  });

  document.querySelectorAll('.showModalBtn').forEach((button, index) => {
    button.addEventListener('click', () => openServiceModal(index));
  });
}
