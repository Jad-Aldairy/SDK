let username = document.getElementById("username");
let password = document.getElementById("password");
let toggle = document.getElementById("togglePassword");
let loginForm = document.getElementById("loginForm");
let userobject = localStorage.getItem("userobject"); // استيراد الuo من local storage
let headername = document.getElementById("headername");
/* let logoutitem = document.getElementById("logout-item");
 */userobject = JSON.parse(userobject); // تحويل الuo من jsonالى اوبجيكت عشان نقدر نتعامل معاه

let state = localStorage.getItem("state");

if (state == true) {
    window.location.href = "index.html";
}
if (state == false) {
    window.location.href = "login.html";
}
loginForm.addEventListener("submit", function (e) {
  e.preventDefault();
  if (username.value == userobject.name && password.value == userobject.password) {
    state = true;
    localStorage.setItem("state", state);
    window.location.href = "index.html";
    headername.innerHTML = userobject.name;
    headername.style.color = "#001069";
    let userdropdown = document.getElementById("user-dropdown");
    let loginitem = document.getElementById("login-item");
    userdropdown.style.display = "block";
    loginitem.style.display = "none";
/*     logoutitem.style.display = "block";
 */  }else{
    alert("Invalid username or password");
    state = false;
    localStorage.setItem("state", state);
  }
});

/* logoutitem.addEventListener("click", function (e) {
    e.preventDefault();
    state = false;
    localStorage.setItem("state", state);
    window.location.href = "login.html";
}); */



