document.addEventListener('DOMContentLoaded', function() {
const elSiteThemeToggler = document.querySelector('.site-header-theme-toggler');
const elThemeTogglerText = document.querySelector('.site-header-theme-toggler-text');

const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
  document.body.classList.add('dark-mode');
  if (elThemeTogglerText) elThemeTogglerText.textContent = 'Light Mode';
}
elSiteThemeToggler?.addEventListener('click', function () {
  document.body.classList.toggle('dark-mode');

const isDarkMode = document.body.classList.contains('dark-mode');
if (isDarkMode) {
  localStorage.setItem('theme','dark');
  if (elThemeTogglerText) elThemeTogglerText.textContent = 'Light Mode';
} else {
  localStorage.setItem('theme','light');
  if (elThemeTogglerText) elThemeTogglerText.textContent = 'Dark Mode';
}
});
});
