
/* =====================================
   UGDC PROJECT 05
   ONLINE SHOP JAVASCRIPT
===================================== */

// SHOPPING CART DATA

let cart = [];


// MOBILE NAVIGATION

function toggleMenu() {

    const navbar = document.getElementById("navbar");

    navbar.classList.toggle("active");

}


// CLOSE MENU AFTER CLICKING LINK

const navLinks = document.querySelectorAll("#navbar a");

navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        document.getElementById("navbar")
        .classList.remove("active");

    });

});


// ADD PRODUCT TO CART

function addToCart(productName, price) {

    const existingProduct = cart.find(function(item) {

        return item.name === productName;

    });

    if (existingProduct) {

        existingProduct.quantity++;

    } else {

        cart.push({
            name: productName,
            price: price,
            quantity: 1
        });

    }

    updateCart();

    alert(productName + " added to cart!");

}


// UPDATE SHOPPING CART

function updateCart() {

    const cartItems = document.getElementById("cartItems");

    const cartCount = document.getElementById("cartCount");

    const cartTotal = document.getElementById("cartTotal");

    let total = 0;

    let totalQuantity = 0;

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.innerHTML = "Your cart is empty.";

    }

    cart.forEach(function(item, index) {

        const itemTotal = item.price * item.quantity;

        total += itemTotal;

        totalQuantity += item.quantity;

        const product = document.createElement("div");

        product.innerHTML =
            "<p><strong>" + item.name + "</strong></p>" +
            "<p>Price: MWK " + item.price.toLocaleString("en-US") + "</p>" +
            "<p>Quantity: " + item.quantity + "</p>" +
            "<p>Subtotal: MWK " + itemTotal.toLocaleString("en-US") + "</p>" +
            "<button onclick='removeFromCart(" + index + ")'>Remove</button>" +
            "<hr>";

        cartItems.appendChild(product);

    });

    cartCount.textContent = totalQuantity;

    cartTotal.textContent = total.toLocaleString("en-US");

}


// REMOVE PRODUCT

function removeFromCart(index) {

    cart.splice(index, 1);

    updateCart();

}


// CLEAR CART

function clearCart() {

    cart = [];

    updateCart();

    alert("Shopping cart cleared!");

}


// INITIAL CART DISPLAY

updateCart();

console.log("UGDC Online Shop Loaded Successfully!");

/* =====================================
   UGDC PROJECT 05
   CHECKOUT & WHATSAPP ORDER SYSTEM
===================================== */

const checkoutForm = document.getElementById("checkoutForm");

if (checkoutForm) {

    checkoutForm.addEventListener("submit", function(event) {

        event.preventDefault();

        if (cart.length === 0) {
            alert("Your shopping cart is empty!");
            return;
        }

        const customerName =
            document.getElementById("customerName").value;

        const customerPhone =
            document.getElementById("customerPhone").value;

        const customerAddress =
            document.getElementById("customerAddress").value;

        const paymentMethod =
            document.getElementById("paymentMethod").value;

        const orderNotes =
            document.getElementById("orderNotes").value;

        let orderDetails = "";
        let total = 0;

        cart.forEach(function(item) {

            const subtotal = item.price * item.quantity;

            total += subtotal;

            orderDetails +=
                item.name +
                " x " + item.quantity +
                " = MWK " +
                subtotal.toLocaleString("en-US") +
                "\n";

        });

        const message =
            "UGDC ONLINE SHOP - NEW ORDER\n\n" +
            "CUSTOMER DETAILS\n" +
            "Name: " + customerName + "\n" +
            "Phone: " + customerPhone + "\n" +
            "Address: " + customerAddress + "\n\n" +
            "ORDER DETAILS\n" +
            orderDetails + "\n" +
            "TOTAL: MWK " + total.toLocaleString("en-US") + "\n\n" +
            "Payment Method: " + paymentMethod + "\n" +
            "Notes: " + orderNotes;

        const shopPhone = "265XXXXXXXXX";

        const url =
            "https://wa.me/" + shopPhone +
            "?text=" + encodeURIComponent(message);

        window.open(url, "_blank");

    });

}

// PRODUCT SEARCH SYSTEM

function searchProducts() {

    const searchInput = document
        .getElementById("productSearch")
        .value.toLowerCase();

    const products = document.querySelectorAll(".product-card");

    products.forEach(function(product) {

        const productName = product
            .querySelector("h3")
            .textContent.toLowerCase();

        if (productName.includes(searchInput)) {

            product.style.display = "block";

        } else {

            product.style.display = "none";

        }

    });

}

// PRODUCT DETAILS SYSTEM

function viewProduct(name, price, description) {

    const productInfo = document.getElementById("productInfo");

    productInfo.innerHTML = `
        <h3>${name}</h3>
        <h4>${price}</h4>
        <p>${description}</p>
    `;

    document.getElementById("productDetails")
        .scrollIntoView({ behavior: "smooth" });

}
