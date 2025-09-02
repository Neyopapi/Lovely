
function filterByMinPrice() {
  let inputPrice = prompt("Enter the minimum price in numbers only (e.g., 2000000):");
  let price = Number(inputPrice);

  if (isNaN(price)) {
    alert("Invalid price! Please enter a number only.");
    return; // stop
  }

  let products = document.querySelectorAll(".mainfirst");

  products.forEach(function(product) {
    let productPrice = Number(product.getAttribute("data-price"));

    if (productPrice < price) {
      product.style.display = "none";
    } else {
      product.style.display = "block";
    }
  });
}