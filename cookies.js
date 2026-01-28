document.addEventListener("DOMContentLoaded", function () {
    const banner = document.getElementById("cookie-banner");
    const acceptBtn = document.getElementById("accept-cookies");
    const rejectBtn = document.getElementById("reject-cookies");

    // Se l'utente ha già fatto una scelta, non mostrare il banner
    if (localStorage.getItem("cookieChoice")) {
        return;
    }

    // Mostra il banner
    banner.style.display = "block";

    // Click su "Accetto"
    acceptBtn.addEventListener("click", function () {
        localStorage.setItem("cookieChoice", "accepted");
        banner.style.display = "none";

        console.log("Cookie accettati");
    });

    // Click su "Rifiuto"
    rejectBtn.addEventListener("click", function () {
        localStorage.setItem("cookieChoice", "rejected");
        banner.style.display = "none";

        console.log("Cookie rifiutati");
    });
});