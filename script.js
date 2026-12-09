
let cart = {};

let products = {
    milk: { name: "Milk", price: 35, stock: 10, originalStock: 10 },
    curd: { name: "Curd", price: 40, stock: 8, originalStock: 8 },
    butter: { name: "Butter", price: 55, stock: 5, originalStock: 5 },
    paneer: { name: "Paneer", price: 90, stock: 12, originalStock: 12 },
    cheese: { name: "Cheese", price: 120, stock: 10, originalStock: 10 },
    ghee: { name: "Ghee", price: 280, stock: 6, originalStock: 6 },
    lassi: { name: "Lassi", price: 30, stock: 15, originalStock: 15 },
    buttermilk: { name: "Buttermilk", price: 25, stock: 20, originalStock: 20 },
    yogurt: { name: "Yogurt", price: 100, stock: 8, originalStock: 8 },
    oil: { name: "Oil", price: 180, stock: 0, originalStock: 0 }
};

// LOAD SAVED STOCK FROM LOCAL STORAGE
let savedStock = JSON.parse(localStorage.getItem("dairyStock"));

if (savedStock) {
    for (let id in products) {
        if (savedStock[id] !== undefined) {
            products[id].stock = savedStock[id];
        }
    }
}

// SAVE STOCK TO LOCAL STORAGE
function saveStock() {
    let stockData = {};

    for (let id in products) {
        stockData[id] = products[id].stock;
    }

    localStorage.setItem("dairyStock", JSON.stringify(stockData));
}

// ADD PRODUCT TO CART
function addToCart(name, price, id) {
    let product = products[id];

    if (product.stock <= 0) {
        alert("Sorry! No more stock available.");
        return;
    }

    if (!cart[id]) {
        cart[id] = { name: name, price: price, quantity: 0 };
    }

    cart[id].quantity++;
    product.stock--;

    saveStock();
    updateStock(id);
    updateCart();
}

// UPDATE STOCK DISPLAY
function updateStock(id) {
    let product = products[id];
    let stockElement = document.getElementById("stock-" + id);
    let statusElement = document.getElementById("status-" + id);

    if (!stockElement || !statusElement) return;

    stockElement.textContent = product.stock;

    let button = statusElement.parentElement.querySelector("button");

    if (product.stock > 0) {
        statusElement.textContent = "In Stock";
        statusElement.className = "in-stock";
        button.disabled = false;
    } else {
        statusElement.textContent = "Out of Stock";
        statusElement.className = "out-of-stock";
        button.disabled = true;
    }
}

// UPDATE CART DISPLAY
function updateCart() {
    let cartItems = document.getElementById("cart-items");
    let totalElement = document.getElementById("total");
    let countElement = document.getElementById("cart-count");

    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    if (Object.keys(cart).length === 0) {
        cartItems.textContent = "Your cart is empty!";
    }

    for (let id in cart) {
        let item = cart[id];

        total += item.price * item.quantity;
        count += item.quantity;

        cartItems.innerHTML += `
            <div class="cart-item">
                <span>${item.name} - ₹${item.price}</span>

                <div>
                    <button onclick="changeQuantity('${id}', -1)">−</button>
                    <span>${item.quantity}</span>
                    <button onclick="changeQuantity('${id}', 1)">+</button>
                </div>

                <span>₹${item.price * item.quantity}</span>
            </div>
        `;
    }

    totalElement.textContent = total;
    countElement.textContent = count;
}

// INCREASE OR DECREASE QUANTITY
function changeQuantity(id, change) {
    let product = products[id];

    if (change === 1) {
        if (product.stock <= 0) {
            alert("Sorry! No more stock available.");
            return;
        }

        cart[id].quantity++;
        product.stock--;

    } else {
        cart[id].quantity--;
        product.stock++;

        if (cart[id].quantity === 0) {
            delete cart[id];
        }
    }

    saveStock();
    updateStock(id);
    updateCart();
}

// SEARCH PRODUCTS
function searchProducts() {
    let input = document.getElementById("searchInput").value.toLowerCase().trim();
    let cards = document.querySelectorAll(".product");
    let found = 0;

    cards.forEach(function(card) {
        let name = card.querySelector("h3").textContent.toLowerCase();
        let category = card.dataset.category;

        let categoryMatches =
            selectedCategory === "all" || category === selectedCategory;

        let searchMatches = name.includes(input);

        if (categoryMatches && searchMatches) {
            card.style.display = "block";
            found++;
        } else {
            card.style.display = "none";
        }
    });

    showNoResults(found);
}

// CATEGORY FILTERING
let selectedCategory = "all";

function filterCategory(category) {
    selectedCategory = category;

    let cards = document.querySelectorAll(".product");
    let input = document.getElementById("searchInput").value.toLowerCase().trim();
    let found = 0;

    cards.forEach(function(card) {
        let name = card.querySelector("h3").textContent.toLowerCase();

        let categoryMatches =
            category === "all" || card.dataset.category === category;

        let searchMatches = name.includes(input);

        if (categoryMatches && searchMatches) {
            card.style.display = "block";
            found++;
        } else {
            card.style.display = "none";
        }
    });

    showNoResults(found);
}

// SHOW MESSAGE WHEN NO PRODUCTS MATCH
function showNoResults(found) {
    let noResults = document.getElementById("noResults");

    if (!noResults) {
        noResults = document.createElement("p");
        noResults.id = "noResults";
        noResults.style.textAlign = "center";
        noResults.style.color = "red";
        noResults.style.fontWeight = "bold";

        document.querySelector(".products").after(noResults);
    }

    if (found === 0) {
        noResults.textContent = "Sorry! No products found.";
        noResults.style.display = "block";
    } else {
        noResults.style.display = "none";
    }
}

// CHECKOUT
function checkout() {
    if (Object.keys(cart).length === 0) {
        alert("Your cart is empty!");
        return;
    }

    alert("Thank you! Your order has been placed successfully.");

    // Clear cart but keep reduced stock
    cart = {};

    updateCart();
}

// INITIALIZE STOCK DISPLAY
for (let id in products) {
    updateStock(id);
}




