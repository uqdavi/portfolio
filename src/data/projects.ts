import type { Project } from '../types'

export const projects: Project[] = [
  {
    title: 'Portfolio Api',
    description:
      'API REST desenvolvida com Spring Boot para armazenar e servir os projetos exibidos neste portfólio usando um banco PostgreSQL. Foi criada com foco em estudo. Por usar planos gratuitos de hospedagem, a primeira requisição pode demorar cerca de um minuto para responder.',
    image: '/projects/tabela-de-validades.png',
    technologies: ['Java', 'Spring Boot', 'PostgreSQL', 'Docker'],
    repoUrl: 'https://github.com/uqdavi/portfolio-api',
    liveUrl: 'https://portfolio-api-1hcr.onrender.com/api/projects',
  },
  {
    title: 'Tabela de Validades',
    description:
      'Gerador web de tabelas de validade para restaurantes, com catálogo editável de 39 produtos, arrastar e soltar, pré-visualização ao vivo e PDF A4 gerado no navegador',
    image: '/projects/tabela-de-validades.png',
    technologies: ['TypeScript', 'React', 'Vite'],
    repoUrl: 'https://github.com/uqdavi/tabela-de-validades',
    liveUrl: 'https://tabela-de-validades.vercel.app/',
  },
  {
    title: 'Coffee App',
    description:
      'Aplicação web de uma loja de cafés desenvolvida com JavaScript puro, utilizando renderização dinâmica de elementos, consumo de API e gerenciamento de carrinho com LocalStorage.',
    image: '/projects/coffee-app.png',
    technologies: ['HTML', 'Javascript', 'Bootstrap'],
    repoUrl: 'https://github.com/uqdavi/coffee-app',
  },
  {
    title: 'Didata CPP',
    description:
      'Interpretador de pseudocódigo desenvolvido em C++, capaz de ler arquivos de texto com instruções e executá-las diretamente no terminal. Projeto desenvolvido como exercício prático de aplicação dos fundamentos de programação.',
    image: '/projects/didata-cpp.png',
    technologies: ['C++'],
    repoUrl: 'https://github.com/uqdavi/Didata-CPP',
  },
  {
    title: 'Fazenda Rush',
    description:
      'Jogo 2D de plataforma e combate desenvolvido em equipe com tecnologias web nativas. Possui cinco personagens jogáveis, três fases com cenários e chefes exclusivos, sistema de vidas e progressão até a vitória. Projeto acadêmico desenvolvido para a disciplina de Programação Visual e Autoria Web (UFRN).',
    image: '/projects/Fazenda-Rush.png',
    technologies: ['HTML', 'CSS', 'Javascript'],
    repoUrl: 'https://github.com/andermrn/fazenda-rush',
    liveUrl: 'https://fazenda-rush.netlify.app/',
  },
  {
    title: 'MyPlayer',
    description:
      'Aplicativo Android de reprodução musical offline, desenvolvido em Kotlin e Jetpack Compose, com integração ao YouTube Music, gerenciamento de downloads e reprodução com Media3. Projeto pessoal para fins de estudo; não possui repositório público, pois suas funcionalidades de download podem violar as diretrizes do YouTube.',
    image: '/projects/MyPlayer.png',
    technologies: ['Kotlin', 'Material 3'],
    repoUrl: 'https://github.com/uqdavi/MyPlayer',
    vibecoded: true,
  },
]