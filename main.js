
    
    let students = ["Ali", "noshad", "Ahmed", "rashid", "Usman"];

    
    let rollNumbers = [];


    function generateRoll() {
        rollNumbers = []; 

        for (let i = 0; i < students.length; i++) {
            rollNumbers[i] = "stu" + (100 + i);
        }

        document.getElementById("output").innerHTML =
            "Roll Numbers Generated:<br>" + rollNumbers.join("<br>");
    }

    
    function verifyStudent() {
        let name = prompt("Enter student name:");

        let found = false;
        let roll = "";

        for (let i = 0; i < students.length; i++) {
            if (students[i].toLowerCase() === name.toLowerCase()) {
                found = true;
                roll = rollNumbers[i];
                break;
            }
        }

        if (found) {
            alert("Student Found! Roll Number: " + roll);
        } else {
            alert("Student Not Found!");
        }
    }
