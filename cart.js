let cart = getCart();

let allProducts = [];

const cartItems = document.getElementById("cart-items");
const totalPrice = document.getElementById("total-price");

async function initCart() {
  try {
    allProducts = await getProducts();

    renderCart();
  } catch (error) {
    cartItems.innerHTML =
      "<h2>Failed to load cart products</h2>";

    totalPrice.textContent = "Total: $0";

    console.error(error);
  }
}

function renderCart() {
  if (!cart.length) {
    cartItems.innerHTML = `
      <h2>Your cart is empty</h2>
      <a href="./index.html">
        Go Shopping
      </a>
    `;

    totalPrice.textContent = "Total: $0";

    return;
  }

  const cartProducts = cart
    .map((item) => {
      const product = allProducts.find(
        (p) => p.id === item.id
      );

      if (!product) return null;

      return {
        ...product,
        quantity: item.quantity,
      };
    })
    .filter(Boolean);

  cartItems.innerHTML = cartProducts
    .map(
      (product) => `
      
      <div class="cart-item">

        <img
          src="${product.image}"
          alt="${product.title}"
        >

        <div class="cart-info">

          <h3>${product.title}</h3>

          <p class="cart-price">
            $${product.price}
          </p>

        </div>

        <div class="quantity">

          <button
            onclick="decrease(${product.id})"
          >
            -
          </button>

          <span>
            ${product.quantity}
          </span>

          <button
            onclick="increase(${product.id})"
          >
            +
          </button>

        </div>

        <button
          class="remove-btn"
          onclick="removeItem(${product.id})"
        >
          Delete
        </button>

      </div>
      
    `
    )
    .join("");

  calculateTotal(cartProducts);
}

function calculateTotal(cartProducts) {
  const total = cartProducts.reduce(
    (sum, item) => {
      return (
        sum +
        Number(item.price) *
          item.quantity
      );
    },
    0
  );

  totalPrice.textContent =
    `Total: $${total.toFixed(2)}`;
}

function increase(id) {
  const item = cart.find(
    (item) => item.id === id
  );

  if (!item) return;

  item.quantity++;

  saveCart(cart);

  renderCart();
}

function decrease(id) {
  const item = cart.find(
    (item) => item.id === id
  );

  if (!item) return;

  if (item.quantity > 1) {
    item.quantity--;
  } else {
    removeItem(id);
    return;
  }

  saveCart(cart);

  renderCart();
}

function removeItem(id) {
  cart = cart.filter(
    (item) => item.id !== id
  );

  saveCart(cart);

  renderCart();
}

initCart();