function studentLogin() {
  const id = document.getElementById("studentId").value;
  const pass = document.getElementById("studentPass").value;

  if (id === "STU2025" && pass === "student123") {
    window.location.href = "student-board.html";
  } else {
    alert("Invalid Student ID or Password");
  }
}

function adminLogin() {
  const user = document.getElementById("adminUser").value;
  const pass = document.getElementById("adminPass").value;

  if (user === "admin" && pass === "admin123") {
    window.location.href = "admin-dashboard.html";
  } else {
    alert("Invalid Admin Credentials");
  }
}