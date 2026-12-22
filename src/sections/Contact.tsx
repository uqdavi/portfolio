import { useState } from 'react'
import { FaCheck, FaEnvelope, FaGithub, FaLinkedin, FaRegCopy } from 'react-icons/fa6'
import { FaFileLines } from 'react-icons/fa6'
import { RESUME_URL } from '../data/links'
import SectionTitle from '../components/SectionTitle'

const EMAIL = 'developer.davisilva@gmail.com'
const GMAIL_URL = `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}&su=${encodeURIComponent('Contato pelo portfólio')}`

function Contact() {
  const [copied, setCopied] = useState(false)

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // se o navegador bloquear a cópia, o e-mail continua visível na tela
    }
  }

  return (
    <section id="contato" className="mx-auto max-w-5xl px-6 py-24">
      <SectionTitle title="Contato" />

      <p className="max-w-xl text-slate-400">
        Estou aberto a oportunidades de estágio e a projetos. O jeito mais
        rápido de falar comigo é por e-mail.
      </p>

      <p className="mt-4 font-code text-sm text-blue-300">{EMAIL}</p>

      <div className="mt-8 flex flex-wrap gap-4">
        <a
        href={RESUME_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-lg border border-blue-400/60 px-6 py-3 font-medium text-blue-300 transition-colors hover:border-blue-300 hover:text-white"
      >
        <FaFileLines />
        Ver currículo
      </a>
        <a
          href={GMAIL_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg bg-blue-500 px-6 py-3 font-medium text-white transition-colors hover:bg-blue-600"
        >
          <FaEnvelope />
          Enviar e-mail
        </a>

        <button
          type="button"
          onClick={copyEmail}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-600 px-6 py-3 font-medium text-slate-300 transition-colors hover:border-white hover:text-white"
        >
          {copied ? <FaCheck className="text-green-400" /> : <FaRegCopy />}
          {copied ? 'Copiado!' : 'Copiar e-mail'}
        </button>
      </div>

      <ul className="mt-8 flex gap-6 text-slate-300">
        <li>
          <a
            href="https://github.com/uqdavi"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 transition-colors hover:text-white"
          >
            <FaGithub className="text-2xl" />
            GitHub
          </a>
        </li>
        <li>
          <a
            href="https://www.linkedin.com/in/davi-silva-6150a6333/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 transition-colors hover:text-white"
          >
            <FaLinkedin className="text-2xl" />
            LinkedIn
          </a>
        </li>
      </ul>
    </section>
  )
}

export default Contact