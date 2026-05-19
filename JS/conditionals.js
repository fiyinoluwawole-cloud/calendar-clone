let isRaining = true;

let username = "John";
let password = "Johndoe"

let eng = 40;
let maths = 60;
let bio = 30;
let chem = 45;

if (isRaining == true) {
    console.log("Carry an umbrella")
} else {
    console.log("No worry");    
}

if (username == "" && password == "") {
    console.log("All fields must be field");
    
}else{
    console.log(username, password);
}

let score = (eng + maths + bio + chem) / 4;
console.log(score);


if (score >= 70) {
   console.log(`Your grade is A beacuse you scored ${score}`);
} else if (score >= 60) {
    console.log(`Your grade is B beacuse you scored ${score}`);    
} else if (score >= 50) {
    console.log(`Your grade is C beacuse you scored ${score}`); 
} else if(score >= 45){
    console.log(`Your grade is D beacuse you scored ${score}`);
}else if (score >= 40){
    console.log(`Your grade is E beacuse you scored ${score}`);
    
} else {
    console.log(`Your grade is F beacuse you scored ${score}`);
}

//switch


let weather = "sunny";

switch (weather) {
    case "rainy":
    console.log("it is rainy today");
    
    break;

    case "cloudy":
    console.log("it will probably rain today");
    
    break;

    case "sunny":
    console.log("the sun is shinning");
    
    break;

    default:
    console.log("it's a great weather today");
}

//tenary operators

let isGoing = true

isGoing ? console.log("is going o") : console.log("it's not going");

