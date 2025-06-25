let modeToggler = document.getElementById("mode-toggler");

let html = document.getElementsByTagName("html")[0];

window.onload = () => {
    const theme = localStorage.getItem("theme");
    console.log(theme);

    switch (theme) {
        case "dark":
            modeToggler.classList.remove("bi-brightness-high");
            modeToggler.classList.add("bi-moon");
            html.setAttribute("data-bs-theme", "dark");
            break;
        case (null, "light"):
            modeToggler.classList.add("bi-brightness-high");
            modeToggler.classList.remove("bi-moon");
            html.setAttribute("data-bs-theme", "light");
            break;
    }
};

modeToggler.addEventListener("click", () => {
    if (html.getAttribute("data-bs-theme") == "light") {
        // ESTAMOS EN MODO LIGHT
        modeToggler.classList.remove("bi-brightness-high");
        modeToggler.classList.add("bi-moon");
        //SETEAMOS LA PROPIEDAD DARK
        html.setAttribute("data-bs-theme", "dark");
        //GUARDAMOS LA PROPIEDAD DARK EN LOCAL STORAGE
        localStorage.setItem("theme", "dark");
    } else {
        // ESTAMOS EN MODO DARK
        modeToggler.classList.add("bi-brightness-high");
        modeToggler.classList.remove("bi-moon");
        //SETEAMOS LA PROPIEDAD LIGHT
        html.setAttribute("data-bs-theme", "light");
        //GUARDAMOS LA PROPIEDAD LIGHT EN LOCAL STORAGE
        localStorage.setItem("theme", "light");
    }
});