document.addEventListener("DOMContentLoaded", function () {
  // Défilement fluide de secours pour les liens d'ancrage
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener("click", function (event) {
      const targetId = anchor.getAttribute("href");
      if (!targetId || targetId === "#") return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        event.preventDefault();
        targetElement.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  // Gestion du formulaire #contactForm
  const form = document.getElementById("contactForm");
  const confirmation = document.getElementById("confirmation");

  if (!form) return;

  form.addEventListener("submit", async function (event) {
    event.preventDefault();

    const nomInput = document.getElementById("nom");
    const emailInput = document.getElementById("email");
    const sujetInput = document.getElementById("sujet");
    const messageInput = document.getElementById("message");
    const submitBtn = form.querySelector('button[type="submit"]');

    const nom = nomInput ? nomInput.value.trim() : "";
    const email = emailInput ? emailInput.value.trim() : "";
    const sujet = sujetInput ? sujetInput.value : "";
    const message = messageInput ? messageInput.value.trim() : "";

    if (!nom || !email || !message) {
      if (confirmation) {
        confirmation.textContent = "Veuillez remplir tous les champs obligatoires.";
      }
      return;
    }

    if (confirmation) {
      confirmation.textContent = "Envoi en cours...";
    }
    if (submitBtn) {
      submitBtn.disabled = true;
    }

    const actionUrl = (form.getAttribute("action") || "").trim();
    const hasFormspreeEndpoint = actionUrl.includes("formspree.io");

    if (!hasFormspreeEndpoint) {
      if (confirmation) {
        confirmation.textContent =
          "Merci " +
          nom +
          " ! Votre demande (" +
          sujet +
          ") a bien été enregistrée. Ajoutez votre URL Formspree sur l'attribut action du formulaire pour l'envoi email.";
      }
      form.reset();
      if (submitBtn) {
        submitBtn.disabled = false;
      }
      return;
    }

    try {
      const formData = new FormData(form);
      if (!formData.has("nom")) formData.append("nom", nom);
      if (!formData.has("email")) formData.append("email", email);
      if (!formData.has("sujet")) formData.append("sujet", sujet);
      if (!formData.has("message")) formData.append("message", message);

      const response = await fetch(actionUrl, {
        method: form.method || "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        if (confirmation) {
          confirmation.textContent =
            "Merci " + nom + " ! Votre demande a bien été envoyée.";
        }
        form.reset();
      } else if (confirmation) {
        confirmation.textContent =
          "Une erreur est survenue lors de l'envoi. Veuillez réessayer.";
      }
    } catch (error) {
      if (confirmation) {
        confirmation.textContent =
          "Erreur de connexion. Vérifiez votre accès internet et réessayez.";
      }
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
      }
}
  })
});