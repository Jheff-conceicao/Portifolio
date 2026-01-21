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

// ===== Efeito de texto digitando (infinito com cursor) ====

const efetoDigitacao = () => {
  const texto = "Crio interfaces modernas, responsivas e funcionais.";
  const elementoTexto = document.querySelector("header p:last-of-type");
  
  if (!elementoTexto) return;
  
  elementoTexto.classList.add('typing-text');
  let index = 0;
  let digitando = true;
  
  const digitar = () => {
    if (digitando) {
      if (index < texto.length) {
        elementoTexto.innerHTML = texto.substring(0, index + 1) + '<span class="cursor"></span>';
        index++;
        setTimeout(digitar, 60);
      } else {
        digitando = false;
        setTimeout(digitar, 3000);
      }
    } else {
      if (index > 0) {
        elementoTexto.innerHTML = texto.substring(0, index - 1) + '<span class="cursor"></span>';
        index--;
        setTimeout(digitar, 50);
      } else {
        digitando = true;
        setTimeout(digitar, 500);
      }
    }
  };
  
  digitar();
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