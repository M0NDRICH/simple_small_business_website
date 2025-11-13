console.log("shop.js loaded");

// ==================== RANDOM MESSAGE SECTION ====================
const random_message = [
  "Start your morning right with our freshly baked bread.",
  "Complete your day with the warmth of our oven-fresh goodness.",
  "A bite of happiness — baked fresh just for you.",
  "Fuel your moments with the comfort of soft, golden bread.",
  "Because every day deserves the taste of something freshly baked."
];

let current_message_id = null;
let previous_message_id = null;
let isRunning = false;
let intervalId;

function generateRandomMessageId() {
  let message_id = previous_message_id;
  if (previous_message_id === null) {
    message_id = 0;
  } else if (previous_message_id < random_message.length) {
    message_id++;
  } else {
    message_id = (previous_message_id === random_message.length ? 0 : previous_message_id - 1);
  }
  return message_id;
}

function displayRandomMessage() {
  let counter = 0;
  if (!isRunning) {
    intervalId = setInterval(() => {
      current_message_id = previous_message_id === null ? generateRandomMessageId() : (counter === 2 ? generateRandomMessageId() : previous_message_id);
      counter === 2 && (counter = 0);

      const display_msg_area = document.querySelector(".display-txt-area");
      let msg = random_message[current_message_id === 5 ? 0 : current_message_id];
      previous_message_id = current_message_id === 5 ? null : current_message_id;

      if (display_msg_area.classList.contains("show-right")) {
        display_msg_area.classList.remove("show-right");
        display_msg_area.classList.add("hidden-right");
      } else if (display_msg_area.classList.contains("hidden-right")) {
        display_msg_area.classList.remove("hidden-right");
        display_msg_area.classList.add("show-right");
      }

      display_msg_area.innerText = msg;
      counter++;
      console.log("is running " + current_message_id);
    }, 3000);

    isRunning = true;
  } else {
    clearInterval(intervalId);
    isRunning = false;
  }
}

displayRandomMessage();

// ==================== PRODUCT DISPLAY SECTION ====================
let products_array = [];
const url = new URL(window.location.href);
const isSearchExistInParams = url.toString().includes("search");

fetch("./database/get-products.php")
  .then(response => response.json())
  .then(data => {
    products_array = data; // load tanan products
    console.log("Products JSON:", products_array);

    // Check kung naay ?search= parameter sa URL
    if (isSearchExistInParams) {
      const filteredProducts = searchResultArray();
      generateProducts(filteredProducts);
    } else {
      generateProducts(products_array);
    }
  })
  .catch(error => console.error("Error loading products:", error));

// ==================== FUNCTIONS ====================
function generateProducts(array) {
  const target_container = document.querySelector(".products-area");
  if (!target_container) {
    console.error("No .products-area container found!");
    return;
  }

  let html = "";
  array.forEach(product => {
    html += `
      <div class="product">
        <div class="img-container">
          <img src="${product.image_path}" alt="product-image">
        </div>
        <div class="product-description" data-price="${product.price}">
          <p>${product.name}</p>
          <span>₱${product.price}/per piece</span>
        </div>
      </div>
    `;
  });

  target_container.innerHTML = html;
  console.log("Rendered products:", array.length);

  const all_products = document.querySelectorAll(".product");
  all_products.forEach(product => {
    product.addEventListener("click", () => {
      const price = product.querySelector(".product-description");
      console.log(price.dataset.price);
    });
  });
}

function searchResultArray() {
  const searchProduct = url.searchParams.get("search").toLowerCase();
  const filtered = products_array.filter(product =>
    product.name.toLowerCase().includes(searchProduct)
  );
  console.log("Filtered search results:", filtered);
  return filtered;
}

// ==================== SEARCH BUTTON EVENTS ====================
document.querySelector(".js-search-btn")?.addEventListener("click", () => {
  const searchItem = document.querySelector(".js-search-input").value.trim();
  if (searchItem !== "" && searchItem !== "Search") {
    window.location.href = `shop.php?search=${encodeURIComponent(searchItem)}`;
  }
});

document.querySelector(".js-search-input")?.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    const searchItem = document.querySelector(".js-search-input").value.trim();
    if (searchItem !== "" && searchItem !== "Search") {
      window.location.href = `shop.php?search=${encodeURIComponent(searchItem)}`;
    }
  }
});
