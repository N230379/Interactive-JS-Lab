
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

// 10. Checkout
checkoutBtn.addEventListener("click", function () {

    const name = customerName.value.trim();

    if (cart.length === 0) {
        orderOutput.textContent = "Please add food items to your cart first.";
        return;
    }

    if (name === "") {
        orderOutput.textContent = "Please enter your name.";
        return;
    }

    const orderTotal = finalTotalElement.textContent;

    orderOutput.textContent =
        "Thank you, " + name + "! Your order has been placed. Total: " + orderTotal;

    cart = [];

    customerName.value = "";

    displayCart();
});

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
