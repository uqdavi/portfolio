import { FaFileLines } from 'react-icons/fa6'
import { RESUME_URL } from '../data/links'

function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-linear-to-b from-slate-900 via-blue-950/30 to-slate-900"
    >
      {/* Camadas de fundo (decorativas) */}
      <div className="bg-grid pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full bg-blue-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-24 h-96 w-96 rounded-full bg-blue-400/10 blur-3xl" />

      {/* Transição suave para a próxima seção */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-64 bg-linear-to-b from-transparent to-slate-900" />

      {/* Conteúdo */}
      <div className="relative mx-auto flex min-h-screen max-w-5xl flex-col-reverse items-center justify-center gap-12 px-6 py-24 md:flex-row md:justify-between">
        <div className="text-center md:text-left">
          <p className="mb-4 font-code text-sm font-medium text-blue-400 motion-safe:animate-fade-up">
            &gt; Olá, eu sou
          </p>

          <h1 className="bg-linear-to-r from-white to-blue-400 bg-clip-text font-code text-4xl font-bold text-transparent motion-safe:animate-fade-up motion-safe:[animation-delay:100ms] sm:text-6xl">
            Davi Silva
          </h1>

          <h2 className="mt-3 text-2xl text-slate-400 motion-safe:animate-fade-up motion-safe:[animation-delay:200ms] sm:text-3xl">
            Estudante de Análise e Desenvolvimento de Sistemas na UFRN
          </h2>

          <p className="mt-6 max-w-xl text-slate-400 motion-safe:animate-fade-up motion-safe:[animation-delay:300ms]">
            Comecei no desenvolvimento front-end e atualmente estou migrando
            para o back-end, construindo APIs e aprendendo na prática com Java.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4 motion-safe:animate-fade-up motion-safe:[animation-delay:400ms] md:justify-start">
            <a
              href="#projetos"
              className="rounded-lg bg-blue-500 px-6 py-3 font-medium text-white transition-colors hover:bg-blue-600"
            >
              Ver projetos
            </a>
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-blue-400/60 px-6 py-3 font-medium text-blue-300 transition-colors hover:border-blue-300 hover:text-white"
            >
              <FaFileLines />
              Currículo
            </a>
            <a
              href="#contato"
              className="rounded-lg border border-slate-600 px-6 py-3 font-medium text-slate-300 transition-colors hover:border-white hover:text-white"
            >
              Contato
            </a>
          </div>
        </div>

        <div className="relative shrink-0 motion-safe:animate-zoom-in motion-safe:[animation-delay:200ms]">
          <div className="absolute inset-0 rounded-full bg-blue-500/30 blur-3xl" />
          <img
            src="/foto.jpeg"
            alt="Foto de Davi Silva"
            className="relative h-56 w-56 rounded-full border-2 border-slate-700 object-cover sm:h-72 sm:w-72"
          />
        </div>
      </div>
    </section>
  );
}

export default Hero;