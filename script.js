
const menu = document.getElementById("menuToggle");
const nav = document.getElementById("navLinks");
const theme = document.getElementById("themeToggle");

// Menu navigasi HP
menu.addEventListener("click", function() {
    nav.classList.toggle("show");
});

// Tutup menu setelah memilih
document.querySelectorAll("#navLinks a").forEach(link => {
    link.addEventListener("click", function() {
        nav.classList.remove("show");
    });
});

// Tema gelap dan terang
theme.addEventListener("click", function() {
    document.body.classList.toggle("dark");

    theme.textContent =
        document.body.classList.contains("dark")
        ? "☀" : "☾";
});

// Tahun otomatis
document.getElementById("year").textContent =
    new Date().getFullYear();
