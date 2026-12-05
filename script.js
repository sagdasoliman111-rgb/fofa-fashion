let cartCount = 0;

function toggleMenu() {
    const nav = document.getElementById("nav");
    nav.classList.toggle("active");
}

function addToBag(productName) {
    cartCount++;

    document.getElementById("cart-count").textContent = cartCount;

    alert(productName + " added to your bag!");
}

function subscribe(event) {
    event.preventDefault();

    const email = document.getElementById("email").value;
    const message = document.getElementById("message");

    message.textContent = "Thank you for joining ÉLORA!";

    document.getElementById("email").value = "";
}
