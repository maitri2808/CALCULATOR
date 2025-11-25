const display = document.getElementById("display");
const buttons = document.querySelectorAll("button[data-val]");
const themeBtn = document.getElementById("themeBtn");


buttons.forEach(btn => {
btn.addEventListener("click", () => {
const v = btn.getAttribute("data-val");


if (v === "C") display.value = "";
else if (v === "DEL") display.value = display.value.slice(0, -1);
else if (v === "=") {
try { display.value = eval(display.value); }
catch { display.value = "Error"; }
} else display.value += v;
});
});


// Theme Toggle
let dark = false;


themeBtn.addEventListener("click", () => {
document.body.classList.toggle("dark-mode");
dark = !dark;
themeBtn.textContent = dark ? "☀️ Light Mode" : "🌙 Dark Mode";
});