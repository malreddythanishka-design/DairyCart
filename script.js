
// ===============================
// DAIRYCART PRODUCT DETAILS
// ===============================

const products = {
    milk: { name: "Milk", price: 35, stock: 10, originalStock: 10 },
    curd: { name: "Curd", price: 40, stock: 8, originalStock: 8 },
    butter: { name: "Butter", price: 55, stock: 5, originalStock: 5 },
    paneer: { name: "Paneer", price: 90, stock: 12, originalStock: 12 },
    cheese: { name: "Cheese", price: 120, stock: 10, originalStock: 10 },
    ghee: { name: "Ghee", price: 280, stock: 6, originalStock: 6 },
    lassi: { name: "Lassi", price: 30, stock: 15, originalStock: 15 },
    buttermilk: { name: "Buttermilk", price: 25, stock: 20, originalStock: 20 },
    yogurt: { name: "Greek Yogurt", price: 100, stock: 8, originalStock: 8 },
    oil: { name: "Cold Pressed Oil", price: 180, stock: 10, originalStock: 10 }
};

// ===============================
// LOAD SAVED DATA
// ===============================

let savedStock = JSON.parse(localStorage.getItem("dairyStock"));
let cart = JSON.parse(localStorage.getItem("dairyCart")) || {};
let orderCount = Number(localStorage.getItem("dairyOrderCount")) || 0;
let orderHistory = JSON.parse(localStorage.getItem("dairyOrderHistory")) || [];

if (savedStock) {
    for (let id in products) {
        if (savedStock[id] !== undefined) {
            products[id].stock = savedStock[id];
        }
    }
}

// ===============================
// SAVE DATA
// ===============================

function saveStock() {
    let stockData = {};

    for (let id in products) {
        stockData[id] = products[id].stock;
    }

    localStorage.setItem("dairyStock", JSON.stringify(stockData));
}

function saveCart() {
    localStorage.setItem("dairyCart", JSON.stringify(cart));
}

function saveOrders() {
    localStorage.setItem("dairyOrderHistory", JSON.stringify(orderHistory));
    localStorage.setItem("dairyOrderCount", orderCount);
}

// ===============================
// ADD TO CART
// ===============================

function addToCart(name, price, id) {
    let product = products[id];

    if (!product || product.stock <= 0) {
        alert("Sorry! No more stock available.");
        return;
    }

    if (!cart[id]) {
        cart[id] = {
            name: name,
            price: price,
            quantity: 0
        };
    }

    cart[id].quantity++;
    product.stock--;

    saveStock();
    saveCart();

    updateStock(id);
    updateCart();
}

// ===============================
// UPDATE STOCK DISPLAY
// ===============================

function updateStock(id) {
    let product = products[id];

    let stockElement = document.getElementById("stock-" + id);
    let statusElement = document.getElementById("status-" + id);

    if (stockElement) {
        stockElement.textContent = product.stock;
    }

    if (statusElement) {
        statusElement.textContent =
            product.stock > 0 ? "In Stock" : "Out of Stock";
    }

    let card = stockElement?.closest(".product");

    if (card) {
        let button = card.querySelector("button");

        if (button) {
            button.disabled = product.stock <= 0;
            button.textContent =
                product.stock <= 0 ? "Out of Stock" : "Add to Cart";
        }
    }
}

// ===============================
// UPDATE CART
// ===============================

function updateCart() {
    let cartItems = document.getElementById("cart-items");
    let totalElement = document.getElementById("total");
    let countElement = document.getElementById("cart-count");

    let total = 0;
    let count = 0;

    if (cartItems) {
        cartItems.innerHTML = "";

        for (let id in cart) {
            let item = cart[id];

            if (item.quantity <= 0) continue;

            let itemTotal = item.price * item.quantity;

            total += itemTotal;
            count += item.quantity;

            cartItems.innerHTML += `
                <div class="cart-item">
                    <span>${item.name}</span>
                    <span>₹${item.price}</span>
                    <button onclick="changeQuantity('${id}', -1)">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="changeQuantity('${id}', 1)">+</button>
                </div>
            `;
        }

        if (count === 0) {
            cartItems.innerHTML = "<p>Your cart is empty!</p>";
        }
    }

    if (totalElement) totalElement.textContent = total;
    if (countElement) countElement.textContent = count;

    saveCart();
}

// ===============================
// CHANGE QUANTITY
// ===============================

function changeQuantity(id, change) {
    let item = cart[id];
    let product = products[id];

    if (!item || !product) return;

    if (change === 1) {
        if (product.stock <= 0) {
            alert("Sorry! No more stock available.");
            return;
        }

        item.quantity++;
        product.stock--;

    } else if (change === -1) {
        item.quantity--;
        product.stock++;

        if (item.quantity <= 0) {
            delete cart[id];
        }
    }

    saveStock();
    saveCart();

    updateStock(id);
    updateCart();
}

// ===============================
// CLEAR CART
// ===============================

function clearCart() {
    if (Object.keys(cart).length === 0) {
        alert("Your cart is already empty!");
        return;
    }

    if (!confirm("Are you sure you want to clear your cart?")) {
        return;
    }

    for (let id in cart) {
        products[id].stock += cart[id].quantity;

        if (products[id].stock > products[id].originalStock) {
            products[id].stock = products[id].originalStock;
        }

        updateStock(id);
    }

    cart = {};

    saveStock();
    saveCart();
    updateCart();

    alert("Cart cleared and stock restored!");
}

// ===============================
// CHECKOUT
// ===============================

function checkout() {
    let cartIds = Object.keys(cart);

    if (cartIds.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    let orderTotal = 0;
    let orderItems = [];

    for (let id of cartIds) {
        let item = cart[id];

        orderTotal += item.price * item.quantity;

        orderItems.push({
            id: id,
            name: item.name,
            price: item.price,
            quantity: item.quantity
        });
    }

    orderCount++;

    let order = {
        orderNumber: orderCount,
        date: new Date().toLocaleString(),
        timestamp: Date.now(),
        cancelled: false,
        items: orderItems,
        total: orderTotal
    };

    orderHistory.unshift(order);

    saveOrders();

    // Empty cart
    cart = {};
    saveCart();
    updateCart();

    // RESTOCK AFTER EVERY 3 ORDERS
    if (orderCount % 3 === 0) {
        for (let id in products) {
            products[id].stock = products[id].originalStock;
            updateStock(id);
        }

        saveStock();

        alert("Order successful! All products have been restocked after 3 orders.");

    } else {
        alert(
            "Order successful! Order #" + orderCount +
            "\nOrders remaining until restock: " +
            (3 - (orderCount % 3))
        );
    }

    displayOrderHistory();
}

// ===============================
// DISPLAY ORDER HISTORY
// ===============================

function displayOrderHistory() {
    let historyList = document.getElementById("order-history-list");
    let countDisplay = document.getElementById("order-count");

    if (countDisplay) {
        countDisplay.textContent = orderCount;
    }

    if (!historyList) return;

    historyList.innerHTML = "";

    if (orderHistory.length === 0) {
        historyList.innerHTML = "<p>No orders placed yet.</p>";
        return;
    }

    orderHistory.forEach(function(order) {
        let itemHTML = "";

        order.items.forEach(function(item) {
            itemHTML += `
                <li>
                    ${item.name} × ${item.quantity}
                    — ₹${item.price * item.quantity}
                </li>
            `;
        });

        let remaining = 60000 - (Date.now() - Number(order.timestamp || 0));

        let cancelHTML = "";

        if (order.cancelled) {
            cancelHTML = `
                <p class="order-cancelled">✖ Order Cancelled</p>
            `;
        } else if (order.timestamp && remaining > 0) {
            cancelHTML = `
                <p>Cancellation available for:
                    <strong>${Math.ceil(remaining / 1000)} seconds</strong>
                </p>

                <button onclick="cancelOrder(${order.orderNumber})">
                    Cancel Order
                </button>
            `;
        } else {
            cancelHTML = `
                <span class="order-status">✓ Successful</span>
            `;
        }

        historyList.innerHTML += `
            <div class="order-card">
                <h3>Order #${order.orderNumber}</h3>
                <p><strong>Date:</strong> ${order.date}</p>
                <ul>${itemHTML}</ul>
                <h4>Total: ₹${order.total}</h4>
                ${cancelHTML}
            </div>
        `;
    });
}

// ===============================
// CANCEL ORDER WITHIN 1 MINUTE
// ===============================

function cancelOrder(orderNumber) {
    let order = orderHistory.find(
        o => o.orderNumber === orderNumber
    );

    if (!order || order.cancelled) return;

    if (!order.timestamp || Date.now() - order.timestamp >= 60000) {
        alert("Sorry! The cancellation time has expired.");
        displayOrderHistory();
        return;
    }

    if (!confirm("Are you sure you want to cancel this order?")) {
        return;
    }

    // Restore purchased stock
    order.items.forEach(function(item) {
        let productId = item.id || Object.keys(products).find(
            id => products[id].name === item.name
        );

        if (productId && products[productId]) {
            products[productId].stock += item.quantity;

            // Do not exceed original stock
            if (products[productId].stock > products[productId].originalStock) {
                products[productId].stock = products[productId].originalStock;
            }

            updateStock(productId);
        }
    });

    order.cancelled = true;

    saveStock();
    saveOrders();
    displayOrderHistory();

    alert("Order cancelled successfully! Stock has been restored.");
}

// ===============================
// SEARCH PRODUCTS
// ===============================

let selectedCategory = "all";

function searchProducts() {
    applyFilters();
}

// ===============================
// CATEGORY FILTER
// ===============================

function filterCategory(category) {
    selectedCategory = category;
    applyFilters();
}

// ===============================
// SEARCH AND FILTER
// ===============================

function applyFilters() {
    let searchInput = document.getElementById("searchInput");

    let searchValue = searchInput
        ? searchInput.value.toLowerCase().trim()
        : "";

    let productCards = document.querySelectorAll(".products .product");
    let visibleCount = 0;

    productCards.forEach(function(card) {
        let name = card.textContent.toLowerCase();
        let category = card.dataset.category || "";

        let matchesSearch = name.includes(searchValue);

        let matchesCategory =
            selectedCategory === "all" ||
            category.toLowerCase() === selectedCategory.toLowerCase();

        if (matchesSearch && matchesCategory) {
            card.style.display = "";
            visibleCount++;
        } else {
            card.style.display = "none";
        }
    });

    showNoResults(visibleCount);
}

// ===============================
// NO PRODUCTS FOUND
// ===============================

function showNoResults(count) {
    let noResults = document.getElementById("noResults");

    if (noResults) {
        noResults.style.display = count === 0 ? "block" : "none";
        noResults.textContent = "Sorry! No products found.";
    }
}

// ===============================
// SORT PRODUCTS
// ===============================

let originalProductOrder = Array.from(
    document.querySelectorAll(".products .product")
);

function sortProducts() {
    let container = document.querySelector(".products");
    let sortElement = document.getElementById("sortProducts");

    if (!container || !sortElement) return;

    let sortValue = sortElement.value;
    let productCards = [...originalProductOrder];

    if (sortValue === "low") {
        productCards.sort(function(a, b) {
            return Number(a.dataset.price) - Number(b.dataset.price);
        });

    } else if (sortValue === "high") {
        productCards.sort(function(a, b) {
            return Number(b.dataset.price) - Number(a.dataset.price);
        });
    }

    productCards.forEach(function(card) {
        container.appendChild(card);
    });

    applyFilters();
}

// ===============================
// INITIALIZE
// ===============================

for (let id in products) {
    updateStock(id);
}

updateCart();
displayOrderHistory();

// Refresh cancellation countdown every second
setInterval(displayOrderHistory, 1000);
