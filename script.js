document.addEventListener("DOMContentLoaded", () => {
  // Select only the inner card-body elements
  const cards = document.querySelectorAll(".card .card-body");
  const totalEl = document.querySelector(".total");

  function updateTotal() {
    let total = 0;
    document.querySelectorAll(".card .card-body").forEach((card) => {
      const price = parseFloat(card.querySelector(".unit-price").textContent);
      const quantity = parseInt(card.querySelector(".quantity").textContent);
      total += price * quantity;
    });
    totalEl.textContent = total + " $";
  }

  cards.forEach((card) => {
    const plus = card.querySelector(".fa-plus-circle");
    const minus = card.querySelector(".fa-minus-circle");
    const quantityEl = card.querySelector(".quantity");
    const deleteBtn = card.querySelector(".fa-trash-alt");
    const heart = card.querySelector(".fa-heart");

    plus.addEventListener("click", () => {
      quantityEl.textContent = parseInt(quantityEl.textContent) + 1;
      updateTotal();
    });

    minus.addEventListener("click", () => {
      let qty = parseInt(quantityEl.textContent);
      if (qty > 0) {
        quantityEl.textContent = qty - 1;
        updateTotal();
      }
    });

    deleteBtn.addEventListener("click", () => {
      card.parentElement.remove(); // remove the outer card-body wrapper
      updateTotal();
    });

    heart.addEventListener("click", () => {
      heart.classList.toggle("liked");
    });
  });

  updateTotal();
});
