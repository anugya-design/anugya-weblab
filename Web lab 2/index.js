// Selecting output div
const output = document.getElementById("output");

// Function to print on webpage
function show(title, value) {
    output.innerHTML += `
        <div class="box">
            <strong>${title}</strong><br>
            ${value}
        </div>
    `;
}

// ==========================
// var, let, const
// ==========================

// var: function-scoped
var greeting = "Good Morning!";
show("var (greeting)", greeting);

// let: block-scoped
let name = "Alice";
show("let (name)", name);

// const: constant value
const pi = 3.14159;
show("const (pi)", pi);


// ==========================
// Functions
// ==========================

// Regular function
function add(a, b) {
    return a + b;
}
show("Regular Function add(5,3)", add(5, 3));

// Arrow function
const multiply = (a, b) => a * b;
show("Arrow Function multiply(4,6)", multiply(4, 6));


// ==========================
// Object
// ==========================

const person = {
    firstName: "Anugya",
    lastName: "Karn",
    age: 19,
    greet() {
        return `Hi, I'm ${this.firstName} ${this.lastName}`;
    }
};
show("Object (person.greet())", person.greet());


// ==========================
// Arrays, map, filter
// ==========================

const numbers = [1, 2, 3, 4, 5];

// map()
const doubled = numbers.map(num => num * 2);
show("map() - Doubled Array", doubled);

// filter()
const filtered = numbers.filter(num => num > 3);
show("filter() - Numbers > 3", filtered);


// ==========================
// Spread Operator
// ==========================

const newNumbers = [...numbers, 6, 7];
show("Spread Operator", newNumbers);