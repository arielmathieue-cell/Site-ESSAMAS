document.getElementById("contactForm").addEventListener("submit", async function (event) {
  event.preventDefault();

  const form = this;
  const nom = document.getElementById("nom").value;
  const confirmation = document.getElementById("confirmation");
  const formData = new FormData(form);

  confirmation.textContent = "Envoi en cours...";

  try {
    const response = await fetch(form.action, {
      method: "POST",
      body: formData,
    });

    if (response.ok) {
      confirmation.textContent = "Merci " + nom + " ! Votre demande a bien été envoyée.";
      form.reset();
    } else {
      confirmation.textContent = "Une erreur est survenue. Réessayez ou contactez-moi sur WhatsApp.";
    }
  } catch (error) {
    confirmation.textContent = "Erreur de connexion. Vérifiez votre accès internet.";
  }
});