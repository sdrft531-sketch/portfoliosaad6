// const toggle = document.getElementById("darkToggle");
// const html = document.documentElement;
// toggle.addEventListener("change", function () {
//   if (toggle.checked) {
//     html.classList.add("dark");
//     localStorage.setItem("theme", "dark");
//   } else {
//     html.classList.remove("dark");
//     localStorage.setItem("theme", "light");
//   }
// });

// if (localStorage.getItem("theme") === "dark") {
//   html.classList.add("dark");
//   toggle.checked = true;
// }
tailwind.config = {
  darkMode: "class",
};

const toggle = document.getElementById("darkToggle");
const html = document.documentElement;

// تابع الـ toggle
toggle.addEventListener("change", function () {
  if (toggle.checked) {
    html.classList.add("dark");
    localStorage.setItem("theme", "dark");
  } else {
    html.classList.remove("dark");
    localStorage.setItem("theme", "light");
  }
});

// تحميل الثيم المحفوظ
if (localStorage.getItem("theme") === "dark") {
  html.classList.add("dark");
  toggle.checked = true;
}

// تعريف ألوان الـ dark في Tailwind بدون config
