console.log("Q1.")
let score:number = 75;
if(score >= 50){
    console.log("Pass")
}
    else{
        console.log("Fail")
    }


console.log("Q2.")
let temp:number = 35;
if(score >= 30){
    console.log("Normal")
}
    else{
        console.log("Abnormal")
    }

console.log("Q3.")
let browser:string = "chrome";

switch(browser){
    case "edge":
        console.log("Edge Browser");
        break;

    case "safari":
        console.log("Safari Browser");
        break;
        
    case "chrome":
        console.log("chrome Browser");
        break;  
        
}

console.log("Q4.")
for (let i = 1; i <= 20; i++) {
    console.log(i);
}

console.log("Q5.")
let sums = 1+2+3+4+5+6+7+8+9+10;
console.log(sums)


console.log("Q6.")
let sum = 0;
for (let i = 1; i <= 10; i++) {
    sum = sum + i;
    
}
console.log("Sum =", sum)

console.log("Q7.")
let num = 5;

for (let i = 1; i <= 10; i++) {
    console.log(`${num} x ${i} = ${num * i}`);
}

console.log("Q8.")
let i: number = 2;
while (i <= 20) {
    console.log(i);
    i += 2;
}

console.log("Q9.")
let d: number = 5;

do {
    console.log(d);
    d--;
} while (d >= 1);


console.log("Q10.")
for (let i = 1; i <= 20; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}