let cartCount = 0;

function toggleMenu() {
    const nav = document.getElementById("nav");
    nav.classList.toggle("active");
}
function addToBag(productName) {
    const counter = document.getElementById("cart-count");

    let currentCount = Number(counter.textContent);
    currentCount++;

    counter.textContent = currentCount;

    alert(productName + " added to your bag!");
}

function subscribe(event) {
    event.preventDefault();

    const email = document.getElementById("email").value;
    const message = document.getElementById("message");

    message.textContent = "Thank you for joining ÉLORA!";

    document.getElementById("email").value = "";
}
