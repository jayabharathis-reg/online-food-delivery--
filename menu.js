// Menu Items (Only ONE time declare)
const menuItems = [
    { id: 1, name: "Chicken Biryani", price: 200 },
    { id: 2, name: "Pizza", price: 300 },
    { id: 3, name: "Burger", price: 150 },
    { id: 4, name: "Fried Rice", price: 180 },
    { id: 5, name: "Noodles", price: 160 }
];

// Load Menu Automatically
function loadMenu() {
    const container = document.getElementById("menu-list");

    if (!container) return; // Prevent error if page doesn't have menu-list

    container.innerHTML = "";

    menuItems.forEach(item => {
        container.innerHTML += `
            <div class="restaurant-card">
                <h3>${item.name}</h3>
                <p>Price: ₹${item.price}</p>
                <button onclick="addToCart(${item.id})">
                    Add to Cart
                </button>
            </div>
        `;
    });
}

// Add To Cart Function
function addToCart(id) {
    const item = menuItems.find(food => food.id === id);

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push(item);

    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Item Added to Cart!");
}

// Run menu load after page loads
window.onload = loadMenu;
