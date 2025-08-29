// Toggle pricing
const toggleBtn = document.getElementById("toggleCurrency");
const priceText = document.getElementById("priceText");
let nri = false;

toggleBtn.addEventListener("click", () => {
  nri = !nri;
  priceText.textContent = nri
    ? "Satyanarayan Pooja: $80 – $120"
    : "Satyanarayan Pooja: ₹4,500 – ₹7,000";
  toggleBtn.textContent = nri ? "Switch to India Pricing" : "Switch to NRI Pricing";
});

// Contact form demo
document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  document.getElementById("formMsg").textContent =
    "✅ Thank you! We’ll get back to you soon. (Demo only)";
});
