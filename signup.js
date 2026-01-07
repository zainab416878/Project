document.getElementById("signupForm")?.addEventListener("submit", e => {
    e.preventDefault()

    const user = {
        name: signupName.value,
        email: signupEmail.value,
        password: signupPassword.value
    }

    localStorage.setItem("user", JSON.stringify(user))
    alert("Account created successfully!")
    window.location.href = "login.html"
})

// login page
document.getElementById("loginForm")?.addEventListener("submit" , e => {
    e.preventDefault()

    const storedUser = JSON.parse(localStorage.getItem("user"))

    if (
        storedUser &&
        loginEmail.value === storedUser.email &&
        loginPassword.value === storedUser.password
    ) {
        localStorage.setItem("isLoggedIn", "true")
        window.location.href = "dashboard.html"
    } else {
        alert("Invalid login details")
    }
})