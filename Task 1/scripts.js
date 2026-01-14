
function buyNow(event) {
  event.stopPropagation();
  alert("Success: Thank you for your purchase!");
}


function selectCard(element) {

  const cards = document.querySelectorAll(".card");
  cards.forEach((card) => card.classList.remove("selected"));

  element.classList.add("selected");
}
