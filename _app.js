


function registerUser(username, password) {
  let users = JSON.parse(localStorage.getItem("users")) || [];

  if (users.find(u => u.username === username)) {
    alert("Username already exists!");
    return false;
  }

  users.push({ username, password });
  localStorage.setItem("users", JSON.stringify(users));
  alert("Registration successful! You can now log in.");
  window.location.href = "index.html"; // Redirect to login page
  return true;
}

// Login user
function loginUser(username, password) {
  let users = JSON.parse(localStorage.getItem("users")) || [];
  let user = users.find(u => u.username === username && u.password === password);

  if (user) {
    alert("Login successful!");
    localStorage.setItem("loggedInUser", username);
    window.location.href = "dashboard.html"; // Redirect to dashboard
  } else {
    alert("Invalid username or password.");
  }
}

// Make functions accessible globally
window.registerUser = registerUser;
window.loginUser = loginUser;