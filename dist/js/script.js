// Navbar fixed
window.onscroll = function () {
  const header = document.querySelector("header");
  const fixedNav = header.offsetTop;

  if (window.pageYOffset > fixedNav) {
    header.classList.add("navbar-fixed");
  } else {
    header.classList.remove("navbar-fixed");
  }
};

// Hamburger
const hamburger = document.querySelector("#hamburger");
const navMenu = document.querySelector("#nav-menu");

hamburger.addEventListener("click", function () {
  hamburger.classList.toggle("hamburger-active");
  navMenu.classList.toggle("hidden");
});

// Inisialisasi EmailJS dengan Public Key kamu
(function () {
  emailjs.init("F-ho6uzrmFfWAP6vx"); // ganti dengan public key kamu
})();

// Event listener untuk form
document
  .getElementById("contact-form")
  .addEventListener("submit", function (event) {
    event.preventDefault();

    // Kirim data form ke EmailJS
    emailjs.sendForm("service_pnekftk", "template_k6esze9", this).then(
      function () {
        alert("Pesan berhasil dikirim!");
      },
      function (error) {
        alert("Gagal mengirim pesan. Silakan coba lagi.");
        console.error("Error:", error);
      }
    );
  });
