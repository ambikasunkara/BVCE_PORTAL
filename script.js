// ---------------------- STUDENT ----------------------

// Student Registration + auto-login
function studentRegister() {
    const username = document.getElementById("regStuUser").value;
    const password = document.getElementById("regStuPass").value;

    if (!username || !password) {
        alert("Please fill all fields!");
        return;
    }

    // Save credentials
    localStorage.setItem("stuUsername", username);
    localStorage.setItem("stuPassword", password);

    // Auto-login
    alert("Registration successful! Logging in...");
    window.location.href = "student-dashboard.html";
}

// Student Login
function studentLogin() {
    const username = document.getElementById("stuUser").value;
    const password = document.getElementById("stuPass").value;

    const savedUsername = localStorage.getItem("stuUsername");
    const savedPassword = localStorage.getItem("stuPassword");

    if (!savedUsername || !savedPassword) {
        alert("You are not registered! Please register first.");
        return;
    }

    if (username === savedUsername && password === savedPassword) {
        alert("Login successful!");
        window.location.href = "student-dashboard.html";
    } else {
        alert("Incorrect username or password!");
    }
}

// ---------------------- FACULTY ----------------------

// Faculty Registration + auto-login
function facultyRegister() {
    const username = document.getElementById("regFacUser").value;
    const password = document.getElementById("regFacPass").value;

    if (!username || !password) {
        alert("Please fill all fields!");
        return;
    }

    // Save credentials
    localStorage.setItem("facUsername", username);
    localStorage.setItem("facPassword", password);

    // Auto-login
    alert("Registration successful! Logging in...");
    window.location.href = "faculty-dashboard.html";
}

// Faculty Login
function facultyLogin() {
    const username = document.getElementById("facUser").value;
    const password = document.getElementById("facPass").value;

    const savedUsername = localStorage.getItem("facUsername");
    const savedPassword = localStorage.getItem("facPassword");

    if (!savedUsername || !savedPassword) {
        alert("You are not registered! Please register first.");
        return;
    }

    if (username === savedUsername && password === savedPassword) {
        alert("Login successful!");
        window.location.href = "faculty-dashboard.html";
    } else {
        alert("Incorrect username or password!");
    }
}
