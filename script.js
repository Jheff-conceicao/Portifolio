// ===== Animação de entrada (scroll) ====

const observarElementos = () => {
  const elementos = document.querySelectorAll('section, header');
  
  const opcoes = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
        observer.unobserve(entry.target);
      }
    });
  }, opcoes);
  
  elementos.forEach(elemento => observer.observe(elemento));
};

// ===== Efeito de texto piscando ====

const efetoDigitacao = () => {
  const elementoTexto = document.querySelector("header p:last-of-type");
  const elementoCargo = document.querySelector(".cargo");
  
  if (elementoTexto) {
    elementoTexto.classList.add('blink-text');
  }
  
  if (elementoCargo) {
    elementoCargo.classList.add('blink-text');
  }
};

// ===== Inicializar quando o DOM estiver pronto ====

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    observarElementos();
    efetoDigitacao();
  });
} else {
  observarElementos();
  efetoDigitacao();
}


const toggleBtn = document.getElementById("toggle-theme");
const body = document.body;

// verificar se o botão existe
if (toggleBtn) {
  // carregar preferência salva
  if (localStorage.getItem("theme") === "light") {
    body.classList.add("light");
    toggleBtn.textContent = "☀️";
  }

  // alternar tema
  toggleBtn.addEventListener("click", () => {
    body.classList.toggle("light");

    const temaClaro = body.classList.contains("light");
    toggleBtn.textContent = temaClaro ? "☀️" : "🌙";

    localStorage.setItem("theme", temaClaro ? "light" : "dark");
  });
}
