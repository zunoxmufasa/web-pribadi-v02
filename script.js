// ================================
// DOM SELECTION
// ================================

const menuToggle = document.getElementById("menuToggle");

const navMenu = document.getElementById("navMenu");

const navLinks = document.querySelectorAll(".nav-link");

const counters = document.querySelectorAll(".counter");

const contactForm = document.getElementById("contactForm");

const downloadCV = document.getElementById("downloadCV");

const year = document.getElementById("year");


// ================================
// MOBILE MENU
// ================================

menuToggle.addEventListener("click", function () {

    navMenu.classList.toggle("show");

    menuToggle.classList.toggle("active");

});

// ================================
// CLOSE MENU
// KETIKA NAVIGASI DIKLIK
// ================================

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navMenu.classList.remove("show");

    });

});


// ================================
// ACTIVE NAVIGATION
// ================================

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        // Hapus active dari semua link
        navLinks.forEach(function (item) {

            item.classList.remove("active");

        });

        // Tambahkan active ke link yang diklik
        this.classList.add("active");

    });

});


// ================================
// COUNTER ANIMATION
// ================================

counters.forEach(function (counter) {

    const target = Number(counter.dataset.target);

    let currentNumber = 0;

    const increment = Math.ceil(target / 50);


    function updateCounter() {

        currentNumber += increment;


        if (currentNumber >= target) {

            counter.textContent = target;

        } else {

            counter.textContent = currentNumber;

            setTimeout(updateCounter, 30);

        }

    }


    updateCounter();

});


// ================================
// CONTACT FORM
// ================================

contactForm.addEventListener("submit", function (event) {

    // Mencegah halaman reload
    event.preventDefault();


    // Mengambil value dari input
    const name = document.getElementById("contactName").value;

    const email = document.getElementById("contactEmail").value;

    const message = document.getElementById("contactMessage").value;


    // Validasi sederhana
    if (
        name === "" ||
        email === "" ||
        message === ""
    ) {

        alert("Silakan isi semua form!");

        return;

    }


    alert(
        `Terima kasih ${name}!\n\nPesan kamu berhasil dikirim.`
    );


    // Reset form
    contactForm.reset();

});


// ================================
// DOWNLOAD CV
// ================================

downloadCV.addEventListener("click", function (event) {

    event.preventDefault();

    alert("CV sedang disiapkan...");

});


// ================================
// TAHUN FOOTER
// ================================

const currentYear = new Date().getFullYear();

year.textContent = currentYear;