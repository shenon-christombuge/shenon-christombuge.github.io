// Il form
const form = document.getElementById("contactForm");

// Quando l'utente clicca su "Invia messaggio"
form.addEventListener("submit", function (event) {
    event.preventDefault(); // blocca l'invio normale del form

    // Valori dai campi
    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const messaggio = document.getElementById("messaggio").value.trim();

    // Controllo semplice: campi vuoti
    if (nome === "" || email === "" || messaggio === "") {
        alert("Per favore compila tutti i campi prima di inviare.");
        return;
    }

    // Email di destinazione
    const destinatario = "info@englishhub.it";

    // Oggetto email
    const oggetto = "Richiesta informazioni da English Hub";

    // Corpo email
    const corpo =
        "Nome: " + nome + "%0D%0A" +
        "Email: " + email + "%0D%0A%0D%0A" +
        "Messaggio:%0D%0A" + messaggio;

    // Il link mailto
    const mailtoLink =
        "mailto:" + destinatario +
        "?subject=" + encodeURIComponent(oggetto) +
        "&body=" + corpo;

    // Il client email dell’utente
    window.location.href = mailtoLink;

    // Reset del form
    form.reset();
});
