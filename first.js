let a = 5;
let b = 3;

console.log(a+b);
console.log(a-b);
console.log(a*b);
console.log(a/b);


console.log(10>5);
console.log(10 == 5);
console.log(10 === 5);


let name = prompt("enter your name  ");
console.log(name);


let name = "hunar";
console.log(name);


let object = {
    name = "hunar";
    age = 16
};


function fun(){
    console.log("hello js");
}

console.log(10>5);

console.log("hello js");

let a = 2;
let b = 6;
console.log(a+b);

console.log("----hello-----");

let a = Number(prompt("enter your value of a : "));
let b = Number(prompt("enter your value of b : "));

console.log(a + b);

let n = 20;
n += 35;
console.log(n);


const age = 18;
const status = age >= 18 ? "Adult" : "Minor";
console.log(status);


let n1, n2
const res = (n1 = 1, n2 = 2, n1 + n2);
console.log(res);

let name = "hunar";
const age = 16;
console.log("my name is " + name);

let age = 18;
if (age>=18){
    console.log("you are young");
}else{
    console.log("you are under 18");
}


let percentage =90 ;
if (percentage >= 100 ){
    console.log("you get full marks and your garde is A ");
    if (percentage >= 80 ){
        console.log("you get 80 per cent marks and your grade is B");
        if (percentage >= 50){
            console.log("your get 50 percent marks and your grade is C");
        }else {
                console.log("you are fail ");
            }
        }
    } 

let percentage = 90;

if (percentage === 100) {
    console.log("You get full marks and your grade is A");
} else if (percentage >= 80) {
    console.log("You get 80 percent marks and your grade is B");
} else if (percentage >= 50) {
    console.log("You get 50 percent marks and your grade is C");
} else if (percentage >= 33) {
    console.log("You passed");
} else {
    console.log("You are fail");
}
