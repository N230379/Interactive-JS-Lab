
console.log("Welcome to Campus Canteen Ordering System!");

alert("Welcome to Campus Canteen!");

// =====================================
// MODULE 1: VARIABLES AND SCOPE
// =====================================

var canteenName = "Campus Canteen";
let cartQuantity = 2;
const GST = 5;

console.log("Canteen Name:", canteenName);
console.log("Cart Quantity:", cartQuantity);
console.log("GST:", GST);

// Global Scope

let collegeName = "ABC Engineering College";

function displayCollege() {
    console.log("College Name:", collegeName);
}

displayCollege();
console.log("Outside Function:", collegeName);

// Function Scope

function studentDetails() {
    var studentName = "Rahul";
    let marks = 85;

    console.log("Student Name:", studentName);
    console.log("Marks:", marks);
}

studentDetails();

// Block Scope

if (true) {
    let foodItem = "Veg Fried Rice";
    const price = 80;

    console.log("Food Item:", foodItem);
    console.log("Price:", price);
}

// Lexical Scope

function canteen() {
    let canteenName = "Campus Canteen";

    function displayMenu() {
        let foodItem = "Chicken Biryani";

        console.log("Canteen:", canteenName);
        console.log("Food Item:", foodItem);
    }

    displayMenu();
}

canteen();

// Console Log Practice

let studentName = "Arjun";
let studentAge = 20;
let isStudent = true;

console.log("Student Name:", studentName);
console.log("Student Age:", studentAge);
console.log("Is Student:", isStudent);

// Difference between let and const

let orderQuantity = 2;
console.log("Initial Quantity:", orderQuantity);

orderQuantity = 5;
console.log("Updated Quantity:", orderQuantity);

const canteenGST = 5;
console.log("GST:", canteenGST);

// Redeclaration and Reassignment

var food = "Dosa";
var food = "Biryani";

console.log("Food:", food);

let quantity = 2;
quantity = 5;

console.log("Quantity:", quantity);

const price = 80;
console.log("Price:", price);

// =====================================
// MODULE 2: FUNCTIONS
// =====================================

// Function Declaration

function calculateTotal(price, quantity) {
    return price * quantity;
}

// Function Expression

const calculateGST = function(amount) {
    return amount * GST / 100;
};

// Arrow Function

const calculateDiscount = (amount) => {
    return amount * 0.10;
};

// Anonymous Function
// Used as a callback in addEventListener.

// IIFE

(function() {
    console.log("Campus Canteen Application Initialized!");

    const output = document.getElementById("iifeOutput");

    if (output) {
        output.textContent = "Application initialized using IIFE.";
    }
})();

// =====================================
// MODULE 3, 4, 5 AND CART INITIALIZATION
// =====================================

document.addEventListener("DOMContentLoaded", function() {

    // MODULE 1: EXPLORE VARIABLE SCOPE

    const exploreButton = document.getElementById("exploreBtn");
    const scopeOutput = document.getElementById("scopeOutput");

    exploreButton.addEventListener("click", function() {
        scopeOutput.innerHTML = `
            <h3>JavaScript Scope Demonstration</h3>
            <p>1. Global Scope: Variables declared outside functions.</p>
            <p>2. Function Scope: Variables accessible inside their function.</p>
            <p>3. Block Scope: let and const are accessible inside their block.</p>
            <p>4. Lexical Scope: Inner functions can access outer function variables.</p>
        `;
    });

    // MODULE 2: FUNCTION BUTTONS

    document.getElementById("declarationBtn").addEventListener("click", function() {
        const total = calculateTotal(80, 2);

        document.getElementById("declarationOutput").textContent =
            "Function Declaration: 80 × 2 = ₹" + total;
    });

    document.getElementById("expressionBtn").addEventListener("click", function() {
        const tax = calculateGST(200);

        document.getElementById("expressionOutput").textContent =
            "GST on ₹200 = ₹" + tax;
    });

    document.getElementById("arrowBtn").addEventListener("click", function() {
        const discount = calculateDiscount(500);

        document.getElementById("arrowOutput").textContent =
            "10% Discount on ₹500 = ₹" + discount;
    });

    document.getElementById("anonymousBtn").addEventListener("click", function() {
        document.getElementById("anonymousOutput").textContent =
            "Anonymous function executed successfully!";
    });

    // MODULE 3: MOUSE EVENTS

    const mouseArea = document.getElementById("mouseArea");
    const mouseOutput = document.getElementById("mouseOutput");

    mouseArea.addEventListener("click", function() {
        mouseOutput.textContent = "Mouse click event occurred!";
    });

    mouseArea.addEventListener("dblclick", function() {
        mouseOutput.textContent = "Mouse double-click event occurred!";
    });

    mouseArea.addEventListener("mouseover", function() {
        mouseOutput.textContent = "Mouse entered the area!";
    });

    mouseArea.addEventListener("mouseout", function() {
        mouseOutput.textContent = "Mouse left the area!";
    });

    mouseArea.addEventListener("mousedown", function() {
        console.log("Mouse down event");
    });

    mouseArea.addEventListener("mouseup", function() {
        console.log("Mouse up event");
    });

    mouseArea.addEventListener("mousemove", function() {
        // Mouse movement is logged in the Console.
    });

    document.getElementById("mouseTestBtn").addEventListener("click", function() {
        mouseOutput.textContent =
            "Try click, double-click and hover over the event area.";
    });

    // KEYBOARD EVENTS

    const keyboardInput = document.getElementById("keyboardInput");
    const keyboardOutput = document.getElementById("keyboardOutput");

    keyboardInput.addEventListener("keydown", function(event) {
        keyboardOutput.textContent = "Key pressed: " + event.key;
    });

    keyboardInput.addEventListener("keyup", function(event) {
        console.log("Key released:", event.key);
    });

    document.getElementById("keyboardTestBtn").addEventListener("click", function() {
        keyboardInput.focus();
        keyboardOutput.textContent = "Type a key to test keyboard events.";
    });

    // FORM EVENTS

    const eventForm = document.getElementById("eventForm");
    const eventName = document.getElementById("eventName");
    const formOutput = document.getElementById("formOutput");

    eventName.addEventListener("focus", function() {
        formOutput.textContent = "Name input is focused.";
    });

    eventName.addEventListener("blur", function() {
        formOutput.textContent = "Name input lost focus.";
    });

    eventName.addEventListener("input", function() {
        console.log("Input:", eventName.value);
    });

    eventName.addEventListener("change", function() {
        console.log("Changed name:", eventName.value);
    });

    eventForm.addEventListener("submit", function(event) {
        event.preventDefault();

        formOutput.textContent =
            "Welcome, " + eventName.value + "! Form submitted successfully.";
    });

    // SEARCH INPUT EVENT

    const searchInput = document.getElementById("searchInput");
    const searchOutput = document.getElementById("searchOutput");

    searchInput.addEventListener("input", function() {
        const searchValue = searchInput.value.toLowerCase();
        const cards = document.querySelectorAll(".food-card");

        let count = 0;

        cards.forEach(function(card) {
            const name = card.dataset.name.toLowerCase();

            if (name.includes(searchValue)) {
                card.style.display = "block";
                count++;
            } else {
                card.style.display = "none";
            }
        });

        searchOutput.textContent = count + " matching food item(s) found.";
    });

    searchInput.addEventListener("keyup", function() {
        console.log("Search key released:", searchInput.value);
    });

    // WINDOW AND DOCUMENT EVENTS

    window.addEventListener("resize", function() {
        document.getElementById("windowOutput").textContent =
            "Window resized. Width: " + window.innerWidth + "px";
    });

    window.addEventListener("scroll", function() {
        document.getElementById("windowOutput").textContent =
            "Scroll event detected!";
    });

    console.log("DOM Content Loaded successfully.");

    window.addEventListener("load", function() {
        console.log("Window loaded successfully.");
    });

    // MODULE 4: EVENT TRIGGERS

    window.inlineMessage = function() {
        document.getElementById("inlineOutput").textContent =
            "Inline event handler executed!";
    };

    // DOM Event Property

    const domPropertyBtn = document.getElementById("domPropertyBtn");

    domPropertyBtn.onclick = function() {
        document.getElementById("domOutput").textContent =
            "DOM onclick property executed!";
    };

    // addEventListener()

    const listenerBtn = document.getElementById("listenerBtn");
    const listenerOutput = document.getElementById("listenerOutput");

    function listenerMessage() {
        listenerOutput.textContent =
            "Event listener executed successfully!";
    }

    listenerBtn.addEventListener("click", listenerMessage);

    // removeEventListener()

    document.getElementById("removeListenerBtn").addEventListener("click", function() {
        listenerBtn.removeEventListener("click", listenerMessage);

        document.getElementById("removeOutput").textContent =
            "Event listener removed. Trigger Event will no longer work.";
    });

    // CUSTOM EVENT

    document.getElementById("customEventBtn").addEventListener("click", function() {
        const customEvent = new CustomEvent("canteenOrder", {
            detail: {
                message: "A custom canteen event was generated!"
            }
        });

        document.dispatchEvent(customEvent);
    });

    document.addEventListener("canteenOrder", function(event) {
        document.getElementById("customOutput").textContent =
            event.detail.message;
    });

    // MODULE 5: POPUP BOXES

    document.getElementById("alertBtn").addEventListener("click", function() {
        alert("Welcome to Campus Canteen!");
    });

    document.getElementById("confirmBtn").addEventListener("click", function() {
        const result = confirm("Do you want to confirm your order?");

        document.getElementById("popupOutput").textContent =
            result ? "Order confirmation accepted!" : "Order confirmation cancelled.";
    });

    document.getElementById("promptBtn").addEventListener("click", function() {
        const customerName = prompt("Please enter your name:");

        if (customerName && customerName.trim() !== "") {
            document.getElementById("popupOutput").textContent =
                "Welcome, " + customerName.trim() + "!";
        } else {
            document.getElementById("popupOutput").textContent =
                "No customer name entered.";
        }
    });

    // =====================================
    // FOOD MENU AND SHOPPING CART
    // =====================================

    const foodPrices = {
        "Veg Fried Rice": 80,
        "Chicken Biryani": 150,
        "Masala Dosa": 60,
        "Sandwich": 50,
        "Fresh Juice": 40
    };

    let cart = [];

    const cartItems = document.getElementById("cartItems");

    // Add item to cart

    function addToCart(foodName) {
        const existingItem = cart.find(function(item) {
            return item.name === foodName;
        });

        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({
                name: foodName,
                price: foodPrices[foodName],
                quantity: 1
            });
        }

        renderCart();
    }

    // Render cart

    function renderCart() {
        cartItems.innerHTML = "";

        if (cart.length === 0) {
            cartItems.innerHTML = "<p>Your cart is empty.</p>";
        }

        cart.forEach(function(item, index) {
            const itemDiv = document.createElement("div");
            itemDiv.className = "cart-item";

            const itemName = document.createElement("strong");
            itemName.textContent = item.name;

            const itemPrice = document.createElement("span");
            itemPrice.textContent = "₹" + item.price;

            const quantityInput = document.createElement("input");
            quantityInput.type = "number";
            quantityInput.min = "1";
            quantityInput.value = item.quantity;
            quantityInput.setAttribute("aria-label", "Quantity for " + item.name);

            quantityInput.addEventListener("change", function() {
                const newQuantity = Number(quantityInput.value);

                if (Number.isInteger(newQuantity) && newQuantity > 0) {
                    item.quantity = newQuantity;
                } else {
                    item.quantity = 1;
                }

                renderCart();
            });

            const subtotal = document.createElement("span");
            subtotal.textContent =
                "Subtotal: ₹" + calculateTotal(item.price, item.quantity);

            const decreaseButton = document.createElement("button");
            decreaseButton.textContent = "-";

            decreaseButton.addEventListener("click", function() {
                item.quantity--;

                if (item.quantity <= 0) {
                    cart.splice(index, 1);
                }

                renderCart();
            });

            const increaseButton = document.createElement("button");
            increaseButton.textContent = "+";

            increaseButton.addEventListener("click", function() {
                item.quantity++;
                renderCart();
            });

            const removeButton = document.createElement("button");
            removeButton.textContent = "Remove";

            removeButton.addEventListener("click", function() {
                cart.splice(index, 1);
                renderCart();
            });

            itemDiv.append(
                itemName,
                itemPrice,
                decreaseButton,
                quantityInput,
                increaseButton,
                subtotal,
                removeButton
            );

            cartItems.appendChild(itemDiv);
        });

        updateBill();
    }

    // Calculate subtotal, GST and discount

    function updateBill() {
        const subtotal = cart.reduce(function(total, item) {
            return total + calculateTotal(item.price, item.quantity);
        }, 0);

        const gstAmount = calculateGST(subtotal);
        const discountAmount = calculateDiscount(subtotal);

        const finalTotal = subtotal + gstAmount - discountAmount;

        document.getElementById("subtotal").textContent =
            subtotal.toFixed(2);

        document.getElementById("gstAmount").textContent =
            gstAmount.toFixed(2);

        document.getElementById("discountAmount").textContent =
            discountAmount.toFixed(2);

        document.getElementById("finalTotal").textContent =
            Math.max(0, finalTotal).toFixed(2);
    }

    // Add buttons

    const addButtons = document.querySelectorAll(".add-cart-btn");

    addButtons.forEach(function(button) {
        button.addEventListener("click", function() {
            addToCart(button.dataset.name);

            document.getElementById("autoOutput").textContent =
                button.dataset.name + " added to cart!";
        });
    });

    // Programmatically trigger click()

    document.getElementById("autoCartBtn").addEventListener("click", function() {
        const firstAddButton = document.querySelector(".add-cart-btn");

        firstAddButton.click();

        document.getElementById("autoOutput").textContent =
            "First food item added using programmatic click()!";
    });

    // Custom cart event

    document.addEventListener("cartUpdated", function(event) {
        console.log("Cart updated:", event.detail);
    });

    // Checkout

    document.getElementById("checkoutBtn").addEventListener("click", function() {

        if (cart.length === 0) {
            alert("Your cart is empty. Please add food items.");
            return;
        }

        const confirmation = confirm("Do you want to place your order?");

        if (!confirmation) {
            document.getElementById("orderOutput").textContent =
                "Order cancelled.";
            return;
        }

        const customerName = prompt("Enter your name:");

        if (!customerName || customerName.trim() === "") {
            document.getElementById("orderOutput").textContent =
                "Please enter a valid customer name. Order not placed.";
            return;
        }

        const total = document.getElementById("finalTotal").textContent;

        alert(
            "Thank you, " + customerName.trim() +
            "! Your order has been placed successfully."
        );

        document.getElementById("orderOutput").textContent =
            "Order placed successfully for " + customerName.trim() +
            ". Final Bill: ₹" + total;

        cart = [];
        renderCart();
    });

    // Custom event when cart changes

    const originalAddToCart = addToCart;

    // Initial cart display

    renderCart();

});
