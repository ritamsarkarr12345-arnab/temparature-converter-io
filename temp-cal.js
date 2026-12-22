function convertTemp() {
    let temp = parseFloat(document.getElementById("temp").value);
    let type = document.getElementById("conversion").value;
    let result;

if (isNaN(temp)) {
document.getElementById("tempResult").innerHTML =
"Please enter a temperature!";
return;
}

if (type === "CtoF") {
result = (temp * 9/5) + 32 + " °F";
}
else if (type === "FtoC") {
result = (temp - 32) * 5/9 + " °C";
}
else {
result = temp + 273.15 + " K";
}

document.getElementById("tempResult").innerHTML =
"Result: " + result;
}

function calculateGrade() {
    let name = document.getElementById("student").value;
    let marks = Number(document.getElementById("marks").value);
    let grade;

if (name.trim() === "" || 
 document.getElementById("marks").value === "" ||
 marks < 0 || marks > 100) {
 document.getElementById("gradeResult").innerHTML =
 "Enter a valid name and marks (0-100)!";
    return;
    }

 if (marks >= 90) {
 grade = "A+";
 }
 else if (marks >= 80) {
  grade = "A";
 }
 else if (marks >= 70) {
 grade = "B";
 }
else if (marks >= 60) {
grade = "C";
 }
 else if (marks >= 30) {
 grade = "D";
 }
else {
 grade = "Fail";
}

document.getElementById("gradeResult").innerHTML =
"Student: " + name +
 "<br>Marks: " + marks +
 "<br>Grade: " + grade;
}