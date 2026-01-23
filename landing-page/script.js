// Scroll suave para o menu
const links = document.querySelectorAll(".menu a");

links.forEach(link => {
    link.addEventListener("click", e => {
        e.preventDefault();
        const id = link.getAttribute("href");
        document.querySelector(id).scrollIntoView({
            behavior:"smooth"
        });
    });
});

// Efeito de foco nos inputs (simples)
const inputs = document.querySelectorAll("input, textarea");
inputs.forEach(input => {
    input.addEventListener("focus", () => {
        input.style.outline = "2px solid #38bdf8";
    });
    input.addEventListener("blur", () => {
        input.style.outline = "none";
    });
});
