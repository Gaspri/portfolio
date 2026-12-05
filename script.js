const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("gaspri-theme");
if (savedTheme) document.documentElement.dataset.theme = savedTheme;
themeToggle.textContent =
  document.documentElement.dataset.theme === "light" ? "☾" : "☼";
themeToggle.addEventListener("click", () => {
  const nextTheme =
    document.documentElement.dataset.theme === "light" ? "dark" : "light";
  if (nextTheme === "dark") delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme = nextTheme;
  localStorage.setItem("gaspri-theme", nextTheme);
  themeToggle.textContent = nextTheme === "light" ? "☾" : "☼";
});
