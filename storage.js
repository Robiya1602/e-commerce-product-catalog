function getLikes() {
  return JSON.parse(localStorage.getItem("likes")) || [];
}

function saveLikes(likes) {
  localStorage.setItem(
    "likes",
    JSON.stringify(likes)
  );
}

function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}

function saveCart(cart) {
  localStorage.setItem(
    "cart",
    JSON.stringify(cart)
  );
}