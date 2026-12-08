const themeToggleBtn = document.getElementById("theme-toggle");
const rootElement = document.documentElement;

// Check saved theme preference on load
const savedTheme = localStorage.getItem("campus-theme");
if (savedTheme === "dark") {
    rootElement.setAttribute("data-theme", "dark");
    themeToggleBtn.textContent = "Light Mode";
}

themeToggleBtn.addEventListener("click", () => {
    const isDark = rootElement.getAttribute("data-theme") === "dark";

    if (isDark) {
        rootElement.removeAttribute("data-theme");
        themeToggleBtn.textContent = "Dark Mode";
        localStorage.setItem("campus-theme", "light");
    } else {
        rootElement.setAttribute("data-theme", "dark");
        themeToggleBtn.textContent = "Light Mode";
        localStorage.setItem("campus-theme", "dark");
    }
});