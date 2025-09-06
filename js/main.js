// Array of users
let users;

if (localStorage.getItem("users")) {
  users = JSON.parse(localStorage.getItem("users"));
} else {
  users = [];
}

// Sign Up
function signup() {
  let nameInput = document.getElementById("signupName");
  let emailInput = document.getElementById("signupEmail");
  let passwordInput = document.getElementById("signupPassword");
  let existMsg = document.getElementById("exist");

  let name = nameInput.value.trim();
  let email = emailInput.value.trim();
  let password = passwordInput.value.trim();

  if (name === "" || email === "" || password === "") {
    existMsg.innerText = "All inputs is required";
    return;
  }

  let emailPattern = /\S+@\S+\.\S+/;
  if (!emailPattern.test(email)) {
    existMsg.innerText = "Please enter a valid email (example: test@mail.com)";
    return;
  }

  if (password.length < 6) {
    existMsg.innerText = "Password must be at least 6 characters";
    return;
  }

  let exist = users.find(user => user.email === email);
  if (exist) {
    existMsg.innerText = "Email already exists";
    return;
  }

  let newUser = { name, email, password };
  users.push(newUser);
  localStorage.setItem("users", JSON.stringify(users));

  existMsg.innerText = "";
  alert("Registration successful! You can login now");
  window.location.href = "login.html";
}


// Login
function login() {
  let emailInput = document.getElementById("signinEmail");
  let passwordInput = document.getElementById("signinPassword");
  let incorrectMsg = document.getElementById("incorrect");

  let email = emailInput.value.trim();
  let password = passwordInput.value.trim();

  if (email === "" || password === "") {
    incorrectMsg.innerText = "All inputs is required";
    return;
  }

  let emailPattern = /\S+@\S+\.\S+/;
  if (!emailPattern.test(email)) {
    incorrectMsg.innerText = "Please enter a valid email format";
    return;
  }

  let user = users.find(u => u.email === email && u.password === password);
  if (!user) {
    incorrectMsg.innerText = "Incorrect email or password";
    return;
  }

  incorrectMsg.innerText = "";
  localStorage.setItem("currentUser", JSON.stringify(user));
  window.location.href = "home.html";
}


function checkAuth() {
  var currentUser = JSON.parse(localStorage.getItem("currentUser"));

  if (!currentUser) {
    window.location.href = "login.html";
  } else {
    document.getElementById("username").innerText = currentUser.name;
  }
}

if (window.location.pathname.indexOf("home.html") !== -1) {
  checkAuth();
}


//Logout
function logout() {
  localStorage.removeItem("currentUser");
  window.location.href = "login.html";
}
