
// GET HTML ELEMENTS

const form = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");
const search = document.getElementById("search");
const totalStudents = document.getElementById("totalStudents");
const submitBtn = document.getElementById("submitBtn");

// LOAD STUDENT DATA

let students = JSON.parse(localStorage.getItem("students")) || [];

let editIndex = -1;


// SAVE DATA IN LOCAL STORAGE

function saveStudents() {
    localStorage.setItem("students", JSON.stringify(students));
}


// DISPLAY STUDENTS

function displayStudents() {

    studentList.innerHTML = "";

    totalStudents.textContent = students.length;

    const keyword = search.value.toLowerCase();

    const filteredStudents = students
        .map((student, index) => ({ ...student, index }))
        .filter(student =>
            student.name.toLowerCase().includes(keyword) ||
            student.email.toLowerCase().includes(keyword) ||
            student.department.toLowerCase().includes(keyword)
        );

    if (filteredStudents.length === 0) {

        studentList.innerHTML = `
            <p class="empty">
                No students found. Add a student to get started! 💜
            </p>
        `;

        return;
    }

    filteredStudents.forEach(student => {

        studentList.innerHTML += `
            <div class="student-card">

                <h3>👤 ${student.name}</h3>

                <p>📧 ${student.email}</p>

                <p>📱 ${student.phone}</p>

                <p>🎓 ${student.department}</p>

                <button class="edit-btn"
                    onclick="editStudent(${student.index})">
                    Edit
                </button>

                <button class="delete-btn"
                    onclick="deleteStudent(${student.index})">
                    Delete
                </button>

            </div>
        `;

    });

}


// REGISTER STUDENT

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const student = {

        name: document.getElementById("name").value.trim(),

        email: document.getElementById("email").value.trim(),

        phone: document.getElementById("phone").value.trim(),

        department: document.getElementById("department").value

    };


    // CHECK DUPLICATE EMAIL

    const duplicate = students.some((s, i) =>

        s.email.toLowerCase() === student.email.toLowerCase()
        && i !== editIndex

    );

    if (duplicate) {

        alert("This email is already registered!");

        return;
    }


    // ADD OR UPDATE STUDENT

    if (editIndex === -1) {

        students.push(student);

        alert("Student registered successfully! 🎉");

    } else {

        students[editIndex] = student;

        alert("Student updated successfully! 💜");

        editIndex = -1;

        submitBtn.textContent = "+ Register Student";

    }


    saveStudents();

    form.reset();

    displayStudents();

});


// EDIT STUDENT

function editStudent(index) {

    const student = students[index];

    document.getElementById("name").value = student.name;

    document.getElementById("email").value = student.email;

    document.getElementById("phone").value = student.phone;

    document.getElementById("department").value = student.department;

    editIndex = index;

    submitBtn.textContent = "Update Student";

    document.getElementById("registration").scrollIntoView({

        behavior: "smooth"

    });

}


// DELETE STUDENT

function deleteStudent(index) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this student?"
    );

    if (confirmDelete) {

        students.splice(index, 1);

        saveStudents();

        displayStudents();

    }

}


// SEARCH STUDENTS

search.addEventListener("input", function() {

    displayStudents();

});


// INITIAL DISPLAY

displayStudents();
