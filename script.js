function checkGrade() {
    let marks = document.getElementById("marks").value;
    let grade;
    if (marks >= 80 && marks <= 100) {
        grade = "A+";
    }
    else if (marks >= 70) {
        grade = "A"
    }
    else if (marks >= 60) {
        grade = "A-";
    }
    else if (marks >= 50) {
        grade = "B";
    }
    else if (marks >= 40) {
        grade = "C";
    }
    else if (marks >= 33) {
        grade = "D";
    }
    else {
        grade = "F";
    }
    document.getElementById("result").innerHTML = "Your Marks: " + marks + "<br>Your Grade: " + grade;

}