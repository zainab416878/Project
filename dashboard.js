let students = []
let editingId = null

document.addEventListener("DOMContentLoaded", () => {
    loadStudent()
    renderStudent()
    updateAnalytics()
    setupEventListener()
})

function setupEventListener() {
    const form = document.getElementById("studentForm")
    const search = document.getElementById("searchInput")
    const clearBtn = document.getElementById("clearBtn")

    form.addEventListener("submit", handleFormSubmit)
    search.addEventListener("input", handleSearch)
    clearBtn.addEventListener("click", clearSearch)
}

function loadStudent() {
    const stored = localStorage.getItem("students")
    if (stored) {
        students = JSON.parse(stored)
    }
}

function saveStudent() {
    localStorage.setItem("students", JSON.stringify(students))
}

function handleFormSubmit (e) {
    e.preventDefault()

    const name = document.getElementById("name").value.trim()
    const email = document.getElementById("email").value.trim()
    const score = Number.parseInt(document.getElementById("score").value)

    if (editingId !== null) {

        const student = students.find((s) => s.id === editingId)
        student.name = name
        student.email = email
        student.score = score
        editingId = null
        document.getElementById("button").textContent = "Add Student"
        document.getElementById("button").classList.remove("edit-mode")
    } else {
        const student = {
            id: Date.now(),
            name,
            email,
            score,
        }
        students.push(student)
    }
    saveStudent()
    renderStudent()
    updateAnalytics()
    e.target.reset()
}


function renderStudent(filteredStudents = null) {
    const tbody = document.getElementById("studentTableBody")
    const studentsToRender = filteredStudents || students

    if (studentsToRender.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" class="no-info">No students found</td></tr>'
        return
    }

    tbody.innerHTML = studentsToRender
    .map(
        (student) => `
        <tr>
           <td>${student.id}</td>
           <td>${student.name}</td>
           <td>${student.email}</td>
           <td>${student.score}</td>
           <td>
               <div class="action-button">
                    <button class="edit-btn" onclick="editStudent(${student.id})">Edit</button>
                    <button class="delete-btn" onclick="deleteStudent(${student.id})">Delete</button>
               </div>
            </td>
        </tr>
        
        `,
    )
    .join("")
}

function editStudent(id) {
    const student = students.find((s) => s.id === id)
    if (!student) return

    document.getElementById("name").value = student.name
    document.getElementById("email").value = student.email
    document.getElementById("score").value = student.score

    editingId = id
    document.getElementById("button").textContent = "Update Student"
    document.getElementById("button").classList.add("edit-mode")

    document.getElementById("studentForm").scrollIntoView({behavior: "smooth"})
}


function deleteStudent(id) {
    if (confirm("Are you sure you want to delete this students?")) {
        students = students.filter((s) => s.id !== id)
        saveStudent()
        renderStudent()
        updateAnalytics()
    }
    console.log ("Delete clicked", id)
}

function handleSearch(e) {
    const searchTerm = e.target.value.toLowerCase().trim()

    if (searchTerm === "") {
        renderStudent()
        return
    }

    const filtered = students.filter(
        (student) => student.name.toLowerCase().includes(searchTerm) || student.email.toLowerCase().includes(searchTerm),
    )

    renderStudent(filtered)
}

function clearSearch() {
    document.getElementById("searchInput").value = ""
    renderStudent()
}

function updateAnalytics() {
    const totalStudents = students.length
    document.getElementById("totalStudents").textContent = totalStudents

    if (totalStudents === 0) {
        document.getElementById("averageScore").textContent = "0"
        document.getElementById("highestScore").textContent = "0"
        document.getElementById("topStudent").textContent = "-"
        return
    }


    const totalScore = students.reduce((sum, student) => sum + student.score, 0)
    const averageScore = (totalScore / totalStudents).toFixed(1)
    document.getElementById("averageScore").textContent = averageScore

    const highestScore = Math.max(...students.map((s) => s.score))
    document.getElementById("highestScore").textContent = highestScore

    const topStudent = students.find((s) => s.score === highestScore)
    document.getElementById("topStudent").textContent = topStudent ? topStudent.name : "-"
}