// ===== ANIMAÇÃO DE ENTRADA AO ROLAR A PÁGINA =====
const elementosAnimados = document.querySelectorAll(
  ".section .container > *"
);

const observer = new IntersectionObserver(
  (entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add("visivel");
        observer.unobserve(entrada.target); // anima só uma vez
      }
    });
  },
  {
    threshold: 0.15, // dispara quando 15% do elemento aparece na tela
  }
);

elementosAnimados.forEach((el) => {
  el.classList.add("fade-in");
  observer.observe(el);
});

// ===== LINK ATIVO NA NAVBAR CONFORME O SCROLL =====
const secoes = document.querySelectorAll("section[id]");
const linksNav = document.querySelectorAll(".nav-links a");

const navObserver = new IntersectionObserver(
  (entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        const id = entrada.target.getAttribute("id");

        linksNav.forEach((link) => {
          link.classList.remove("ativo");
          if (link.getAttribute("href") === `#${id}`) {
            link.classList.add("ativo");
          }
        });
      }
    });
  },
  {
    rootMargin: "-40% 0px -55% 0px", // considera "ativo" quando a seção passa pelo meio da tela
  }
);

secoes.forEach((secao) => navObserver.observe(secao));