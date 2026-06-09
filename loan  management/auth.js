let role = "";

function selectRole(selected) {
  role = selected;
  document.getElementById("loginForm").style.display = "block";
  document.getElementById("roleTitle").innerText =
    selected === "admin" ? "Admin Login" : "User Login";
}

// Temporary admin list (Java backend will replace)
const admins = ["admin", "manager"];

document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const username = document.getElementById("username").value;

  if (role === "admin") {
    if (admins.includes(username)) {
      location.href = "admin-dashboard.html";
    } else {
      alert("Admin not found");
    }
  } else {
    location.href = "user-dashboard.html";
  }
});
