
let cartItems = JSON.parse(localStorage.getItem("cartItems")) || [];

function updateCart() {
    const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

    document.getElementById("cart-count").textContent = cartCount;

    const cartContainer = document.getElementById("cart-items");
    const totalElement = document.getElementById("cart-total");

    if (cartItems.length === 0) {
        cartContainer.innerHTML = "Your bag is empty.";
        totalElement.textContent = "0.00";
        return;
    }

    let total = 0;

    cartContainer.innerHTML = cartItems.map((item, index) => {
        total += item.price * item.quantity;

        return `
            <div class="cart-item">
                <p>${item.name} - $${item.price.toFixed(2)}</p>
                <p>Quantity: ${item.quantity}</p>
                <button onclick="removeFromBag(${index})">Remove</button>
            </div>
        `;
    }).join("");

    totalElement.textContent = total.toFixed(2);

    localStorage.setItem("cartItems", JSON.stringify(cartItems));
}

function toggleMenu() {
    const nav = document.getElementById("nav");
    nav.classList.toggle("active");
}

function addToBag(productName) {
    const prices = {
        "Elegant Evening Dress": 89,
        "Classic Fashion Look": 75,
        "Modern Luxury Jacket": 120,
        "Golden Touch Bag": 95
    };

    const product = cartItems.find(item => item.name === productName);

    if (product) {
        product.quantity++;
    } else {
        cartItems.push({
            name: productName,
            price: prices[productName],
            quantity: 1
        });
    }

    localStorage.setItem("cartItems", JSON.stringify(cartItems));
    updateCart();

    alert(productName + " added to your bag!");
}

function removeFromBag(index) {
    cartItems.splice(index, 1);
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
    updateCart();
}

function clearCart() {
    cartItems = [];

    localStorage.setItem("cartItems", JSON.stringify(cartItems));

    updateCart();
}
function openCart(event) {
    event.preventDefault();
    document.getElementById("cart").scrollIntoView({
        behavior: "smooth"
    });
}

function subscribe(event) {
    event.preventDefault();

    const message = document.getElementById("message");
    message.textContent = "Thank you for joining FOFA!";

    document.getElementById("email").value = "";
}

document.addEventListener("DOMContentLoaded", updateCart);

