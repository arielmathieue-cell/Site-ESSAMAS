document.addEventListener("DOMContentLoaded", function () {
  var form = document.getElementById("contactForm");
  var confirmation = document.getElementById("confirmation");

  if (!form || !confirmation) {
    return;
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    var nomInput = document.getElementById("nom");
    var nom = nomInput ? nomInput.value.trim() : "";
    var formData = new FormData(form);

    confirmation.textContent = "Envoi en cours...";

    fetch(form.action, {
      method: "POST",
      body: formData,
      headers: {
        Accept: "application/json"
      }
    })
      .then(function (response) {
        if (response.ok) {
          confirmation.textContent = nom
            ? "Merci " + nom + " ! Votre demande a bien été envoyée."
            : "Merci ! Votre demande a bien été envoyée.";
          form.reset();
          return null;
        }

        return response.json().catch(function () {
          return null;
        });
      })
      .then(function (data) {
        if (data === null) {
          return;
        }

        if (data && Array.isArray(data.errors) && data.errors.length > 0) {
          confirmation.textContent = data.errors
            .map(function (err) {
              return err.message;
            })
            .join(" ");
        } else {
          confirmation.textContent =
            "Une erreur est survenue. Réessayez ou contactez-moi sur WhatsApp.";
        }
      })
      .catch(function () {
        confirmation.textContent =
          "Erreur de connexion. Vérifiez votre accès internet.";
      });
  });
});
