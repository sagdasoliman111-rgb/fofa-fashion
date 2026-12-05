
/* =========================
   FOFA FASHION - JAVASCRIPT
========================= */


/* PRODUCT DATA */

const products = [
    {
        id: 1,
        name: "Elegant Evening Dress",
        price: 89,
        image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=700",
        description: "An elegant evening dress designed to make every moment special. A timeless piece for a sophisticated look.",
        sizes: ["S", "M", "L", "XL"],
        colors: ["Black", "Burgundy", "Emerald"]
    },

    {
        id: 2,
        name: "Classic Fashion Look",
        price: 75,
        image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=700",
        description: "A stylish everyday look combining comfort and elegance. Perfect for the modern woman.",
        sizes: ["S", "M", "L"],
        colors: ["Beige", "White", "Black"]
    },

    {
        id: 3,
        name: "Modern Luxury Jacket",
        price: 120,
        image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=700",
        description: "A modern jacket with a luxurious feel. Designed to elevate your wardrobe with effortless style.",
        sizes: ["S", "M", "L", "XL"],
        colors: ["Black", "Camel", "Cream"]
    },

    {
        id: 4,
        name: "Golden Touch Bag",
        price: 95,
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=700",
        description: "A beautiful statement bag that adds a touch of luxury to every outfit.",
        sizes: ["One Size"],
        colors: ["Black", "Gold", "Beige"]
    }
];


/* CART DATA */

function loadCart() {
    try {
        const savedCart = JSON.parse(
            localStorage.getItem("cartItems")
        );

        if (!Array.isArray(savedCart)) {
            return [];
        }

        return savedCart.map(item => ({
            id: Number(item.id) || 0,
            name: String(item.name || "Product"),
            price: Number(item.price) || 0,
            image: String(item.image || ""),
            size: String(item.size || "Standard"),
            color: String(item.color || "Classic"),
            quantity: Math.max(1, Number(item.quantity) || 1)
        }));

    } catch (error) {
        return [];
    }
}

let cartItems = loadCart();

let selectedProduct = null;


/* SAVE CART */

function saveCart() {
    localStorage.setItem(
        "cartItems",
        JSON.stringify(cartItems)
    );

    updateCart();
}


/* MOBILE MENU */

function toggleMenu() {
    const nav = document.getElementById("nav");

    nav.classList.toggle("active");
}


/* OPEN PRODUCT DETAILS */

function openProduct(productIndex) {
    const product = products[productIndex];

    if (!product) return;

    selectedProduct = product;

    document.getElementById("detail-image").src = product.image;
    document.getElementById("detail-image").alt = product.name;

    document.getElementById("detail-name").textContent = product.name;

    document.getElementById("detail-price").textContent =
        "$" + product.price.toFixed(2);

    document.getElementById("detail-description").textContent =
        product.description;

    const sizeSelect = document.getElementById("product-size");
    const colorSelect = document.getElementById("product-color");

    const sizeGroup = document.getElementById("size-group");

    sizeSelect.innerHTML = "";
    colorSelect.innerHTML = "";

    product.sizes.forEach(size => {
        const option = document.createElement("option");

        option.value = size;
        option.textContent = size;

        sizeSelect.appendChild(option);
    });

    product.colors.forEach(color => {
        const option = document.createElement("option");

        option.value = color;
        option.textContent = color;

        colorSelect.appendChild(option);
    });

    if (product.sizes.length === 1 && product.sizes[0] === "One Size") {
        sizeGroup.style.display = "none";
    } else {
        sizeGroup.style.display = "flex";
    }

    document.getElementById("product-quantity").value = 1;

    const modal = document.getElementById("product-modal");

    modal.classList.add("active");
    modal.setAttribute("aria-hidden", "false");

    document.body.classList.add("modal-open");
}


/* CLOSE PRODUCT DETAILS */

function closeProduct() {
    const modal = document.getElementById("product-modal");

    modal.classList.remove("active");
    modal.setAttribute("aria-hidden", "true");

    document.body.classList.remove("modal-open");

    selectedProduct = null;
}


/* ADD SELECTED PRODUCT TO CART */

function addSelectedProduct() {
    if (!selectedProduct) return;

    const size = document.getElementById("product-size").value;
    const color = document.getElementById("product-color").value;

    const quantityInput = document.getElementById("product-quantity");

    const quantity = Number(quantityInput.value);

    if (!size || !color) {
        alert("Please select a size and color.");
        return;
    }

    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 10) {
        alert("Please enter a quantity between 1 and 10.");
        return;
    }

    const product = selectedProduct;

    const existingItem = cartItems.find(item =>
        item.id === product.id &&
        item.size === size &&
        item.color === color
    );

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cartItems.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            size: size,
            color: color,
            quantity: quantity
        });
    }

    saveCart();

    closeProduct();

    alert(product.name + " added to your bag!");
}


/* UPDATE CART DISPLAY */

function updateCart() {
    const cartCount = cartItems.reduce(
        (total, item) => total + item.quantity,
        0
    );

    document.getElementById("cart-count").textContent = cartCount;

    const cartContainer = document.getElementById("cart-items");

    const totalElement = document.getElementById("cart-total");

    if (cartItems.length === 0) {
        cartContainer.textContent = "Your bag is empty.";

        totalElement.textContent = "0.00";

        return;
    }

    let total = 0;

    cartContainer.innerHTML = cartItems.map((item, index) => {
        const itemTotal = item.price * item.quantity;

        total += itemTotal;

        const imageHTML = item.image
            ? `<img src="${item.image}" alt="">`
            : "";

        return `
            <div class="cart-item">

                ${imageHTML}

                <div class="cart-item-info">

                    <h3>${escapeHTML(item.name)}</h3>

                    <p>Size: ${escapeHTML(item.size)}</p>

                    <p>Color: ${escapeHTML(item.color)}</p>

                    <p>Price: $${item.price.toFixed(2)}</p>

                </div>

                <div class="cart-item-price">
                    $${itemTotal.toFixed(2)}
                </div>

                <div class="cart-item-actions">

                    <div class="quantity-controls">

                        <button
                            onclick="changeQuantity(${index}, -1)"
                            aria-label="Decrease quantity"
                        >
                            −
                        </button>

                        <span>${item.quantity}</span>

                        <button
                            onclick="changeQuantity(${index}, 1)"
                            aria-label="Increase quantity"
                        >
                            +
                        </button>

                    </div>

                    <button
                        class="remove-btn"
                        onclick="removeFromBag(${index})"
                    >
                        Remove
                    </button>

                </div>

            </div>
        `;

    }).join("");

    totalElement.textContent = total.toFixed(2);
}


/* ESCAPE TEXT */

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[character];
    });
}


/* CHANGE PRODUCT QUANTITY */

function changeQuantity(index, amount) {
    const item = cartItems[index];

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cartItems.splice(index, 1);
    }

    saveCart();
}


/* REMOVE PRODUCT */

function removeFromBag(index) {
    if (index < 0 || index >= cartItems.length) return;

    cartItems.splice(index, 1);

    saveCart();
}


/* CLEAR CART */

function clearCart() {
    if (cartItems.length === 0) return;

    const confirmClear = confirm(
        "Are you sure you want to clear your shopping bag?"
    );

    if (!confirmClear) return;

    cartItems = [];

    saveCart();
}


/* OPEN CART */

function openCart(event) {
    event.preventDefault();

    document.getElementById("cart").scrollIntoView({
        behavior: "smooth"
    });
}


/* NEWSLETTER */

function subscribe(event) {
    event.preventDefault();

    const message = document.getElementById("message");

    const email = document.getElementById("email");

    message.textContent = "Thank you for joining FOFA!";

    email.value = "";
}


/* CLOSE MODAL WHEN CLICKING OUTSIDE */

document.addEventListener("click", function(event) {
    const modal = document.getElementById("product-modal");

    if (event.target === modal) {
        closeProduct();
    }
});


/* CLOSE MODAL WITH ESCAPE KEY */

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        closeProduct();
    }
});


/* INITIALIZE WEBSITE */

document.addEventListener("DOMContentLoaded", function() {
    updateCart();
});
