const nameInput = document.getElementById("studentName");
const dateInput = document.getElementById("attendanceDate");
const tableBody = document.querySelector("#attendanceTable tbody");

let students = [];
let rollNo = 1;

// Load saved data
window.onload = function () {

    const savedData = localStorage.getItem("students");

    if (savedData) {
        students = JSON.parse(savedData);

        if (students.length > 0) {
            rollNo = students[students.length - 1].roll + 1;
        }
    }

    setTodayDate();
    displayStudents();
};

// Set Date
function setTodayDate() {

    const today = new Date().toISOString().split("T")[0];

    if (!dateInput.value) {
        dateInput.value = today;
    }

    dateInput.addEventListener("change", displayStudents);
}

// Save Data
function saveData() {
    localStorage.setItem("students", JSON.stringify(students));
}

// Add Student
function addStudent() {

    const name = nameInput.value.trim();

    if (name === "") {
        alert("Student name is required.");
        return;
    }

    const student = {
        roll: rollNo,
        name: name,
        attendance: {}
    };

    students.push(student);

    rollNo++;

    nameInput.value = "";

    saveData();
    displayStudents();
}

// Display Students
function displayStudents() {

    tableBody.innerHTML = "";

    const selectedDate = dateInput.value;

    students.forEach(student => {

        const status =
            student.attendance[selectedDate] || "Not Marked";

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${student.roll}</td>

            <td>${student.name}</td>

            <td>

                <span class="
                    ${status === "Present" ? "present" :
                    status === "Absent" ? "absent" : ""}
                ">
                    ${status}
                </span>

                <br><br>

                <button
                    class="status-btn present-btn"
                    onclick="markAttendance(${student.roll}, 'Present')">
                    Present
                </button>

                <button
                    class="status-btn absent-btn"
                    onclick="markAttendance(${student.roll}, 'Absent')">
                    Absent
                </button>

            </td>
        `;

        tableBody.appendChild(row);
    });
}

// Mark Attendance
function markAttendance(roll, status) {

    const selectedDate = dateInput.value;

    const student =
        students.find(s => s.roll === roll);

    if (student) {

        student.attendance[selectedDate] = status;

        saveData();
        displayStudents();
    }
}

// Search Student
function searchStudent() {

    const filter =
        document.getElementById("searchInput")
        .value
        .toUpperCase();

    const rows =
        document.querySelectorAll("#attendanceTable tbody tr");

    rows.forEach(row => {

        const studentName =
            row.cells[1].textContent.toUpperCase();

        row.style.display =
            studentName.includes(filter)
            ? ""
            : "none";
    });
}

// Save Attendance Button
function saveAttendance() {

    saveData();

    alert("Attendance saved successfully!");
}

// Clear All Attendance for Selected Date
function clearAttendance() {

    const selectedDate = dateInput.value;

    if (confirm("Clear attendance for this date?")) {

        students.forEach(student => {

            delete student.attendance[selectedDate];

        });

        saveData();
        displayStudents();
    }
}

// script.js

// SIDEBAR TOGGLE
function toggleSidebar() {
    const sidebar = document.querySelector(".w3-sidebar");
    
    if (sidebar.style.display === "none") {
        sidebar.style.display = "block";
    } else {
        sidebar.style.display = "none";
    }
}

// LIVE CLOCK
function updateClock() {
    const now = new Date();

    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    // Add leading zero
    minutes = minutes < 10 ? "0" + minutes : minutes;
    seconds = seconds < 10 ? "0" + seconds : seconds;

    const timeString = hours + ":" + minutes + ":" + seconds;

    const clockElement = document.getElementById("clock");
    if (clockElement) {
        clockElement.innerHTML = timeString;
    }
}

// Run clock every second
setInterval(updateClock, 1000);

// RUN ON PAGE LOAD
window.onload = function () {
    updateClock();
};

// Redirect to Login Page
function goToLogin() {
    window.location.href = "login.html";
}

// Sample users (added only once)
if (!localStorage.getItem("users")) {

    const sampleUsers = [
        {
            username: "admin",
            email: "admin@gmail.com",
            password: "admin123"
        },
        {
            username: "teacher1",
            email: "teacher@gmail.com",
            password: "teacher123"
        },
        {
            username: "student1",
            email: "student@gmail.com",
            password: "student123"
        }
    ];

    localStorage.setItem(
        "users",
        JSON.stringify(sampleUsers)
    );
}

// Register User
function registerUser() {

    const username =
        document.getElementById("registerUsername")
        .value
        .trim();

    const email =
        document.getElementById("registerEmail")
        .value
        .trim();

    const password =
        document.getElementById("registerPassword")
        .value;

    const confirmPassword =
        document.getElementById("confirmPassword")
        .value;

    if (
        username === "" ||
        email === "" ||
        password === ""
    ) {
        alert("Please fill in all fields.");
        return;
    }

    if (password !== confirmPassword) {
        alert("Passwords do not match.");
        return;
    }

    let users =
        JSON.parse(localStorage.getItem("users")) || [];

    const existingUser =
        users.find(
            user =>
                user.username === username ||
                user.email === email
        );

    if (existingUser) {
        alert("Username or email already exists.");
        return;
    }

    const newUser = {
        username,
        email,
        password
    };

    users.push(newUser);

    localStorage.setItem(
        "users",
        JSON.stringify(users)
    );

    localStorage.setItem(
    "users",
    JSON.stringify(users)
);

localStorage.setItem(
    "users",
    JSON.stringify(users)
);

alert("Registration successful!");

// Redirect to Dashboard
window.location.href = "dashboard.html";
}