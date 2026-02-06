function checkResult() {
    let mark = document.getElementById("numberInput").value;
    let grade = "";

    if (mark < 0 || mark > 100) {
        console.log("Invalid mark");
    } else {
        if (mark >= 80 && mark <= 100) {
            grade = "A";
            console.log("A");
        } else if (mark >= 70 && mark < 80) {
            grade = "B";
            console.log("B");
        } else if (mark >= 60 && mark < 70) {
            grade = "C";
            console.log("C");
        } else if (mark >= 50 && mark < 60) {
            grade = "D"
            console.log("D");
        } else {
            grade = "F"
            console.log("F");
        }

    }
    document.getElementById("result").innerText = "Your grade is: " + grade;
}