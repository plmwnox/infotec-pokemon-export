// Centralizador de mapeamento de IDs da PokeAPI
const POKE_API_MAP = {
  'miraidon': 1008,
  'iron-moth': 994,
  'iron-bundle': 991,
  'iron-hands': 992
};

// Requisição assíncrona das imagens oficiais
async function loadPokemonImages() {
  // Imagem Principal (Hero)
  try {
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${POKE_API_MAP['miraidon']}`);
    const data = await response.json();
    const heroImg = document.getElementById('hero-pokemon-img');
    if (heroImg) {
      heroImg.src = data.sprites.other['official-artwork'].front_default;
    }
  } catch (err) {
    console.error("Erro ao carregar imagem principal da PokeAPI", err);
  }

  // Imagens dos Cards das Exposições
  document.querySelectorAll('.poke-api-img').forEach(async (img) => {
    const name = img.getAttribute('data-poke-name');
    try {
      const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${POKE_API_MAP[name]}`);
      const data = await response.json();
      img.src = data.sprites.other['official-artwork'].front_default;
    } catch (err) {
      img.src = 'https://via.placeholder.com/150?text=PokeAPI+Error';
    }
  });
}

// MENU MOBILE RESPONSIVO INTERATIVO
const mobileMenuBtn = document.getElementById('mobile-menu');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

if (mobileMenuBtn && navMenu) {
  mobileMenuBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    mobileMenuBtn.classList.toggle('open');
    navMenu.classList.toggle('open');
  });

  // Fecha o menu ao clicar em qualquer link interno
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileMenuBtn.classList.remove('open');
      navMenu.classList.remove('open');
    });
  });

  // Fecha o menu caso clique em qualquer outro local externo da página
  document.addEventListener('click', (e) => {
    if (!navMenu.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
      mobileMenuBtn.classList.remove('open');
      navMenu.classList.remove('open');
    }
  });
}

// MUDANÇA DE TEMA (DARK / LIGHT) COESA
const themeToggleBtn = document.getElementById('theme-toggle');
const savedTheme = localStorage.getItem('theme') || 'dark';

document.documentElement.setAttribute('data-theme', savedTheme);

if (themeToggleBtn) {
  themeToggleBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
  });
}

// GERADOR DINÂMICO DE CREDENCIAIS
const trainerNameInput = document.getElementById('trainer-name');
const trainerClassSelect = document.getElementById('trainer-class');
const generateBadgeBtn = document.getElementById('generate-badge-btn');
const displayName = document.getElementById('display-name');
const displayClass = document.getElementById('display-class');
const badgeCard = document.getElementById('trainer-badge-card');

if (generateBadgeBtn && trainerNameInput && trainerClassSelect) {
  generateBadgeBtn.addEventListener('click', () => {
    const nameValue = trainerNameInput.value.trim();
    const classValue = trainerClassSelect.value;

    if (nameValue === "") {
      alert("Por favor, digite o nome do treinador antes de prosseguir!");
      return;
    }

    // Altera os valores do crachá em tempo real
    displayName.textContent = nameValue;
    displayClass.textContent = classValue;

    // Efeito visual de micro-interação
    if (badgeCard) {
      badgeCard.style.transform = "scale(1.04)";
      setTimeout(() => { badgeCard.style.transform = "scale(1)"; }, 250);
    }
  });
}

// FILTRAGEM COMBINADA (BARRA DE BUSCA + BOTÕES DE TIPO)
const searchInput = document.getElementById('project-search');
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

let activeFilter = 'all';
let activeSearch = '';

function applyCombinedFilter() {
  projectCards.forEach(card => {
    const category = card.getAttribute('data-category');
    const title = card.querySelector('.project-title').textContent.toLowerCase();
    const desc = card.querySelector('.project-description').textContent.toLowerCase();
    const poke = card.getAttribute('data-pokemon').toLowerCase();

    const matchesFilter = (activeFilter === 'all' || category === activeFilter);
    const matchesSearch = title.includes(activeSearch) || desc.includes(activeSearch) || poke.includes(activeSearch);

    if (matchesFilter && matchesSearch) {
      card.style.display = 'flex';
    } else {
      card.style.display = 'none';
    }
  });
}

if (searchInput) {
  searchInput.addEventListener('input', (e) => {
    activeSearch = e.target.value.toLowerCase();
    applyCombinedFilter();
  });
}

filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeFilter = btn.getAttribute('data-filter');
    applyCombinedFilter();
  });
});

// SUBMISSÃO DO FORMULÁRIO DE CONTATO (SEM REFRESH)
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert("Mensagem enviada com sucesso ao servidor da INFOTEC! Pronto, Treinador.");
    contactForm.reset();
  });
}

// Dispara o carregamento das imagens ao iniciar a página
document.addEventListener('DOMContentLoaded', loadPokemonImages);