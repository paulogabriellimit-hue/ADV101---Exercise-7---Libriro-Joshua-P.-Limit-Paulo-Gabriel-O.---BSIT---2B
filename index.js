

document.getElementById("loginBtn").addEventListener("click", () => {
  const username = document.getElementById("loginUsername").value.trim();
  const password = document.getElementById("loginPassword").value.trim();

  if (username && password) {
    loginUser(username, password);
  } else {
    alert("Please enter both username and password.");
  }
});