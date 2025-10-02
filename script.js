
const sidebar = document.querySelector('.sidebar')
const sidebarBtn = document.querySelector('.sidebar-toggle')
const themeToggleBtn = document.querySelector('.themes-switch')
const themeIcon = document.querySelector('.theme-icon')
const searchForm = document.querySelector('.searchbar-form')
const navToggle = document.querySelector('.nav-toggle')
const themeLabel= document.querySelector('.theme-label')


let isCollapse = localStorage.getItem('collapse') || 'notCollapsed'
let currentTheme = localStorage.getItem('theme') || 'light'


if (currentTheme === 'dark') {
    document.body.classList.add('dark-theme')
}

if (isCollapse === 'collapsed') {
    sidebar.classList.add('collapsed')
}

//  update theme icon
function updateThemeIcon() {
    themeIcon.textContent = (currentTheme === 'dark') ? 'dark_mode' : 'light_mode'
    themeLabel.textContent = (currentTheme === 'dark') ? 'Dark Mode' : 'Light Mode'
}
updateThemeIcon()

// sidebar toggle

sidebarBtn.addEventListener('click', () => {
    sidebar.classList.toggle('collapsed')
    isCollapse = sidebar.classList.contains('collapsed') ? 'collapsed' : 'notCollapsed'
    localStorage.setItem('collapse', isCollapse)
})

searchForm.addEventListener('click', ()=>{
    if(sidebar.classList.contains('collapsed')){
        sidebar.classList.remove('collapsed');
        searchForm.querySelector('input').focus();
    }
})

// theme toggle
themeToggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme')
    currentTheme = document.body.classList.contains('dark-theme') ? 'dark' : 'light'
    localStorage.setItem('theme', currentTheme)
    updateThemeIcon()
})

navToggle.addEventListener('click', ()=>{
   sidebar.classList.toggle('collapsed')
})