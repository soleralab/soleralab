const contactForm = document.getElementById("contact-form");
const whatsappLink = document.getElementById("whatsapp-link");
const successMessage = document.getElementById("form-success");
const revealItems = document.querySelectorAll(".reveal");

window.requestAnimationFrame(() => {
  document.body.classList.add("is-ready");
});

if ("IntersectionObserver" in window && revealItems.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    {
      threshold: 0.18,
      rootMargin: "0px 0px -40px 0px",
    }
  );

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

if (contactForm && whatsappLink) {
  const buildWhatsappMessage = () => {
    const formData = new FormData(contactForm);
    const message = [
      "Hello Solera, I would like to make an enquiry.",
      "",
      `Name: ${formData.get("name") || ""}`,
      `Email: ${formData.get("email") || ""}`,
      `Date: ${formData.get("date") || ""}`,
      `Guests: ${formData.get("guests") || ""}`,
      `Dietary requirements: ${formData.get("dietary_requirements") || ""}`,
      `Occasion / notes: ${formData.get("message") || ""}`,
    ].join("\n");

    whatsappLink.href = `https://wa.me/61491083291?text=${encodeURIComponent(message)}`;
  };

  contactForm.addEventListener("input", buildWhatsappMessage);
  contactForm.addEventListener("change", buildWhatsappMessage);
  buildWhatsappMessage();
}

if (successMessage) {
  const currentUrl = new URL(window.location.href);
  if (currentUrl.searchParams.get("sent") === "true") {
    successMessage.hidden = false;
  }
}
