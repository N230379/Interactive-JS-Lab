console.log("Welcome to Campus Canteen Ordering System!");
alert("Welcome to Campus Canteen!");
// Module 1: Variables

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
// Explore Variable Scope Button

const exploreButton = document.getElementById("exploreBtn");

const scopeOutput = document.getElementById("scopeOutput");

exploreButton.addEventListener("click", function () {

    scopeOutput.innerHTML = `
        <h3>JavaScript Scope Demonstration</h3>
        <p>1. Global Scope: Variables declared outside functions.</p>
        <p>2. Function Scope: Variables accessible inside their function.</p>
        <p>3. Block Scope: let and const are accessible inside their block.</p>
        <p>4. Lexical Scope: Inner functions can access outer function variables.</p>
    `;

});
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
var food = "Biryani"; // var allows redeclaration

console.log("Food:", food);


let quantity = 2;
quantity = 5; // let allows reassignment

console.log("Quantity:", quantity);


const price = 80;
// price = 100; // const does not allow reassignment

console.log("Price:", price);