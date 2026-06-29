console.log("Q1.")
let emp:string = "Vignesh";
let id:string = "RV1394";
let dept:any = "Mech01";
let sal:number = 100000;
let exp:number = 5

console.log(emp , id , dept, sal)

console.log("Q2.")
if (sal <= 125000){
    console.log("Eligible for Bonus")
}
else{
    console.log("Not Eligible for bonus")
}

console.log("Q3.")
if (exp >= 5){
    console.log("Senior")
}
else{
    console.log("Non-Senior")
}

console.log("Q4.")
let emp_Loc:string = "hyd"
if (emp_Loc === "Salem" || emp_Loc === "Chennai") {
    console.log("In-Office");
}
else{
    console.log("Remote") 
}

console.log("Q5.")
let annual_Sal = sal*12;
console.log("Annual_Sal:" , annual_Sal)



console.log("Q6.")
let emp_names = ["Vignesh" , "Raji" , "Gopal" , "Mani" , "Giri"]
for(  let all_Emp of emp_names){
    console.log(all_Emp)
}

console.log("Q7.")
let emp_salaries = [75000, 60000, 85000, 70000, 65000];
let highestSalary = Math.max(...emp_salaries);
console.log("Highest Salary:", highestSalary);

console.log("Q8.")
let emp_count = emp_names.length;
console.log("Number of employees:", emp_count);

let fruits = ["Apple", "Banana"];

fruits.splice(1, 0, "Orange");

console.log(fruits);