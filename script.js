document.getElementById("contactForm").addEventListener("submit", function (event) {
  event.preventDefault();

  const nom = document.getElementById("nom").value;
  const sujet = document.getElementById("sujet").value;
  const confirmation = document.getElementById("confirmation");

  confirmation.textContent = "Merci " + nom + " ! Votre demande concernant « " + sujet + " » a bien été enregistrée par ESSAMAS.";
  this.reset();
});