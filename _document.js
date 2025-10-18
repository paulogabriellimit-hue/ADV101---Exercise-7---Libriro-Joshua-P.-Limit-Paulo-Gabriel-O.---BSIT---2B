

document.getElementById("registerBtn").addEventListener("click", () => {
  const username = document.getElementById("regUsername").value.trim();
  const password = document.getElementById("regPassword").value.trim();

  if (username && password) {
    registerUser(username, password);
  } else {
    alert("Please fill out all fields.");
  }
});