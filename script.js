// IMPORTANT: Replace this with your business WhatsApp number, including country code.
// Example for India: 919876543210 (no +, spaces or dashes)
const WHATSAPP_NUMBER = "919780531418";

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    nav.classList.toggle("open");
    menuButton.textContent = nav.classList.contains("open") ? "×" : "☰";
  });
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".section-pad, .place-row, .package-card, .values > div, .mini-card, .mini-cta").forEach(el => {
  el.classList.add("reveal");
  observer.observe(el);
});

function sendWhatsApp(message) {
  if (WHATSAPP_NUMBER.includes("X")) {
    alert("WhatsApp number is not configured yet. Please contact the business directly.");
    return;
  }
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank");
}

const bookingForm = document.getElementById("bookingForm");
if (bookingForm) {
  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(bookingForm);
    const message = `Hello Friends Tour & Travel! I want to enquire about a trip.%0A` +
      `Name: ${data.get("name")}%0APhone: ${data.get("phone")}%0A` +
      `Destination: ${data.get("destination")}%0ATravellers: ${data.get("travellers")}%0A` +
      `Travel date: ${data.get("date") || "Not decided"}%0ADuration: ${data.get("duration")}%0A` +
      `Details: ${data.get("details") || "None"}`;
    sendWhatsApp(message.replaceAll("%0A", "\n"));
  });
}
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(contactForm);
    const message = `Hello Friends Tour & Travel!%0AName: ${data.get("name")}%0APhone: ${data.get("phone")}%0AEmail: ${data.get("email") || "Not provided"}%0AMessage: ${data.get("message")}`;
    sendWhatsApp(message.replaceAll("%0A", "\n"));
  });
}
