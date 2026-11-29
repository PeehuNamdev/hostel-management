/* ==========================================================================
   HostelEase - Authentication (Registration & Demo Login)
   Note: Uses LocalStorage for college project demonstration only.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {
  const registerForm = document.getElementById("registerForm");
  const loginForm = document.getElementById("loginForm");

  if (registerForm) {
    setupRegisterForm(registerForm);
  }

  if (loginForm) {
    setupLoginForm(loginForm);
  }
});

/**
 * Validate email format using a simple regular expression.
 */
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/**
 * Handle student registration form validation and LocalStorage saving.
 */
function setupRegisterForm(form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("regName").value.trim();
    const email = document.getElementById("regEmail").value.trim().toLowerCase();
    const password = document.getElementById("regPassword").value;
    const roomNumber = document.getElementById("regRoom").value.trim();
    const hostelBlock = document.getElementById("regBlock").value;

    // Basic input validation
    if (!name || !email || !password || !roomNumber || !hostelBlock) {
      showAlert("registerAlert", "Please fill in all required registration fields.", "error");
      return;
    }

    if (!isValidEmail(email)) {
      showAlert("registerAlert", "Please enter a valid email address.", "error");
      return;
    }

    if (password.length < 6) {
      showAlert("registerAlert", "Password must be at least 6 characters long.", "error");
      return;
    }

    if (email === "admin@hostelease.edu") {
      showAlert("registerAlert", "This email is reserved for the demo admin account.", "error");
      return;
    }

    const users = getStorageData(STORAGE_KEYS.USERS, []);
    const emailExists = users.some(function (user) {
      return user.email === email;
    });

    if (emailExists) {
      showAlert("registerAlert", "An account with this email already exists. Please login.", "error");
      return;
    }

    const newStudent = {
      name: name,
      email: email,
      password: password,
      roomNumber: roomNumber,
      hostelBlock: hostelBlock,
      role: "student"
    };

    users.push(newStudent);
    saveStorageData(STORAGE_KEYS.USERS, users);

    showAlert("registerAlert", "Registration successful! Redirecting to login page...", "success");
    form.reset();

    setTimeout(function () {
      window.location.href = "login.html";
    }, 1000);
  });
}

/**
 * Handle student and demo admin login.
 */
function setupLoginForm(form) {
  const emailInput = document.getElementById("loginEmail");
  const passwordInput = document.getElementById("loginPassword");
  const fillStudentBtn = document.getElementById("fillStudentDemo");
  const fillAdminBtn = document.getElementById("fillAdminDemo");

  // Quick-fill buttons for convenient demo testing
  if (fillStudentBtn) {
    fillStudentBtn.addEventListener("click", function () {
      emailInput.value = "aarav@college.edu";
      passwordInput.value = "student123";
    });
  }

  if (fillAdminBtn) {
    fillAdminBtn.addEventListener("click", function () {
      emailInput.value = "admin@hostelease.edu";
      passwordInput.value = "admin123";
    });
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const email = emailInput.value.trim().toLowerCase();
    const password = passwordInput.value;

    if (!email || !password) {
      showAlert("loginAlert", "Please enter both email and password.", "error");
      return;
    }

    if (!isValidEmail(email)) {
      showAlert("loginAlert", "Please enter a valid email address.", "error");
      return;
    }

    // Demo Admin Login Check
    if (email === "admin@hostelease.edu" && password === "admin123") {
      const adminUser = {
        name: "Hostel Warden",
        email: "admin@hostelease.edu",
        role: "admin"
      };
      saveStorageData(STORAGE_KEYS.CURRENT_USER, adminUser);
      showAlert("loginAlert", "Admin login successful! Opening Admin Dashboard...", "success");
      setTimeout(function () {
        window.location.href = "admin-dashboard.html";
      }, 600);
      return;
    }

    // Student Login Check from LocalStorage
    const users = getStorageData(STORAGE_KEYS.USERS, []);
    const matchedStudent = users.find(function (user) {
      return user.email === email && user.password === password;
    });

    if (!matchedStudent) {
      showAlert("loginAlert", "Invalid email or password. Please try again or register.", "error");
      return;
    }

    saveStorageData(STORAGE_KEYS.CURRENT_USER, matchedStudent);
    showAlert("loginAlert", "Login successful! Opening Student Dashboard...", "success");

    setTimeout(function () {
      window.location.href = "student-dashboard.html";
    }, 600);
  });
}
