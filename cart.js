// Selectors
const cart = JSON.parse(localStorage.getItem("cart")) || [];
const cartRow = document.querySelector("#cartContainer");
const cartBadge = document.querySelector("#cartBadge");

const displayCart = () => {
  cartRow.innerHTML = "";

  if (cart.length === 0) {
    cartRow.innerHTML = `<h3 class="text-center text-muted my-5">Your cart is currently empty.. 🛒</h3>`;
    if (cartBadge) cartBadge.innerText = "0";
    return;
  }

  cart.forEach((element, index) => {
    cartRow.innerHTML += `
    <div class="col-12 mb-3">
            <div
              class="card border-0 shadow-sm rounded-4 overflow-hidden bg-white product-card"
            >
              <div class="row g-0 align-items-center">
                <div class="col-4 col-md-3 col-lg-2">
                  <img
                    src="${element.img}"
                    class="img-fluid object-fit-cover w-100"
                    alt="${element.name}"
                    style="height: 140px"
                  />
                </div>
                <div class="col-8 col-md-9 col-lg-10">
                  <div
                    class="card-body d-flex flex-row flex-wrap align-items-center justify-content-between p-3 p-md-4"
                  >
                    <div
                      class="me-3 mb-2 mb-md-0 flex-grow-1"
                      style="max-width: 300px"
                    >
                      <h5
                        class="card-title fw-bold text-dark mb-1 text-truncate"
                      >
                        ${element.name}
                      </h5>
                      <p class="card-text text-muted small mb-0 text-truncate">
                        ${element.desc}
                      </p>
                    </div>

                    <div class="me-4 mb-2 mb-md-0">
                      <span class="fw-bold text-success fs-5">${element.price}</span>
                    </div>
                    <div class="text-end">
                      <button
                        class="btn btn-outline-danger border-0 rounded-3 p-2 btn-delete-cart"
                        onclick="deleteCart(${index})"
                        title="Remove from cart"
                      >
                        <i class="bi bi-trash3 fs-5"></i>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
    `;
  });
  updateCartBadge();
};

// Deleted cart
function deleteCart(index) {
  const selectedCart = cart[index];
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  alert(`تمت ازالة المنتج ${selectedCart.name} بنجاح.`);
  displayCart();
}

// دا العداد بتاع ال cart ..
function updateCartBadge() {
  if (cartBadge) {
    cartBadge.innerText = cart.length;
  }
}

displayCart();
