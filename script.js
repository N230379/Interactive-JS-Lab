
// ========================================
// CAMPUS CANTEEN ORDERING SYSTEM
// ========================================

// 1. Food menu data
const foodItems = [
    { name: "Veg Fried Rice", price: 80 },
    { name: "Chicken Biryani", price: 150 },
    { name: "Masala Dosa", price: 60 },
    { name: "Sandwich", price: 50 },
    { name: "Fresh Juice", price: 40 }
];

// 2. Cart storage
let cart = [];

// 3. Get HTML elements
const searchInput = document.getElementById("searchInput");
const searchOutput = document.getElementById("searchOutput");
const cartItems = document.getElementById("cartItems");

const subtotalElement = document.getElementById("subtotal");
const gstElement = document.getElementById("gstAmount");
const discountElement = document.getElementById("discountAmount");
const finalTotalElement = document.getElementById("finalTotal");

const customerName = document.getElementById("customerName");
const checkoutBtn = document.getElementById("checkoutBtn");
const orderOutput = document.getElementById("orderOutput");

// 4. Search food items
searchInput.addEventListener("input", function () {

    const searchValue = searchInput.value.toLowerCase();

    const results = foodItems.filter(function (food) {
        return food.name.toLowerCase().includes(searchValue);
    });

    if (results.length === 0) {
        searchOutput.textContent = "No food items found.";
    } else if (searchValue === "") {
        searchOutput.textContent = "";
    } else {
        searchOutput.textContent =
            "Available: " + results.map(food => food.name).join(", ");
    }
});

// 5. Add food items to cart
const addButtons = document.querySelectorAll(".add-cart-btn");

addButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const foodName = button.dataset.name;

        const selectedFood = foodItems.find(function (food) {
            return food.name === foodName;
        });

        if (!selectedFood) return;

        const existingItem = cart.find(function (item) {
            return item.name === foodName;
        });

        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({
                name: selectedFood.name,
                price: selectedFood.price,
                quantity: 1
            });
        }
        console.log("Cart after adding:", cart);
        displayCart();
    });
});

// 6. Display cart items
function displayCart() {

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.textContent = "Your cart is empty.";
    }

    cart.forEach(function (item, index) {

        const itemTotal = item.price * item.quantity;

        const cartRow = document.createElement("div");

        cartRow.className = "cart-item";

        cartRow.innerHTML = `
            <p>${item.name}</p>
            <p>₹${item.price} × ${item.quantity} = ₹${itemTotal}</p>

            <button onclick="changeQuantity(${index}, -1)">-</button>

            <span>${item.quantity}</span>

            <button onclick="changeQuantity(${index}, 1)">+</button>

            <button onclick="removeItem(${index})">Remove</button>
        `;

        cartItems.appendChild(cartRow);
    });

    calculateBill();
}

// 7. Change food quantity
function changeQuantity(index, amount) {

    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    displayCart();
}

// 8. Remove food item
function removeItem(index) {

    cart.splice(index, 1);

    displayCart();
}

// 9. Calculate bill
function calculateBill() {

    let subtotal = 0;

    cart.forEach(function (item) {
        subtotal += item.price * item.quantity;
    });

    const gst = subtotal * 0.05;

    const discount = subtotal >= 200 ? subtotal * 0.10 : 0;

    const finalTotal = subtotal + gst - discount;

    subtotalElement.textContent = "₹" + subtotal.toFixed(2);

    gstElement.textContent = "₹" + gst.toFixed(2);

    discountElement.textContent = "₹" + discount.toFixed(2);

    finalTotalElement.textContent = "₹" + finalTotal.toFixed(2);
}


// 11. Initial cart display
displayCart();

// ========================================
// TYPEWRITER.JS LIBRARY
// ========================================

const typingElement = document.getElementById("heroTyping");

if (typingElement && typeof Typewriter !== "undefined") {

    const typewriter = new Typewriter(typingElement, {
        loop: true,
        delay: 75,
        deleteSpeed: 40
    });

    typewriter
        .typeString("Welcome to Campus Canteen!")
        .pauseFor(1500)
        .deleteAll()
        .typeString("Fresh Food, Happy Moments!")
        .pauseFor(1500)
        .deleteAll()
        .start();
}

// 10. Checkout using SweetAlert2

checkoutBtn.addEventListener("click", function () {

    const name = customerName.value.trim();
    console.log("Cart items:", cart);

    if (cart.length === 0) {

        Swal.fire({
            icon: "warning",
            title: "Your cart is empty!",
            text: "Please add some food items first."
        });

        return;
    }

    if (name === "") {

        Swal.fire({
            icon: "warning",
            title: "Name Required",
            text: "Please enter your name before checkout."
        });

        return;
    }

    const orderTotal = finalTotalElement.textContent;

    Swal.fire({
        icon: "success",
        title: "Order Placed Successfully!",
        text: "Thank you, " + name + "! Your total is " + orderTotal,
        confirmButtonText: "Great!"
    });

    orderOutput.textContent = "Order placed successfully!";

    cart = [];

    customerName.value = "";

    displayCart();
});
// Vanilla Tilt.js - 3D effect for food cards
VanillaTilt.init(document.querySelectorAll(".food-card"), {
    max: 8,
    speed: 400,
    glare: true,
    "max-glare": 0.15
});
// AOS - Animate On Scroll
AOS.init({
    duration: 1000,
    once: true,
    offset: 100
});