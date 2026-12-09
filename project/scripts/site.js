const productFeatures = [
  {
    title: "Student information",
    description: "Organize student information for school management."
  },
  {
    title: "Grades",
    description: "Keep grade information connected to academic work."
  },
  {
    title: "Academic records",
    description: "Keep students' academic records organized."
  }
];

const CONTACT_API_URL =
  "https://school-manager-system-production.up.railway.app/api/edusoft/contact";

function renderFeatures(featuresToDisplay) {
  const featureList = document.querySelector("#feature-list");

  if (!featureList) {
    return;
  }

  if (featuresToDisplay.length === 0) {
    featureList.innerHTML =
      `<p class="empty-state">No product areas match your search.</p>`;
    return;
  }

  featureList.innerHTML = featuresToDisplay.map((feature) => `
    <article class="feature-card">
      <h3>${feature.title}</h3>
      <p>${feature.description}</p>
    </article>
  `).join("");
}

function filterFeatures() {
  const searchInput = document.querySelector("#feature-search");
  const searchTerm = searchInput.value.trim().toLowerCase();

  const matchingFeatures = productFeatures.filter((feature) =>
    `${feature.title} ${feature.description}`
      .toLowerCase()
      .includes(searchTerm)
  );

  renderFeatures(matchingFeatures);
}

function getRetryAfterMessage(retryAfter) {
  if (!retryAfter) {
    return "";
  }

  const seconds = Number(retryAfter);

  if (Number.isFinite(seconds) && seconds >= 0) {
    const roundedSeconds = Math.ceil(seconds);
    return roundedSeconds === 1
      ? ` Réessayez dans 1 seconde.`
      : ` Réessayez dans ${roundedSeconds} secondes.`;
  }

  const retryDate = Date.parse(retryAfter);
  const waitMilliseconds = retryDate - Date.now();

  if (Number.isFinite(retryDate) && waitMilliseconds > 0) {
    const minutes = Math.ceil(waitMilliseconds / 60000);
    return minutes === 1
      ? ` Réessayez dans environ 1 minute.`
      : ` Réessayez dans environ ${minutes} minutes.`;
  }

  return "";
}

const featureSearch = document.querySelector("#feature-search");

if (featureSearch) {
  renderFeatures(productFeatures);
  featureSearch.addEventListener("input", filterFeatures);
}

async function handleContactSubmit(event) {
  event.preventDefault();

  const form = event.currentTarget;
  const feedback = document.querySelector("#form-feedback");
  const submitButton = form.querySelector('button[type="submit"]');
  const name = form.elements.name.value.trim();

  if (form.dataset.submitting === "true") {
    return;
  }

  [
    [form.elements.name, "votre nom", 2, 100],
    [form.elements.school, "votre école ou organisation", 2, 150],
    [form.elements.message, "votre demande", 10, 5000],
    [form.elements.role, "votre rôle", 2, 100]
  ].forEach(([field, label, minLength, maxLength]) => {
    const value = field.value.trim();
    let message = "";

    if (value.length < minLength) {
      message = `Veuillez saisir ${label} (${minLength} caractères minimum).`;
    } else if (value.length > maxLength) {
      message = `Veuillez raccourcir ${label} (${maxLength} caractères maximum).`;
    }

    field.setCustomValidity(message);
  });

  const email = form.elements.email.value.trim();
  form.elements.email.setCustomValidity(
    email.length > 254
      ? `L’adresse e-mail ne doit pas dépasser 254 caractères.`
      : ""
  );

  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  form.dataset.submitting = "true";
  form.setAttribute("aria-busy", "true");
  submitButton.disabled = true;
  submitButton.textContent = "Sending…";
  feedback.setAttribute("role", "status");
  feedback.textContent = `Envoi de votre demande…`;

  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 15000);

  try {
    const response = await fetch(CONTACT_API_URL, {
      method: "POST",
      headers: {
        "Accept": "application/json",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        name,
        email,
        school: form.elements.school.value.trim(),
        role: form.elements.role.value,
        message: form.elements.message.value.trim()
      }),
      signal: controller.signal
    });

    if (!response.ok) {
      const errorMessages = {
        400: `Certaines informations sont invalides. Vérifiez les champs signalés puis réessayez.`,
        403: `L’envoi de cette demande est refusé. Vérifiez vos informations ou réessayez plus tard.`,
        405: `Le service de contact n’accepte pas cette requête. Réessayez plus tard.`,
        413: `Votre demande est trop volumineuse. Raccourcissez le message à 5000 caractères maximum.`,
        415: `Le service n’a pas reconnu le format de la demande. Réessayez; si le problème persiste, contactez EduSoft.`,
        429: `Trop de demandes ont été envoyées. Attendez avant de réessayer.${getRetryAfterMessage(response.headers.get("Retry-After"))}`,
        502: `Le service de contact est temporairement indisponible. Vos réponses sont conservées; réessayez plus tard.`,
        503: `Le service de contact est temporairement indisponible. Vos réponses sont conservées; réessayez plus tard.`
      }

      feedback.textContent = errorMessages[response.status] ||
        `La demande n’a pas pu être traitée (HTTP ${response.status}). Vos réponses sont conservées; réessayez plus tard.`;
      feedback.setAttribute("role", "alert");
      return;
    }

    let result;

    try {
      result = await response.json();
    } catch (error) {
      result = null;
    }

    if (!result || result.success !== true) {
      feedback.textContent =
        `Le service n’a pas confirmé l’envoi. Vos réponses sont conservées; veuillez réessayer plus tard.`;
      feedback.setAttribute("role", "alert");
      return;
    }

    feedback.textContent = typeof result.message === "string" && result.message.trim()
      ? result.message
      : `Votre demande a bien été envoyée.`;
    feedback.setAttribute("role", "status");
    form.reset();

    try {
      const previousCount =
        Number(localStorage.getItem("edusoftInquiryCount")) || 0;
      localStorage.setItem("edusoftInquiryCount", `${previousCount + 1}`);
    } catch (error) {
      console.error("Could not save the successful inquiry count locally.", error);
    }
  } catch (error) {
    if (error.name === "AbortError") {
      feedback.textContent =
        `La requête a expiré; l’envoi n’a pas pu être confirmé. Vos réponses sont conservées; vérifiez avant de réessayer pour éviter un doublon.`;
    } else {
      feedback.textContent =
        `Impossible de joindre le service de contact. L’envoi n’a pas pu être confirmé; vos réponses sont conservées. Vérifiez votre connexion avant de réessayer.`;
    }

    feedback.setAttribute("role", "alert");
  } finally {
    window.clearTimeout(timeoutId);
    form.removeAttribute("aria-busy");
    delete form.dataset.submitting;
    submitButton.disabled = false;
    submitButton.textContent = "Send inquiry";
  }
}

const contactForm = document.querySelector("#contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", handleContactSubmit);
  contactForm.addEventListener("input", (event) => {
    if (typeof event.target.setCustomValidity === "function") {
      event.target.setCustomValidity("");
    }
  });
}

function initializeBrandShimmer() {
  const header = document.querySelector(".site-header");

  if (!header || typeof IntersectionObserver === "undefined") {
    return;
  }

  let headerIsVisible = false;

  function updateShimmerState() {
    if (headerIsVisible && document.visibilityState === "visible") {
      header.classList.add("is-visible");
    } else {
      header.classList.remove("is-visible");
    }
  }

  const headerObserver = new IntersectionObserver((entries) => {
    headerIsVisible = entries.some((entry) => entry.isIntersecting);
    updateShimmerState();
  });

  headerObserver.observe(header);
  document.addEventListener("visibilitychange", updateShimmerState);
}

initializeBrandShimmer();
