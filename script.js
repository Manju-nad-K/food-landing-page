

const openMenu = document.getElementById("openMenu");
const closeMenu = document.getElementById("closeMenu");
const navMenu = document.getElementById("navMenu");

openMenu.onclick = () => {
    if (window.innerWidth <= 768) { 
        navMenu.style.display = "flex";
        openMenu.style.display = "none";
        closeMenu.style.display = "block";
    }
};


closeMenu.onclick = () => {
    if (window.innerWidth <= 768) { 
        navMenu.style.display = "none";
        closeMenu.style.display = "none";
        openMenu.style.display = "block";
    }
};












