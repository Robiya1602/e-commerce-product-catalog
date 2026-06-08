const productsContainer =
  document.getElementById("products");

const loading =
  document.getElementById("loading");

const errorDiv =
  document.getElementById("error");

let products = [];

let likes = getLikes();

let cart = getCart();

async function loadProducts() {
  try {
    loading.style.display = "block";

    products = await getProducts();

    loading.style.display = "none";

    renderProducts();

    updateCartCount();
  } catch (error) {
    loading.style.display = "none";

    errorDiv.textContent =
      "Failed to load products";
  }
}

function renderProducts() {
  productsContainer.innerHTML = products
    .map(
      (product) => `
    
    <div class="card">

      <img
        src="${product.image}"
        alt="${product.title}"
      >

      <div class="card-content">

        <h3>
          ${product.title}
        </h3>

        <p class="price">
          $${product.price}
        </p>

        <p class="rating">
          ⭐ ${product.rate}
        </p>

       <p style="color:red;font-size:18px;">
         🌍 ${product.origin}
       </p>

        <div class="actions">

          <button
            class="like-btn"
            onclick="toggleLike(${product.id})"
          >
            ${
              likes.includes(product.id)
                ? "❤️"
                : "🤍"
            }
          </button>

          <button
            class="cart-btn"
            onclick="addToCart(${product.id})"
          >
            Add To Cart
          </button>

        </div>

      </div>

    </div>
    
  `
    )
    .join("");
}

function toggleLike(id) {
  if (likes.includes(id)) {
    likes = likes.filter(
      (item) => item !== id
    );
  } else {
    likes.push(id);
  }

  saveLikes(likes);

  renderProducts();
}

function addToCart(id) {
  const item = cart.find(
    (item) => item.id === id
  );

  if (item) {
    item.quantity += 1;
  } else {
    cart.push({
      id,
      quantity: 1,
    });
  }

  saveCart(cart);

  updateCartCount();
}

function updateCartCount() {
  const count = cart.reduce(
    (sum, item) =>
      sum + item.quantity,
    0
  );

  document.getElementById(
    "cart-count"
  ).textContent = count;
}

loadProducts();
