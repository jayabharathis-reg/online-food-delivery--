// Get cart from localStorage
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Load cart items
function loadCart() {
    const container = document.getElementById("cart-list");
    const totalElement = document.getElementById("total");

    if (!container) return;

    container.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) => {
        total += item.price;

        container.innerHTML += `
            <div class="restaurant-card">
                <h3>${item.name}</h3>
                <p>₹${item.price}</p>
                <button onclick="removeItem(${index})">Remove</button>
            </div>
        `;
    });

    totalElement.innerText = "Total: ₹" + total;
}

// Remove item
function removeItem(index) {
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    loadCart();
}

// Checkout
function checkout() {

    if (cart.length === 0) {
        alert("Cart is empty!");
        return;
    }

    let orders = JSON.parse(localStorage.getItem("orders")) || [];

    let total = cart.reduce((sum, item) => sum + item.price, 0);

    let newOrder = {
        id: Date.now(),
        items: cart,
        total: total,
        status: "Order Confirmed"
    };

    orders.push(newOrder);

    localStorage.setItem("orders", JSON.stringify(orders));

    localStorage.removeItem("cart");

    alert("Order Placed Successfully!");

    window.location.href = "orders.html";
}

// Auto load
window.onload = loadCart;
