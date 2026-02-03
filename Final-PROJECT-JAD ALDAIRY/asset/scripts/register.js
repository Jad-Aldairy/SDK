let username = document.getElementById("username");
let email = document.getElementById("email");
let password = document.getElementById("password");
let confirmPassword = document.getElementById("confirm-password");
let registerForm = document.getElementById("registerForm");
let state = localStorage.getItem("state") || false;


if (state == true) {
    window.location.href = "index.html";
}

/* userobject = JSON.parse(userobject); // تحويل الuo من json الى اوبجيكت عشان نقدر نتعامل معاه
 */
registerForm.addEventListener("submit", function (e) {
  e.preventDefault();
    if (password.value === confirmPassword.value) {
        let userobject = {
            name: username.value,
            email: email.value,
            password: password.value
        };
        localStorage.setItem("userobject", JSON.stringify(userobject));
        localStorage.setItem("state", "true");
        alert("User registered successfully");
        window.location.href = "login.html";
    } else {
        alert("Passwords do not match");
    }
});