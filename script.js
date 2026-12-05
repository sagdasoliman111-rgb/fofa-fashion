
let cartCount = Number(localStorage.getItem("cartCount")) || 0;

function updateCartCount() {
    document.getElementById("cart-count").textContent = cartCount;
}

function toggleMenu() {
    const nav = document.getElementById("nav");
    nav.classList.toggle("active");
}

function addToBag(productName) {
    cartCount++;

    localStorage.setItem("cartCount", cartCount);

    updateCartCount();

    alert(productName + " added to your bag!");
}

function subscribe(event) {
    event.preventDefault();

    const email = document.getElementById("email").value;
    const message = document.getElementById("message");

    message.textContent = "Thank you for joining ÉLORA!";

    document.getElementById("email").value = "";
}

document.addEventListener("DOMContentLoaded", updateCartCount);
