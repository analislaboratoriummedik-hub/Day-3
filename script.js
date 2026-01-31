// 1. FUNGSI UNTUK MOBILE MENU [HAMBURGER]
const hamburgerbtn = document.getElementById('hamburger-btn');
const mobilemenu = document.getElementById('mobile-menu');

hamburgerbtn.addEventListener('click', () => {
    mobilemenu.classList.toggle('hidden'); // toggle class 'hidden' untuk buka/tutup menu
});

// Fungsi tambahan: tutup menu ketika link diklik (dipanggil di HTML onclick)
function toggleMenu() {
    mobilemenu.classList.add('hidden');
}

// 2. FUNGSI BUAT KONTAK FORM
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit',function(e) {

    //MENCEGAH HALAMAN RELOAD SAAT TOBOL DI KLIK
    e.preventDefault();

    //ambil nilai dari input
    const nama = document.getElementById('nameInput').value;

    //tampilan alert sederhana 
    alert(`Terima Kasih, ${nama}! pesan anda telah terkirim (simulasi).`);

    //reset form manjadi kosong
    contactForm.reset()
});


// 3. EFEK NAVBAR SCROLL (opsional)
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('shadow-lg'); // tambah bayangan saat scroll
    } else {
        navbar.classList.remove('shadow-lg');
    }
});
