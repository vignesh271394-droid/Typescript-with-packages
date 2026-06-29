// Question 1

const studentName: string = "Rahul";
const depart: string = "Computer Science";

let tamil: number = 85;
let english: number = 78;
let mathematics: number = 92;
let science: number = 88;
let social: number = 76;

// BUG 1: Mathematics mark is missing
let totalMarks: number =
    tamil +
    english +
    mathematics +
    science +
    social;

let average: number = totalMarks / 5; 
// BUG 2: Wrong divisor

console.log("Student Name :", studentName);
console.log("Department :", depart);
console.log("Total Marks :", totalMarks);
console.log("Average :", average);

// BUG 3: Wrong comparison operator
if (average >= 80 && totalMarks >= 400) {
    console.log("Grade : A");
} else {
    console.log("Grade : B");
}

// BUG 4: Average should increase, but decreased
average = average + 2;

console.log("Updated Average :", average);

// BUG 5: Wrong condition
if (average > 90) {
    console.log("Outstanding Performance");
} else {
    console.log("Good Performance");
}

console.log("Assessment Completed");


//--------------------------------------------------
// Question 2

let employeeName: string = "Alex";
let employeeId: number = 1001;
let department: string = "Software Testing";

let basicSalary: number = 25000;
let hra: number = 5000;
let bonus: number = 3000;
let tax: number = 2000;     

// BUG 1: Bonus not added
let grossSalary: number = basicSalary + hra + bonus;

// BUG 2: Tax added instead of deducted
let netSalary: number = grossSalary;

console.log("Employee Name :", employeeName);
console.log("Employee ID :", employeeId);
console.log("Department :", department);
console.log("Basic Salary :", basicSalary);
console.log("HRA :", hra);
console.log("Bonus :", bonus);
console.log("Tax :", tax);
console.log("Gross Salary :", grossSalary);
console.log("Net Salary :", netSalary);

// BUG 3: Wrong eligibility condition
if (netSalary >= 30000) {
    console.log("Promotion Status : Eligible");
} else {
    console.log("Promotion Status : Not Eligible");
}

// BUG 4: Wrong increment amount
netSalary = netSalary + 5000;

console.log("Salary After Increment :", netSalary);

// BUG 5: Wrong grade condition
if (netSalary > 35000) {
    console.log("Performance Grade : A");
} else {
    console.log("Performance Grade : B");
}

// BUG 6: Wrong experience value
let experience: number = 5;

console.log("Experience :", experience);

// BUG 7: Wrong experience check
if (experience > 5) {
    console.log("Senior Employee");
} else {
    console.log("Junior Employee");
}

// BUG 8: Wrong attendance percentage
let attendance: number = 100;

console.log("Attendance :", attendance);

// BUG 9: Invalid attendance condition
if (attendance <= 75) {
    console.log("Attendance Status : Fail");
} else {
    console.log("Attendance Status : Pass");
}

// BUG 10: Wrong final message
console.log("Employee Promoted Successfully");

//--------------------------------------------------

// Question 3
// Fill in the Missing Code

const companyName: string = "OpenAI";
const employeeId1: number = 101;
const basic_Salary: number = 28000;
const b_hra: number = 4000;
const medicalAllowance: number = 2000;


// Missing Line 1
const gross_Salary: number = 34000;

console.log("Company Name :", companyName);
console.log("Employee ID :", employeeId1);
console.log("Basic Salary :", basic_Salary);
console.log("HRA :", b_hra);
console.log("Medical Allowance :", medicalAllowance);
console.log("Gross Salary :", gross_Salary);

// Missing Line 2
if (grossSalary > 34000) {
    console.log("Salary Grade : A");
} else {
    console.log("Salary Grade : B");
}

// Missing Line 3
const employee = {
    id: 101,
    name: "Alex",
    salary: 34000,
    rating: 6
};

console.log("Employee ID :", employee.id);
console.log("Employee Name :", employee.name);
console.log("Current Salary :", employee.salary);

// Missing Line 4
employee.salary = employee.salary + 3000;

console.log("Updated Salary :", employee.salary);

// Missing Line 5
const annualSalary = 444000;

console.log("Annual Salary :", annualSalary);

// Missing Line 6
if (annualSalary > 500000) {
    console.log("Bonus : Eligible");
} else {
    console.log("Bonus : Not Eligible");
}

// Missing Line 7
const taxes = 3700;

console.log("Tax Amount :", taxes);

// Missing Line 8
const net_Salary = 33300;

console.log("Net Salary :", net_Salary);

// Missing Line 9
if (employee.rating >= 7) {
    console.log("Performance Rating : Excellent");
} else {
    console.log("Performance Rating : Good");
}

// Missing Line 10
console.log("Final Employee Salary :", 33300);

console.log("Interview Completed");

//output

// // Company Name : OpenAI
// // Employee ID : 101
// // Basic Salary : 28000
// // HRA : 4000
// // Medical Allowance : 2000
// // Gross Salary : 34000
// // Salary Grade : B
// // Employee ID : 101
// // Employee Name : Alex
// // Current Salary : 34000
// // Updated Salary : 37000
// // Annual Salary : 444000
// // Bonus : Not Eligible
// // Tax Amount : 3700
// // Net Salary : 33300
// // Performance Rating : Good
// // Final Employee Salary : 33300
// // Interview Completed


// //--------------------------------------------------
// // Question 4

// Question 4 - Find and Fix the Bugs

const employee_Name: string = "Alex";
let totalSalary: number = 30000;
let completedTasks: number = 0;
let totalBonus: number = 0;
const workingDays: number = 5;

console.log("Employee :", employee_Name);

for (let day = 1; day <= workingDays; day++) {

    console.log("-------------------------");
    console.log("Working Day :", day);

    // BUG 1: Tasks are decreased instead of increased
    completedTasks = completedTasks + 2;

    console.log("Completed Tasks :", completedTasks);

    // BUG 2: Wrong condition
    if (completedTasks >= 6) {

        // BUG 3: Wrong bonus amount
        totalBonus = totalBonus + 1000;

        console.log("Daily Bonus : 1000");

    } else {

        // BUG 4: Wrong bonus calculation
        totalBonus = totalBonus + 0;

        console.log("Daily Bonus : Null");

    }
}

console.log("-------------------------");
console.log("Total Bonus :", totalBonus);

// BUG 5: Bonus deducted instead of added
totalSalary = totalSalary + totalBonus;

console.log("Updated Salary :", totalSalary);

// BUG 6: Wrong logical operator
if (
    totalSalary >= 35000 &&
    completedTasks >= 10
) {

    console.log("Performance : Excellent");

} else {

    console.log("Performance : Good");

}

// BUG 7: Incorrect final message
console.log("Interview pass");



//--------------------------------------------------
// Question 5

//--------------------------------------------------
// Question 5 - High Level Debugging Challenge

//--------------------------------------------------
// Question 5 - Fill the Missing Code

const employeeNames: string = "Alex";
const monthlyTarget: number = 60000;

const monthlySales: number[] = [
    12000,
    9000,
    18000,
    7000,
    15000,
    11000
];

let bSalary = 30000
let totalSales: number = 0;
let incentive: number = 0;
let penalty: number = 0;
let highSalesDays: number = 0;
let bestSales: number = 18000;
let commission: number = 0;

console.log("Employee Name :", employeeNames);
console.log("--------------------------------");

for (let day = 0; day < monthlySales.length; day++) {

    console.log("Day :", day + 1);
    console.log("Sales :", monthlySales[day]);

    let sale = monthlySales[day]!
    totalSales += sale;
    

if (monthlySales[day]! > bestSales) {
        bestSales = monthlySales[day]!;
    }

    if (monthlySales[day]! >= 15000) {

        console.log("Excellent Sales");
        incentive += 3000;

    

    } else if (monthlySales[day]! >= 10000){

        console.log("Good Sales");

        

    } else {

        console.log("Poor Sales");
        penalty += 500;

        

    }

    if (sale >= 10000) {
    highSalesDays++;
}

    console.log("--------------------------------");
}

commission = 3600;


const averageSales = totalSales / monthlySales.length;
    

const finalSalary =
    bSalary + incentive + commission - penalty
    

console.log("Total Sales :", totalSales);
console.log("Average Sales :", averageSales);
console.log("Highest Sales :", bestSales);
console.log("High Sales Days :", highSalesDays);
console.log("Incentive :", incentive);
console.log("Penalty :", penalty);
console.log("Commission :", commission);

if (
    totalSales >= 60000 &&
    highSalesDays >= 25 &&
    penalty === 0
) {

    console.log("Employee Rating : Outstanding");

} else if (
     totalSales >= 50000
) {

    console.log("Employee Rating : Excellent");

} else {

    console.log("Employee Rating : Needs Improvement");

}

console.log("Final Salary :", finalSalary);

console.log("Assessment Completed");


//Output 
// Employee Name : Alex
// --------------------------------
// Day : 1
// Sales : 12000
// Good Sales
// --------------------------------
// Day : 2
// Sales : 9000
// Poor Sales
// --------------------------------
// Day : 3
// Sales : 18000
// Excellent Sales
// --------------------------------
// Day : 4
// Sales : 7000
// Poor Sales
// --------------------------------
// Day : 5
// Sales : 15000
// Excellent Sales
// --------------------------------
// Day : 6
// Sales : 11000
// Good Sales
// --------------------------------
// Total Sales : 72000
// Average Sales : 12000
// Highest Sales : 18000
// High Sales Days : 4
// Incentive : 6000
// Penalty : 1000
// Commission : 3600
// Employee Rating : Excellent
// Final Salary : 38600
// Assessment Completed