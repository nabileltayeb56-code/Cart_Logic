// Selectors
const productRow = document.querySelector("#productsContainer");
const cartBadge = document.querySelector("#cartBadge");

// Vars
const cart = JSON.parse(localStorage.getItem("cart")) || [];

const products = [
  {
    name: "Tshirt-One",
    img: "./images/photo-1680948127771-72b62a77df88.avif",
    price: "$150",
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing Autem dolore.",
    category: "clothes",
  },
  {
    name: "Tshirt-two",
    img: "./images/premium_photo-1673356302169-574db56b52cd.avif",
    price: "$250",
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing Autem dolore.",
    category: "clothes",
  },
  {
    name: "Sneaker-one",
    img: "./images/photo-1542291026-7eec264c27ff.jpg",
    price: "$200",
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing Autem dolore.",
    category: "Sneakers",
  },
  {
    name: "Sneaker-two",
    img: "./images/sneakers.avif",
    price: "$300",
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing Autem dolore.",
    category: "Sneakers",
  },
  {
    name: "Book-one",
    img: "./images/premium_photo-1669652639356-f5cb1a086976.avif",
    price: "$100",
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing Autem dolore.",
    category: "books",
  },
  {
    name: "Book-two",
    img: "./images/photo-1541963463532-d68292c34b19.avif",
    price: "$150",
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing Autem dolore.",
    category: "books",
  },
  {
    name: "Scooter",
    img: "./images/scooter.avif",
    price: "$500",
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing Autem dolore.",
    category: "Bikes",
  },
  {
    name: "Race-Bike",
    img: "./images/photo-1568772585407-9361f9bf3a87.avif",
    price: "$2000",
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing Autem dolore.",
    category: "Bikes",
  },
  {
    name: "Labtob",
    img: "./images/premium_photo-1681302547899-9339f12aca53.avif",
    price: "$1500",
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing Autem dolore.",
    category: "tech",
  },
  {
    name: "Computer",
    img: "./images/premium_photo-1687892170417-f9a11a402ef7.avif",
    price: "$600",
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing Autem dolore.",
    category: "tech",
  },
];

// functions
function displayProducts(Arr = products) {
  productRow.innerHTML = "";

  Arr.forEach((ele, index) => {
    productRow.innerHTML += `
    <div class="col-12 col-sm-6 col-md-4 col-lg-3 mb-4">
            <div
              class="card h-100 border-0 shadow-sm rounded-4 overflow-hidden product-card"
            >
              <img
                src="${ele.img}" 
                class="card-img-top object-fit-cover"
                alt="${ele.name}"
                style="height: 220px"
              />

              <div class="card-body d-flex flex-column p-3 text-center">
                <h5 class="card-title fw-bold text-dark mb-1">
                  ${ele.name}
                </h5>

                <p class="card-text text-success fw-bold fs-5 mb-3 mt-3">
                  ${ele.price}
                </p>
                
                <p class="text-muted small">
                  ${ele.desc}
                </p>

                <button
                  class="btn btn-primary w-100 py-2 rounded-3 mt-auto d-flex align-items-center justify-content-center gap-2 fw-semibold"
                  onclick="addToCart(${index})"
                >
                  <i class="bi bi-bag-plus"></i> Add to Cart
                </button>
              </div>
            </div>
          </div>
          `;
  });
}

displayProducts();

// Add To Cart
function addToCart(index) {
  const selectedProduct = products[index];
  const ishere = cart.some((item) => item.name === selectedProduct.name);

  if (ishere) {
    alert(`منتج ${selectedProduct.name} مضاف بالفعل في (Cart)!`);
    return;
  }

  cart.push(selectedProduct);
  alert(`تم إضافة ${selectedProduct.name} إلى (Cart) بنجاح!`);

  localStorage.setItem("cart", JSON.stringify(cart));

  updateCartBadge();
}
// دا العداد بتاع ال cart ..
function updateCartBadge() {
  if (cartBadge) {
    cartBadge.innerText = cart.length;
  }
}

updateCartBadge();
