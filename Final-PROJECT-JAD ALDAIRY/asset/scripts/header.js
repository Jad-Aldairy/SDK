//  1. إعدادات الـ Dark Mode 
var mode = localStorage.getItem("mode");
var body = document.querySelector("body");
var light = document.getElementById("light");
var night = document.getElementById("night");

function applyMode(value) { // عملنا دالة عشان اسهل
    if (value === "light") {
        light.style.display = "none"; // اخفاء زر الوضع النهاري
        night.style.display = "block"; // ظهور زر الوضع الليلي
        body.classList.remove("dark-mode"); // إزالة الوضع الليلي من الكلاسات الموجودة
    } else {
        light.style.display = "block"; // ظهور زر الوضع النهاري
        night.style.display = "none"; // إخفاء زر الوضع الليلي
        body.classList.add("dark-mode"); // إضافة الوضع الليلي الى الكلاسات الموجودة
    }
}
applyMode(mode); // تطبيق الوضع المخزن في الذاكرة

light.addEventListener("click", function () { // زر الوضع النهاري
    localStorage.setItem("mode", "light"); // تخزين الحالة في الذاكرة
    applyMode("light"); // تطبيق الوضع النهاري
});
night.addEventListener("click", function () { // زر الوضع الليلي
    localStorage.setItem("mode", "dark"); // تخزين الحالة في الذاكرة
    applyMode("dark"); // تطبيق الوضع الليلي
});

// 2. إعدادات تسجيل الدخول في الهيدر 
let userobject = JSON.parse(localStorage.getItem("userobject"));
let state = localStorage.getItem("state"); // ستكون نص "true" أو "false"
let headername = document.getElementById("headername");
let logoutitem = document.getElementById("logout-item");
let loginitem = document.getElementById("login-item");

// بنجهز متغير عشان نعرف حالة الدخول مرة واحدة

if (state === "true") {
    // اذا كان مسجل دخول
    headername.innerHTML = userobject.name;
    loginitem.style.display = "none";
    logoutitem.style.display = "block";
} 
else if( state === "false") {
    // اذا كان مسجل مسبقا بس كان مسجل خروج
    headername.innerHTML = "";
    loginitem.style.display = "block";
    logoutitem.style.display = "none";
}
else {
    // اذن كان ما اله اي حالة بنوديه على الريجيستر
    window.location.href = "register.html";
}

// زر تسجيل الخروج
logoutitem.addEventListener("click", function (e) {
    e.preventDefault(); // منع اعادة التحميل
    localStorage.setItem("state", "false"); // تغيير حالة الدخول
    window.location.href = "login.html"; // تحويل الصفحة
});

/********** اعدادات ال responsive ***********/
 let mobilemenu = document.getElementById("mobile-menu");

 /******* mobile menu ***** **/
const hamburger = document.getElementById('hamburger');
const mobileSidebar = document.getElementById('mobileSidebar');
const overlay = document.getElementById('overlay');
const closeBtn = document.getElementById('closeBtn');

// دالة لفتح المنيو
function openMenu() {
    mobileSidebar.classList.add('active');
    overlay.classList.add('active');
}

// دالة لإغلاق المنيو
function closeMenu() {
    mobileSidebar.classList.remove('active');
    overlay.classList.remove('active');
}

// تشغيل الأحداث
hamburger.addEventListener('click', openMenu);
closeBtn.addEventListener('click', closeMenu);
overlay.addEventListener('click', closeMenu); // يغلق المنيو عند الضغط في أي مكان خارجها