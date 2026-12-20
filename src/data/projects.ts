import type { Project } from '../types'

export const projects: Project[] = [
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
    title: 'MyPlayer',
    description:
      'Aplicativo Android de reprodução musical offline, desenvolvido em Kotlin e Jetpack Compose, com integração ao YouTube Music, gerenciamento de downloads e reprodução com Media3. Projeto pessoal para fins de estudo; não possui repositório público, pois suas funcionalidades de download podem violar as diretrizes do YouTube.',
    image: '/projects/MyPlayer.jpeg',
    technologies: ['Kotlin', 'Material 3'],
    repoUrl: 'https://github.com/uqdavi/MyPlayer',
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
]