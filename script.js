
let cart = {};

let products = {
    milk: { name: "Milk", price: 35, stock: 10, originalStock: 10 },
    curd: { name: "Curd", price: 40, stock: 8, originalStock: 8 },
    butter: { name: "Butter", price: 55, stock: 5, originalStock: 5 },
    oil: { name: "Oil", price: 180, stock: 0, originalStock: 0 }
};

// Add product to cart
function addToCart(name, price, id) {
    let product = products[id];

    // Check whether stock is available
    if (product.stock <= 0) {
        alert("Sorry! No more stock available.");
        return;
    }

    // Create cart item if it does not exist
    if (!cart[id]) {
        cart[id] = {
            name: name,
            price: price,
            quantity: 0
        };
    }

    // Increase cart quantity and decrease stock
    cart[id].quantity++;
    product.stock--;

    updateCart();
    updateStock(id);
}

// Update stock display
function updateStock(id) {
    document.getElementById("stock-" + id).textContent =
        products[id].stock;

    let status = document.getElementById("status-" + id);
    let button = status.parentElement.querySelector("button");

    if (products[id].stock === 0) {
        status.textContent = "Out of Stock";
        status.className = "out-of-stock";
        button.disabled = true;
    } else {
        status.textContent = "In Stock";
        status.className = "in-stock";
        button.disabled = false;
    }
}

// Update shopping cart
function updateCart() {
    let cartItems = document.getElementById("cart-items");
    let total = 0;
    let count = 0;

    cartItems.innerHTML = "";

    for (let id in cart) {
        let item = cart[id];

        count += item.quantity;
        total += item.price * item.quantity;

        let div = document.createElement("div");
        div.className = "cart-item";

        div.innerHTML = `
            <span>${item.name} - ₹${item.price}</span>
            <div>
                <button onclick="changeQuantity('${id}', -1)">−</button>
                <strong>${item.quantity}</strong>
                <button onclick="changeQuantity('${id}', 1)">+</button>
            </div>
        `;

        cartItems.appendChild(div);
    }

    if (count === 0) {
        cartItems.textContent = "Your cart is empty!";
    }

    document.getElementById("cart-count").textContent = count;
    document.getElementById("total").textContent = total;
}

// Increase or decrease quantity
function changeQuantity(id, change) {
    let item = cart[id];
    let product = products[id];

    if (change === 1) {
        if (product.stock <= 0) {
            alert("Sorry! No more stock available.");
            return;
        }

        item.quantity++;
        product.stock--;
    } else {
        item.quantity--;
        product.stock++;

        if (item.quantity === 0) {
            delete cart[id];
        }
    }

    updateCart();
    updateStock(id);
}

// Checkout
function checkout() {
    let count = 0;

    for (let id in cart) {
        count += cart[id].quantity;
    }

    if (count === 0) {
        alert("Your cart is empty!");
        return;
    }

    alert("Order placed successfully!");

    cart = {};

    // Restore original stock for this demo
    for (let id in products) {
        products[id].stock = products[id].originalStock;
        updateStock(id);
    }

    updateCart();
}

// Set correct initial button states
for (let id in products) {
    updateStock(id);
}
