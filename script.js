// Script para alternar entre dark mode e light mode
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

// Verifica o tema salvo no localStorage
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light') {
  body.classList.add('light-mode');
  themeToggle.textContent = 'Light Mode ☀️';
} else {
  themeToggle.textContent = 'Dark Mode 🌙';
}

// Função para alternar o tema
themeToggle.addEventListener('click', () => {
  body.classList.toggle('light-mode');
  const isLight = body.classList.contains('light-mode');
  themeToggle.textContent = isLight ? 'Light Mode ☀️' : 'Dark Mode 🌙';
  localStorage.setItem('theme', isLight ? 'light' : 'dark');
});

// Aguardar o DOM carregar
document.addEventListener('DOMContentLoaded', () => {
  // Função para salvar perfil no localStorage
  function saveProfile(profile) {
    const name = profile.querySelector('figcaption').textContent;
    const image = profile.querySelector('img').src;
    
    const profileData = {
      name: name,
      image: image,
      timestamp: new Date().toISOString()
    };
    
    localStorage.setItem('activeProfile', JSON.stringify(profileData));
    console.log('Perfil salvo no localStorage:', profileData);
  }

  // Adicionar event listener a todos os perfis
  const profiles = document.querySelectorAll('.profile');
  profiles.forEach((profile) => {
    profile.addEventListener('click', () => {
      // Salvar perfil no localStorage
      saveProfile(profile);
    });
  });

  // Funcionalidade específica para perfil 1 (carregar catálogo)
  const profile1 = document.getElementById('profile-1');
  if (profile1) {
    console.log('Elemento profile-1 encontrado');
    profile1.addEventListener('click', async () => {
      console.log('Perfil 1 clicado');
      try {
        const response = await fetch('netflix-plataform-main/netflix-plataform-main/catalogo/catalogo.html');
        if (!response.ok) throw new Error('Erro no fetch: ' + response.status);
        const html = await response.text();
        console.log('HTML carregado');
        const parser = new DOMParser();
        const doc = parser.parseFromString(html, 'text/html');

        // Extrair o conteúdo do main
        const catalogoMain = doc.querySelector('main');
        if (!catalogoMain) throw new Error('Main não encontrado no catálogo');
        const currentMain = document.querySelector('main');

        // Substituir o conteúdo do main
        currentMain.innerHTML = catalogoMain.innerHTML;
        console.log('Conteúdo substituído');

        // Adicionar estilos necessários ao head
        const head = document.head;
        const basePath = 'netflix-plataform-main/netflix-plataform-main/catalogo/';
        if (!document.querySelector(`link[href="${basePath}catalogo.css"]`)) {
          const linkCss = document.createElement('link');
          linkCss.rel = 'stylesheet';
          linkCss.href = basePath + 'catalogo.css';
          head.appendChild(linkCss);
          console.log('CSS adicionado');
        }
        if (!document.querySelector('link[href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css"]')) {
          const linkFa = document.createElement('link');
          linkFa.rel = 'stylesheet';
          linkFa.href = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css';
          head.appendChild(linkFa);
        }
        if (!document.querySelector('link[href="https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700&display=swap"]')) {
          const linkFont = document.createElement('link');
          linkFont.rel = 'stylesheet';
          linkFont.href = 'https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700&display=swap';
          head.appendChild(linkFont);
        }

        // Executar o script do catálogo
        const script = document.createElement('script');
        script.type = 'module';
        script.src = basePath + 'js/main.js';
        document.body.appendChild(script);
        console.log('Script adicionado');

      } catch (error) {
        console.error('Erro ao carregar o catálogo:', error);
      }
    });
  } else {
    console.error('Elemento profile-1 não encontrado');
  }
});