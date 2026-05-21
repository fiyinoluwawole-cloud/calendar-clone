// A function can be defined as a reusable block of code that performs a specific task when you call it.

// 1. Normal function declaration

function greet() {
   console.log("hello, everyone");
    
}

greet();

// 2. Function expression

const greetWell = function () {
    console.log("omo, helloo");
    
}

greetWell();

// 3. Arrow function

const hello = () => {
    console.log("hello, this is arrow");
}

hello()

// 4. Anonymous function

setTimeout(function () {
    console.log("done");
    
}, 2000);

// 5. IIFE (Immediately Invoked Function Expression)

(function () {
    console.log("This is an IIFE");
})();

//DOM - Document Object Model

function myName() {
console.log("Testimony");

}

let div = document.getElementById("myDiv");

let secondDiv = document.getElementById("secondDiv")

div.innerText = "Hello, this is a js text"
secondDiv.innerHTML = "<h1>Hello, this is innerHTML</h1>"

function show(){
    let myInput = document.getElementById("myInput").value 

 if (myInput == "") {
    alert("Please fill input")
 } else {
    output.innerText = myInput
 }

}

console.log(div);



