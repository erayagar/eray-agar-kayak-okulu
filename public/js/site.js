// Mobil menü
const dugme = document.querySelector(".menu-dugme");
if (dugme) dugme.addEventListener("click", () => {
    const acik = document.getElementById("menu").classList.toggle("acik");
    dugme.setAttribute("aria-expanded", acik);
});

// Galeri: ok düğmeleriyle sağa sola kaydırma
document.querySelectorAll(".slider").forEach(slider => {
    const serit = slider.querySelector(".slider-serit");
    slider.querySelectorAll("[data-yon]").forEach(b => b.addEventListener("click", () => {
        const adim = serit.querySelector("figure").offsetWidth + 18;
        serit.scrollBy({ left: adim * b.dataset.yon, behavior: "smooth" });
    }));

    // Resme tıklayınca büyüt
    serit.addEventListener("click", e => {
        if (e.target.tagName !== "IMG") return;
        const pencere = document.createElement("dialog");
        const buyuk = document.createElement("img");
        buyuk.src = e.target.src;
        buyuk.alt = e.target.alt;
        pencere.append(buyuk);
        document.body.append(pencere);
        pencere.addEventListener("click", () => pencere.close());
        pencere.addEventListener("close", () => pencere.remove());
        pencere.showModal();
    });
});
