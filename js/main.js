const VALID_USERNAME = "Basheer";
const VALID_PASSWORD = "12345";

const loginForm = document.getElementById("login-form");
const usernameInput = document.getElementById("uname");
const passwordInput = document.getElementById("pwd");
const errorModal = document.querySelector(".modal");

if (errorModal) {
    errorModal.style.display = "none";
}

function showModal() {
    if (errorModal) {
        errorModal.style.display = "block";
    }
}

function dismissModal() {
    if (errorModal) {
        errorModal.style.display = "none";
    }

    if (passwordInput) {
        passwordInput.value = "";
        passwordInput.focus();
    }
}

function validateLogin(event) {
    if (event) {
        event.preventDefault();
    }

    const username = usernameInput ? usernameInput.value.trim() : "";
    const password = passwordInput ? passwordInput.value : "";

    if (username === "" || password === "") {
        showModal();
        return false;
    }

    if (username === VALID_USERNAME && password === VALID_PASSWORD) {
        window.location.href = "index.html";
    } else {
        showModal();
    }

    return false;
}

if (loginForm) {
    loginForm.addEventListener("submit", validateLogin);
}

window.dismissModal = dismissModal;

let sidebarIsOpen = false;

function toggleNav() {
    const sidebar = document.querySelector(".nav-sidebar");
    const toggleButton = document.querySelector(".btn-toggle-nav");

    if (!sidebar || !toggleButton) {
        return;
    }

    sidebarIsOpen = !sidebarIsOpen;
    toggleButton.setAttribute("aria-expanded", String(sidebarIsOpen));

    const sidebarList = sidebar.querySelector("ul");
    const sidebarLinks = sidebar.querySelectorAll("li span, li a");

    if (sidebarIsOpen) {
        sidebar.style.width = "272px";
        toggleButton.style.transform = "rotate(90deg)";

        if (sidebarList) {
            sidebarList.style.visibility = "visible";
            sidebarList.style.opacity = "1";
        }

        sidebarLinks.forEach(function (link) {
            link.style.opacity = "1";
        });
    } else {
        sidebar.style.width = "50px";
        toggleButton.style.transform = "rotate(0deg)";

        sidebarLinks.forEach(function (link) {
            link.style.opacity = "0";
        });

        window.setTimeout(function () {
            if (!sidebarIsOpen && sidebarList) {
                sidebarList.style.visibility = "hidden";
                sidebarList.style.opacity = "0";
            }
        }, 500);
    }
}

window.toggleNav = toggleNav;

document.addEventListener("DOMContentLoaded", function () {
    const modal = document.querySelector(".modal");
    if (modal) {
        modal.style.display = "none";
    }

    const sidebar = document.querySelector(".nav-sidebar");
    const sidebarList = document.querySelector(".nav-sidebar ul");

    if (sidebar) {
        sidebar.style.width = "50px";
    }

    if (sidebarList) {
        sidebarList.style.visibility = "hidden";
        sidebarList.style.opacity = "0";
    }

    const sidebarLinks = document.querySelectorAll(
        ".nav-sidebar ul li span, .nav-sidebar ul li a"
    );

    sidebarLinks.forEach(function (link) {
        link.style.opacity = "0";
    });
});