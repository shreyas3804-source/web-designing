// Filter products by category
if (window.location.pathname.includes("products.html")) {
  const urlParams = new URLSearchParams(window.location.search);
  const category = urlParams.get("category");

  if (category) {
    document.querySelectorAll(".product-card").forEach(card => {
      if (card.dataset.category !== category) {
        card.style.display = "none";
      }
    });
  }
}
